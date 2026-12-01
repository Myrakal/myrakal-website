import type { Metadata } from 'next'

import { LegalPage, type LegalSection } from '@/components/site/LegalPage'
import { HELLO_EMAIL } from '@/lib/contact'
import { pageMetadata } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Messaging Terms | Myrakal',
  description: 'How we message you, and how to change it.',
  ...pageMetadata('/messaging'),
}

const SECTIONS: LegalSection[] = [
  { title: 'How messaging works', body: <p>When you ask Myra for help by email or text, you agree to receive messages from Myrakal about your request, such as options, appointment confirmations, reminders and bill updates.</p> },
  { title: 'How often', body: <p>Message frequency depends on your case. Most people hear from us a few times a week while a case is active.</p> },
  { title: 'Costs', body: <p>Myrakal does not charge for messages. Message and data rates from your carrier may apply.</p> },
  { title: 'Stopping messages', body: <ul><li>Reply <strong>STOP</strong> to any text to stop texts.</li><li>Reply <strong>HELP</strong> for help, or email <a href={`mailto:${HELLO_EMAIL}`}>{HELLO_EMAIL}</a>.</li><li>Use the unsubscribe link in any email.</li></ul> },
  { title: 'Consent', body: <p>Agreeing to receive messages is not required to use Myrakal. You can always reach us by email instead.</p> },
  { title: 'Your privacy', body: <p>Messages are handled as described in our <a href="/privacy">Privacy Policy</a>. We never share your phone number for marketing.</p> },
]

export default function Messaging() {
  return <LegalPage kicker="MESSAGING TERMS" title="Texts and emails from Myra." lede="How we message you, and how to change it." updated="2026-12-01" sections={SECTIONS} />
}
