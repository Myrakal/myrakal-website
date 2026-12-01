import type { Metadata } from 'next'

import { LegalPage, type LegalSection } from '@/components/site/LegalPage'
import { HELLO_EMAIL } from '@/lib/contact'
import { pageMetadata } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Accessibility | Myrakal',
  description: 'Our commitment to a website and service anyone can use.',
  ...pageMetadata('/accessibility'),
}

const SECTIONS: LegalSection[] = [
  { title: 'Our goal', body: <p>We design myrakal.com to aim for the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA. That includes readable contrast, keyboard navigation, screen reader labels and pages that work at any size.</p> },
  { title: 'Other ways to reach us', body: <p>If something on our site does not work for you, you can do everything by email at <a href={`mailto:${HELLO_EMAIL}`}>{HELLO_EMAIL}</a>. Tell us what format works best and we will use it.</p> },
  { title: 'Help with care', body: <p>When we book care, we can ask providers about accessible entrances, interpreters and other accommodations for you.</p> },
  { title: 'Feedback', body: <p>Found a problem? Email <a href={`mailto:${HELLO_EMAIL}?subject=Accessibility`}>{HELLO_EMAIL}</a> with the page and what happened. We aim to reply within 2 business days.</p> },
]

export default function Accessibility() {
  return <LegalPage kicker="ACCESSIBILITY" title="Myrakal is for everyone." lede="Our commitment to a website and service anyone can use." updated="2026-12-01" sections={SECTIONS} />
}
