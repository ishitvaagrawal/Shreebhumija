import { contactSchema } from '~/utils/contactSchema'

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000 // 10 minutes
const RATE_LIMIT_MAX = 5
const rateLimitStore = new Map<string, { count: number; resetAt: number }>()

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  if (rateLimitStore.size > 1000) {
    for (const [key, entry] of rateLimitStore.entries()) {
      if (entry.resetAt <= now) rateLimitStore.delete(key)
    }
  }
  const existing = rateLimitStore.get(ip)
  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS })
    return true
  }
  if (existing.count >= RATE_LIMIT_MAX) {
    return false
  }
  existing.count += 1
  return true
}

function stripHeaderNewlines(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim()
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function buildEmailRow(label: string, value: string): string {
  return `<tr><td style="padding: 8px; border-bottom: 1px solid #EAE0D0; font-weight: bold;">${escapeHtml(label)}</td><td style="padding: 8px; border-bottom: 1px solid #EAE0D0;">${escapeHtml(value)}</td></tr>`
}

export default defineEventHandler(async (event) => {
  const clientIp = getRequestIP(event, { xForwardedFor: true }) || 'unknown'
  if (!checkRateLimit(clientIp)) {
    throw createError({
      statusCode: 429,
      statusMessage: 'Too many requests. Please wait a few minutes before submitting again.',
    })
  }

  let rawBody: Record<string, unknown> | null = null
  try {
    rawBody = await readBody<Record<string, unknown>>(event)
  } catch {
    throw createError({ statusCode: 400, statusMessage: 'Invalid request body.' })
  }

  // Silently accept honeypot bot submissions
  if (typeof rawBody?.website === 'string' && rawBody.website.trim().length > 0) {
    return {
      ok: true,
      message: 'Thank you! Your B2B quote request has been received.',
    }
  }

  const parsed = contactSchema.safeParse(rawBody)
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]
    throw createError({
      statusCode: 400,
      statusMessage: firstIssue?.message || 'Invalid form input.',
    })
  }

  const { fullName, companyName, email, phone, productInterest } = parsed.data
  const location = parsed.data.location || 'Not specified'
  const message = parsed.data.message || 'No additional notes provided.'

  const config = useRuntimeConfig(event)

  if (!config.resendApiKey || !config.contactFromEmail || !config.contactToEmail) {
    throw createError({
      statusCode: 503,
      statusMessage:
        'Email delivery is not configured yet on the server. Set NUXT_RESEND_API_KEY, NUXT_CONTACT_FROM_EMAIL, and NUXT_CONTACT_TO_EMAIL in your environment variables.',
    })
  }

  const subject = stripHeaderNewlines(`[B2B Quote Request] ${productInterest} — ${companyName}`)
  const safeReplyTo = stripHeaderNewlines(email)
  const toEmails = String(config.contactToEmail)
    .split(',')
    .map((addr) => stripHeaderNewlines(addr))
    .filter(Boolean)

  if (toEmails.length === 0) {
    throw createError({
      statusCode: 503,
      statusMessage: 'Recipient email is not configured.',
    })
  }

  const textBody = [
    'New B2B Quote Request — Shreebhumija',
    '----------------------------------------------------------------------',
    `Full Name:          ${fullName}`,
    `Company Name:       ${companyName}`,
    `Email:              ${email}`,
    `Phone / WhatsApp:   ${phone}`,
    `Product:            ${productInterest}`,
    `Location:           ${location}`,
    '',
    'Additional Specifications / Notes:',
    message,
  ].join('\n')

  const htmlRows = [
    buildEmailRow('Full Name', fullName),
    buildEmailRow('Company Name', companyName),
    buildEmailRow('Email', email),
    buildEmailRow('Phone / WhatsApp', phone),
    buildEmailRow('Product of Interest', productInterest),
    buildEmailRow('Location', location),
  ].join('')

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #191C19; max-width: 640px;">
      <h2 style="color: #1A4D2E; margin-bottom: 12px;">New B2B Quote Request</h2>
      <p style="color: #414942; font-size: 14px; margin-top: 0;">
        Submitted via the Shreebhumija website.
      </p>
      <table style="width: 100%; border-collapse: collapse; margin: 16px 0; font-size: 14px;">
        ${htmlRows}
      </table>
      <p style="font-weight: bold; margin-bottom: 4px;">Additional Specifications / Notes:</p>
      <p style="background: #F5EFE6; padding: 12px; border-radius: 6px; white-space: pre-wrap;">${escapeHtml(message)}</p>
    </div>
  `

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: `Shreebhumija Website <${stripHeaderNewlines(config.contactFromEmail)}>`,
        to: toEmails,
        reply_to: safeReplyTo,
        subject,
        text: textBody,
        html: htmlBody,
      }),
    })

    if (!res.ok) {
      const errorText = await res.text()
      console.error('[api/contact] Resend API error:', res.status, errorText)
      throw createError({
        statusCode: 502,
        statusMessage: 'Failed to send your quote request. Please try again shortly.',
      })
    }

    return {
      ok: true,
      message:
        'Thank you! Your B2B quote request has been sent to our trade desk. We will get back to you at the earliest.',
    }
  } catch (error: any) {
    if (error?.statusCode) throw error
    console.error('[api/contact] Failed to send email:', error)
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to send your quote request. Please try again shortly.',
    })
  }
})
