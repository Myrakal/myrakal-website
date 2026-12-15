import type { Metadata } from 'next'

import type { Procedure } from '@/lib/intake'
import { pageMetadata } from '@/lib/site'

export type Landing = {
  path: string; title: string; description: string; procedure?: Procedure
  h1: string; sub: string; cta: string; provider: string; trust: string; proof?: string
  steps: [string, string][]; keep: [string, string]
}

export const landingMetadata = (c: Landing): Metadata => ({ title: c.title, description: c.description, robots: { index: false }, ...pageMetadata(c.path) })

export const QUOTE: Landing = {
  path: '/quote',
  title: 'Got a quote for a big procedure? | Myrakal',
  description: 'Send Myrakal your quote for dental implants, weight loss surgery or another big procedure. We check your coverage, compare fair all-in prices and run every step.',
  h1: 'Got a quote for a big procedure? Let us take it from here.',
  sub: 'Implants, weight loss surgery, orthopedic and more, over $5,000. We handle the money and the logistics: coverage, real prices, financing, booking and every bill. Options in 24 hours.',
  cta: 'Send us your quote →',
  steps: [
    ['Send your quote.', 'A photo of the quote or denial letter, and your insurance card.'],
    ['Get your options.', 'Real coverage, a second look and all-in prices, side by side.'],
    ['We handle the rest.', 'Booking, approvals, payments, rides and follow-up.'],
  ],
  keep: ['Already have a doctor or dentist?', 'Keep them. We handle insurance, scheduling, paperwork and the final bill for one flat fee.'],
  provider: "provider's",
  trust: 'Myrakal is not a medical or dental provider and is not for emergencies. Your doctor or dentist makes the clinical decisions.',
  proof: 'Myrakal has already saved patients almost $100,000.',
}
