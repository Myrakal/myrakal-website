import type { Metadata } from 'next'

import type { Procedure } from '@/lib/intake'
import { pageMetadata } from '@/lib/site'

export type Corridor = {
  path: string; title: string; description: string; procedure: Procedure
  h1: string; sub: string; cta: string; provider: string; trust: string; proof?: string
  steps: [string, string][]; keep: [string, string]; handle: string[]
}

export const corridorMetadata = (c: Corridor): Metadata => ({ title: c.title, description: c.description, robots: { index: false }, ...pageMetadata(c.path) })

export const CORRIDORS = {
  implants: {
    path: '/implants',
    title: 'Dental implants in Chicago, handled | Myrakal',
    description: 'Got a dental implant quote? Myrakal checks your insurance, compares fair all-in prices and runs every appointment until your new teeth are in.',
    procedure: 'Dental implants or major dental work',
    h1: 'Got a dental implant quote? Let us take it from here.',
    sub: "Myrakal checks your plan, compares fair all-in prices and runs every appointment until your new teeth are in. Near you first, and further only when it's clearly better.",
    cta: 'Send us your quote →',
    steps: [
      ['Send us your quote.', 'A photo of your treatment plan and your insurance card is enough.'],
      ['Get your options.', 'We find out what your insurance will actually pay, get your plan reviewed, and line up all-in prices side by side.'],
      ['We handle the rest.', 'Booking every stage, deposits, financing, records and follow-up. One place to ask and one person to call.'],
    ],
    keep: ['Already have a dentist?', 'Keep them. We handle the insurance, the scheduling across months of visits, the paperwork and the final bill. One flat fee, shown upfront.'],
    handle: [
      'Insurance maximums, waiting periods and timing across plan years',
      'A second look at your treatment plan before you commit',
      'All-in prices: implants, grafts, imaging, final teeth and follow-up, nothing hidden',
      'Scheduling across months of appointments',
      'Payment plans',
      'Travel and a local dentist for follow-up, if you choose care elsewhere',
      'Every bill checked line by line',
    ],
    provider: "dentist's",
    trust: 'Myrakal is not a dental office. Your dentist makes the clinical decisions.',
    proof: 'Myrakal has already saved patients almost $100,000.',
  },
  bariatric: {
    path: '/bariatric',
    title: 'Weight loss surgery in Chicago, handled | Myrakal',
    description: 'Insured or paying cash, Myrakal sorts out approvals, the all-in price and every appointment for weight loss surgery in Chicagoland.',
    procedure: 'Bariatric surgery',
    h1: 'Weight loss surgery, without the runaround.',
    sub: 'Insured or paying cash, Myrakal sorts out the approvals, the price and every appointment, so you can focus on getting ready.',
    cta: 'Find my best option →',
    steps: [
      ['Tell us where you are.', 'A quote, a denial letter, or just your insurance card.'],
      ['Get your options.', 'We check your coverage and what your plan requires before approval, have a licensed physician review your options, and compare all-in prices from accredited programs.'],
      ['We handle the rest.', 'Every appointment in the pre-op program, the surgery, deposits, financing, rides, records and follow-up care.'],
    ],
    keep: ['Already have a surgeon?', 'Keep them. We handle the approvals, the pre-op program, the paperwork, recovery check-ins and the final bill. One flat fee, shown upfront.'],
    handle: [
      'Coverage checks, approval requirements and appeals',
      'All-in prices: surgeon, hospital, anesthesia and follow-up in one number',
      'Scheduling the full program before and after surgery',
      'Payment plans',
      'Travel and a local doctor for follow-up, if you choose care elsewhere',
      'Every bill checked line by line',
    ],
    provider: "program's",
    trust: 'Myrakal is not a medical provider and is not for emergencies. Your surgeon decides whether surgery is right for you, and a licensed physician reviews the options we present.',
  },
} satisfies Record<string, Corridor>
