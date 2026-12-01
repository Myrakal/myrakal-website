import type { Metadata } from 'next'

import { LegalPage, type LegalSection } from '@/components/site/LegalPage'
import { HELLO_EMAIL } from '@/lib/contact'
import { pageMetadata } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Terms of Service | Myrakal',
  description: 'What you can expect from Myrakal, and what we ask of you.',
  ...pageMetadata('/terms'),
}

const SECTIONS: LegalSection[] = [
  { title: 'Agreeing to these terms', body: <p>By using the Myrakal website, emailing or texting Myra, or asking us to work on a case, you agree to these terms.</p> },
  { title: 'What Myrakal does', body: <><p>Myrakal finds care options, compares prices, books appointments you approve and handles the paperwork around them, including bills, records and insurance.</p><p>Myrakal is not a doctor, a hospital, a pharmacy or an insurance company. We do not diagnose or treat. The providers you choose are responsible for your care.</p></> },
  { title: 'Not for emergencies', body: <p>Myrakal is not for emergencies. If you think you may have a medical emergency, call 911 or go to the nearest emergency room.</p> },
  { title: 'Physician review', body: <p>A licensed physician reviews case plans before options reach you. This review checks that the options are reasonable. It does not replace the advice of your own doctor.</p> },
  { title: 'Prices and fees', body: <ul><li>Comparing options is free.</li><li>When we book your care, there is one case fee, shown before you say yes.</li><li>All-in prices are the providers&apos; quotes at the time we share them. If your care changes, the price can change, and we will tell you before you are charged.</li><li>We never take money from providers for sending you to them.</li></ul> },
  { title: 'Your responsibilities', body: <ul><li>Give us accurate information about your needs and insurance.</li><li>Tell us before your appointment if anything changes.</li><li>Use Myrakal only for yourself, or for someone who has allowed you to act for them.</li></ul> },
  { title: 'Cancellations and refunds', body: <p>You can cancel a case at any time before your care is booked at no cost. After booking, each provider&apos;s cancellation policy applies, and we will tell you what it is before you confirm.</p> },
  { title: 'The Myrakal Index', body: <p>Index prices and data are for information only. Actual prices depend on your situation and can change. Ask Myra before you book.</p> },
  { title: 'Limits of our liability', body: <p>We work hard to get things right, but we cannot guarantee any provider&apos;s care, availability or final bill. To the extent the law allows, our liability is limited to the fees you paid Myrakal for the case involved.</p> },
  { title: 'Governing law', body: <p>These terms are governed by the laws of the State of Illinois.</p> },
  { title: 'Changes', body: <p>If we make important changes, we will email you before they take effect.</p> },
  { title: 'Contact us', body: <p>Email <a href={`mailto:${HELLO_EMAIL}`}>{HELLO_EMAIL}</a>. Myrakal Inc., Chicago, Illinois.</p> },
]

export default function Terms() {
  return <LegalPage kicker="TERMS OF SERVICE" title="The rules of working together." lede="What you can expect from Myrakal, and what we ask of you." updated="2026-12-01" sections={SECTIONS} />
}
