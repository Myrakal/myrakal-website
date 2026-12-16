import type { Metadata } from 'next'

import type { Procedure } from '@/lib/intake'
import { pageMetadata } from '@/lib/site'

export type Corridor = {
  slug: string
  procedure: Procedure
  title: string
  description: string
  headline: string
  subhead: string
  cta: string
  steps: [string, string][]
  handles: string[]
  keepTitle: string
  keep: string
  fee: string
  closing?: [string, string]
}

const REST = 'We handle the rest.'

export const CORRIDORS = {
  implants: {
    slug: 'implants',
    procedure: 'Dental implants or major dental work',
    title: 'Got a dental implant quote? | Myrakal',
    description: 'Send your dental implant quote. Myrakal checks your plan, compares fair all-in prices in Chicagoland and runs every appointment. Comparing is free.',
    headline: 'Got a dental implant quote? Let us take it from here.',
    subhead: "Myrakal checks your plan, compares fair all-in prices and runs every appointment until your new teeth are in. Near you first, and further only when it's clearly better.",
    cta: 'Send us your quote',
    steps: [
      ['Send us your quote.', 'A photo of your treatment plan and your insurance card is enough.'],
      ['Get your options.', 'We find out what your insurance will actually pay, get your plan reviewed, and line up all-in prices side by side.'],
      [REST, 'Booking every stage, deposits, financing, records and follow-up. You get one place to ask and one person to call.'],
    ],
    handles: ['Insurance maximums, waiting periods and timing across plan years', 'All-in prices: implants, grafts, imaging, final teeth and follow-up, nothing hidden', 'Scheduling across months of appointments', 'Payment plans', 'Travel and a local dentist for follow-up, if you choose care elsewhere', 'Every bill checked line by line'],
    keepTitle: 'Already have a dentist? Keep them.',
    keep: 'We handle the insurance, the scheduling across months of visits, the paperwork and the final bill. One flat fee, shown upfront.',
    fee: "Comparing is free. You pay Myrakal only when you book, and our fee is always shown separately from the dentist's price.",
  },
  bariatric: {
    slug: 'bariatric',
    procedure: 'Bariatric surgery',
    title: 'Weight loss surgery, without the runaround | Myrakal',
    description: 'Insured or paying cash, Myrakal sorts out the approvals, the all-in price and every appointment for bariatric surgery in Chicagoland. Comparing is free.',
    headline: 'Weight loss surgery, without the runaround.',
    subhead: 'Insured or paying cash, Myrakal sorts out the approvals, the price and every appointment, so you can focus on getting ready.',
    cta: 'Find my best option',
    steps: [
      ['Tell us where you are.', 'A quote, a denial letter, or just your insurance card.'],
      ['Get your options.', 'We check your coverage and what your plan requires before approval, and compare all-in prices from accredited programs.'],
      [REST, 'Every appointment in the pre-op program, the surgery, deposits, financing, rides, records and follow-up care.'],
    ],
    handles: ['Coverage checks, approval requirements and appeals', 'All-in prices: surgeon, hospital, anesthesia and follow-up in one number', 'Scheduling the full program before and after surgery', 'Payment plans', 'Travel and a local doctor for follow-up, if you choose care elsewhere', 'Every bill checked line by line'],
    keepTitle: 'Already have a surgeon? Keep them.',
    keep: 'We handle the approvals, the pre-op program, the paperwork, recovery check-ins and the final bill. One flat fee, shown upfront.',
    fee: "Comparing is free. You pay Myrakal only when you book, and our fee is always shown separately from the hospital's price.",
    closing: ['A quote, a denial letter, or nothing yet. Start here.', 'Tell us where you are and we take it from there.'],
  },
} satisfies Record<string, Corridor>

export const corridorMetadata = (c: Corridor): Metadata => ({ title: c.title, description: c.description, robots: { index: false }, ...pageMetadata(`/${c.slug}`) })
