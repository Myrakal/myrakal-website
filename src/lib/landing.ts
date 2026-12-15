import type { Metadata } from 'next'

import type { Procedure } from '@/lib/intake'
import { pageMetadata } from '@/lib/site'

export type Landing = {
  path: string; title: string; description: string; procedure?: Procedure
  h1: string; sub: string; cta: string; provider: string; trust: string; proof?: string
  steps: [string, string][]; keep: [string, string]; handle: string[]
}

export const landingMetadata = (c: Landing): Metadata => ({ title: c.title, description: c.description, robots: { index: false }, ...pageMetadata(c.path) })

export const QUOTE: Landing = {
  path: '/quote',
  title: 'Got a quote for a big procedure? | Myrakal',
  description: 'Send Myrakal your quote for dental implants, weight loss surgery or another big procedure. We check your coverage, compare fair all-in prices and run every step.',
  h1: 'Got a quote for a big procedure? Let us take it from here.',
  sub: 'Dental implants, weight loss surgery, orthopedic surgery and other procedures over $5,000. Myrakal checks your coverage, compares fair all-in prices and runs every appointment, from the first quote to the final bill.',
  cta: 'Send us your quote →',
  steps: [
    ['Send us your quote.', 'A photo of your treatment plan, quote or denial letter, plus your insurance card, is enough.'],
    ['Get your options.', "We find out what your insurance will actually pay, get your plan reviewed, and line up all-in prices side by side. Near you first, and further only when it's clearly better."],
    ['We handle the rest.', 'Booking every stage, approvals, deposits, financing, records, rides and follow-up. One place to ask and one person to call.'],
  ],
  keep: ['Already have a doctor or dentist?', 'Keep them. We handle the insurance and approvals, the scheduling, the paperwork, recovery check-ins and the final bill. One flat fee, shown upfront.'],
  handle: [
    'What your insurance really covers, approvals and appeals',
    'Timing benefits across plan years, HSA and FSA',
    'A second look at your treatment plan before you commit',
    'All-in prices with nothing hidden: imaging, anesthesia, follow-up and the rest',
    'Scheduling every stage, from pre-op to recovery',
    'Payment plans',
    'Travel and a local follow-up provider, if you choose care elsewhere',
    'Every bill checked line by line',
  ],
  provider: "provider's",
  trust: 'Myrakal is not a medical or dental provider and is not for emergencies. Your doctor or dentist makes the clinical decisions.',
  proof: 'Myrakal has already saved patients almost $100,000.',
}
