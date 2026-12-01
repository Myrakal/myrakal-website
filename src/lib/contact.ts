export const CONTACT_PHONE = '+14152265827'
export const CONTACT_EMAIL = 'eshaansood@myrakal.com'
export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mdeepbjw'

const MESSAGE = encodeURIComponent('Hi Myra!')

export const SMS_HREF = `sms:${CONTACT_PHONE}?body=${MESSAGE}`

export const HELLO_EMAIL = 'hello@myrakal.com'

export const mailto = (subject: string, body?: string) =>
  `mailto:${HELLO_EMAIL}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`

export const MAILTO = {
  ask: mailto('Ask Myra', 'Hi Myra,\n\nWhat I need help with:\nMy zip code:\nMy insurance, if any:\n\nIf you have a quote, bill or referral, attach it.'),
  book: mailto('Book through Myra', 'Hi Myra,\n\nI would like to book:\nDays and times that work for me:\nMy insurance, if any:'),
  indexAccess: mailto('Myrakal Index access', 'Hi Myra,\n\nI would like member access to the Myrakal Index.\nWhat I am shopping for:'),
  indexEarly: mailto('Myrakal Index early access', 'Hi Myrakal,\n\nPlease add me to the Myrakal Index early access list.\nWhat I would look up first:'),
  employers: mailto('Myrakal for employers', 'Hi Myrakal,\n\nCompany:\nNumber of employees:\nSelf-funded, level-funded or fully insured:\nCurrent plan administrator, if self-funded:\nBest time to talk:'),
}
