import nodemailer from 'nodemailer'

interface ContactPayload {
  fullName?: string
  companyName?: string
  email?: string
  phone?: string
  productInterest?: string
  quantity?: string
  deliveryLocation?: string
  message?: string
  website?: string
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default defineEventHandler(async (event) => {
  const body = await readBody<ContactPayload>(event)

  // Silently accept honeypot bot submissions
  if (body?.website && body.website.trim().length > 0) {
    return {
      ok: true,
      message: 'Thank you! Your B2B quote request has been received.',
    }
  }

  const fullName = body?.fullName?.trim() || ''
  const companyName = body?.companyName?.trim() || ''
  const email = body?.email?.trim() || ''
  const phone = body?.phone?.trim() || ''
  const productInterest = body?.productInterest?.trim() || 'General B2B Enquiry'
  const quantity = body?.quantity?.trim() || ''
  const deliveryLocation = body?.deliveryLocation?.trim() || 'Not specified'
  const message = body?.message?.trim() || 'No additional notes provided.'

  if (!fullName || !companyName || !email || !phone || !quantity) {
    throw createError({
      statusCode: 400,
      statusMessage:
        'Please fill in all required fields: Full Name, Company Name, Email, Phone, and Estimated Quantity.',
    })
  }

  if (!EMAIL_RE.test(email)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Please enter a valid business email address.',
    })
  }

  const config = useRuntimeConfig(event)

  if (!config.smtpHost || !config.smtpUser || !config.smtpPass) {
    throw createError({
      statusCode: 503,
      statusMessage:
        'Email delivery is not configured yet on the server. Set NUXT_SMTP_HOST, NUXT_SMTP_USER, and NUXT_SMTP_PASS in your environment variables.',
    })
  }

  const transporter = nodemailer.createTransport({
    host: config.smtpHost,
    port: Number(config.smtpPort) || 587,
    secure: Boolean(config.smtpSecure),
    auth: {
      user: config.smtpUser,
      pass: config.smtpPass,
    },
  })

  const subject = `[B2B Quote Request] ${productInterest} — ${companyName}`

  const textBody = [
    'New B2B Quote Request — Shreebhumija',
    '----------------------------------------------------------------------',
    `Full Name:          ${fullName}`,
    `Company Name:       ${companyName}`,
    `Business Email:     ${email}`,
    `Phone / WhatsApp:   ${phone}`,
    `Product:            ${productInterest}`,
    `Estimated Quantity: ${quantity}`,
    `Delivery Location:  ${deliveryLocation}`,
    '',
    'Additional Specifications / Notes:',
    message,
  ].join('\n')

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #191C19; max-width: 640px;">
      <h2 style="color: #1A4D2E; margin-bottom: 12px;">New B2B Quote Request</h2>
      <p style="color: #414942; font-size: 14px; margin-top: 0;">
        Submitted via the Shreebhumija website.
      </p>
      <table style="width: 100%; border-collapse: collapse; margin: 16px 0; font-size: 14px;">
        <tr><td style="padding: 8px; border-bottom: 1px solid #EAE0D0; font-weight: bold;">Full Name</td><td style="padding: 8px; border-bottom: 1px solid #EAE0D0;">${escapeHtml(fullName)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #EAE0D0; font-weight: bold;">Company Name</td><td style="padding: 8px; border-bottom: 1px solid #EAE0D0;">${escapeHtml(companyName)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #EAE0D0; font-weight: bold;">Business Email</td><td style="padding: 8px; border-bottom: 1px solid #EAE0D0;">${escapeHtml(email)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #EAE0D0; font-weight: bold;">Phone / WhatsApp</td><td style="padding: 8px; border-bottom: 1px solid #EAE0D0;">${escapeHtml(phone)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #EAE0D0; font-weight: bold;">Product of Interest</td><td style="padding: 8px; border-bottom: 1px solid #EAE0D0;">${escapeHtml(productInterest)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #EAE0D0; font-weight: bold;">Estimated Quantity</td><td style="padding: 8px; border-bottom: 1px solid #EAE0D0;">${escapeHtml(quantity)}</td></tr>
        <tr><td style="padding: 8px; border-bottom: 1px solid #EAE0D0; font-weight: bold;">Delivery Location</td><td style="padding: 8px; border-bottom: 1px solid #EAE0D0;">${escapeHtml(deliveryLocation)}</td></tr>
      </table>
      <p style="font-weight: bold; margin-bottom: 4px;">Additional Specifications / Notes:</p>
      <p style="background: #F5EFE6; padding: 12px; border-radius: 6px; white-space: pre-wrap;">${escapeHtml(message)}</p>
    </div>
  `

  try {
    await transporter.sendMail({
      from: config.smtpFrom,
      to: config.contactToEmail,
      replyTo: email,
      subject,
      text: textBody,
      html: htmlBody,
    })

    return {
      ok: true,
      message:
        'Thank you! Your B2B quote request has been sent to our trade desk. We will respond within 24 business hours.',
    }
  } catch (error) {
    console.error('[api/contact] Failed to send email:', error)
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to send your quote request. Please try again shortly.',
    })
  }
})
