import type { Metadata } from 'next'

import { LegalPage, type LegalSection } from '@/components/site/LegalPage'
import { HELLO_EMAIL } from '@/lib/contact'
import { pageMetadata } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy Policy | Myrakal',
  description: 'How Myrakal collects, uses and protects what you share with us, in plain language.',
  ...pageMetadata('/privacy'),
}

const SECTIONS: LegalSection[] = [
  { title: 'Who we are', body: <p>Myrakal Inc. helps people find, book and pay for care. When you ask Myra or our team for help, you share personal and health information with us. This policy explains what we do with it.</p> },
  { title: 'What we collect', body: <ul><li><strong>Contact details:</strong> your name, email, phone number and zip code.</li><li><strong>Health and care details you share:</strong> what you need help with, referrals, quotes, bills, records and prescriptions.</li><li><strong>Insurance details:</strong> your plan, member ID and benefits, when you give them to us.</li><li><strong>Messages:</strong> emails and texts between you, Myra and our team.</li><li><strong>Site usage:</strong> basic analytics about how our website is used, such as pages viewed and the device type.</li></ul> },
  { title: 'How we use it', body: <ul><li>To find care options, compare prices and book appointments you approve.</li><li>To talk with providers, pharmacies and insurers on your behalf, only for your case.</li><li>To review bills, appeal denials and follow up after your care.</li><li>To build the Myrakal Index from prices and billing outcomes, with names and personal details removed.</li><li>To improve our service and keep it secure.</li></ul> },
  { title: 'How we share it', body: <><p>We share information only to do what you asked us to do, or when the law requires it.</p><ul><li><strong>Providers, pharmacies and insurers</strong> involved in your care.</li><li><strong>Service providers</strong> who help us run Myrakal, such as email, hosting and secure storage, under contracts that limit how they use your data.</li><li><strong>Legal requests</strong> when we are required to respond.</li><li><strong>Meta, only if you came from one of its ads:</strong> if you click a Meta ad and send us a request within 7 days, we tell Meta that a request came from that ad click, along with your IP address and browser type, so we can measure our ads. We never send your name, contact details or anything about the care you asked about.</li></ul><p>We never sell your personal information. We never use your health information for advertising. We never accept payment from providers for sending you to them.</p></> },
  { title: 'The Myrakal Index', body: <p>Prices, wait times and billing outcomes in the Index are combined across many cases. The Index never shows your name or anything that identifies you. Reviews are shown without your full name.</p> },
  { title: 'Your choices', body: <><ul><li>Ask for a copy of your information, or ask us to correct or delete it, by emailing <a href={`mailto:${HELLO_EMAIL}`}>{HELLO_EMAIL}</a>.</li><li>Stop texts at any time by replying STOP.</li><li>Unsubscribe from emails with the link in any email.</li></ul><p>We respond to requests within 30 days.</p></> },
  { title: 'How long we keep it', body: <p>We keep case information while we are working with you and for a limited time afterward to handle billing, follow-ups and legal obligations. After that, we delete it or remove anything that identifies you.</p> },
  { title: 'Security', body: <p>We protect your information with encryption in transit and at rest, access limited to the people working on your case, and regular reviews of who can see what.</p> },
  { title: 'Children', body: <p>Myrakal is for adults 18 and older. A parent or guardian can ask for help on behalf of a child.</p> },
  { title: 'Changes to this policy', body: <p>If we make important changes, we will email you before they take effect.</p> },
  { title: 'Contact us', body: <><p>Questions about privacy? Email <a href={`mailto:${HELLO_EMAIL}`}>{HELLO_EMAIL}</a>.</p><p>Myrakal Inc., Chicago, Illinois.</p></> },
]

export default function Privacy() {
  return <LegalPage kicker="PRIVACY POLICY" title="Your health information stays yours." lede="How Myrakal collects, uses and protects what you share with us, in plain language." updated="2026-12-15" sections={SECTIONS} />
}
