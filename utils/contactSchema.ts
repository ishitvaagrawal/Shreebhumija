import { z } from 'zod'

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(100, 'Full name must be under 100 characters.'),
  companyName: z
    .string()
    .trim()
    .min(2, 'Please enter your company or business name.')
    .max(120, 'Company name must be under 120 characters.'),
  email: z
    .string()
    .trim()
    .min(1, 'Please enter your email address.')
    .email('Please enter a valid email address.'),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone or WhatsApp number.')
    .max(25, 'Phone number is too long.')
    .regex(/^[+\d\s()-]+$/, 'Phone number can only contain digits, spaces, +, -, and ().'),
  productInterest: z.string().trim().max(150).optional().default('General B2B Enquiry'),
  location: z.string().trim().max(150, 'Location must be under 150 characters.').optional().default(''),
  message: z.string().trim().max(2000, 'Message must be under 2000 characters.').optional().default(''),
  website: z.string().optional().default(''),
})

export type ContactFormInput = z.infer<typeof contactSchema>
