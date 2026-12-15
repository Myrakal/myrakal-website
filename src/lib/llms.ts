import { GUIDES } from '@/lib/guides'
import { SITE } from '@/lib/site'
import { TREATMENTS } from '@/lib/treatments'

export const LLMS_TEXT = `# Myrakal

> Myrakal runs big, complex procedures end to end in Chicago, Illinois: dental implants, bariatric, orthopedic and other surgery. Patients send a quote or treatment plan through the form at myrakal.com or by email at hello@myrakal.com, and Myrakal handles the money and the logistics: coverage, real prices, payment plans, booking and every bill. Comparing is free. Myrakal is paid by patients with one case fee shown before booking, and never takes money from providers.

Myrakal is not a medical provider and does not diagnose or treat. Information on this website is not medical advice. In an emergency, call 911 or your local emergency number.

## How it works

- Email Myra at hello@myrakal.com with what you need, plus any quote, bill or referral you have
- Myrakal compares providers on price and quality checks, and a licensed physician reviews every plan
- Comparing is free. Pick an option and Myrakal books it and handles the bills, for one case fee shown before booking
- The Myrakal Index is coming soon
- Myrakal for employers runs employees' big procedures for self-funded plans and ICHRA employers, starting with a 60-day pilot

## Pages

- [Home](${SITE}): overview
- [Business](${SITE}/business): Myrakal for employers, 60-day pilots for self-funded plans and ICHRA employers
- [Blog](${SITE}/blog): notes from the Myrakal team
- [Why I started Myrakal](${SITE}/blog/why-i-started-myrakal): the founder on why Myrakal exists
- [Privacy](${SITE}/privacy): how Myrakal handles your information
- [Terms](${SITE}/terms): the terms for using Myrakal
${Object.values(TREATMENTS).map(({ name, slug, description }) => `- [${name}](${SITE}/${slug}): ${description}`).join('\n')}
- [Guides](${SITE}/guides): all Myrakal guides and tools in one place
${Object.values(GUIDES).map(({ slug, headline, description }) => `- [${headline}](${SITE}/guides/${slug}): ${description}`).join('\n')}
- [Dental insurance calculator](${SITE}/tools/dental-insurance-calculator): see what your dental plan will pay toward a quote after its annual maximum, coverage and deductible
`
