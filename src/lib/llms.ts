import { GUIDES } from '@/lib/guides'
import { SITE } from '@/lib/site'
import { TREATMENTS } from '@/lib/treatments'

export const LLMS_TEXT = `# Myrakal

> Myrakal is a healthcare concierge in Chicago, Illinois. Patients ask Myra what they need by email at hello@myrakal.com, and Myrakal finds the best care at the best price, books it and handles the bills. Comparing is free. Myrakal is paid by patients with one case fee shown before booking, and never takes money from providers.

Myrakal is not a medical provider and does not diagnose or treat. Information on this website is not medical advice. In an emergency, call 911 or your local emergency number.

## How it works

- Email Myra at hello@myrakal.com with what you need, plus any quote, bill or referral you have
- Myrakal compares providers on price and quality checks, and a licensed physician reviews every plan
- Comparing is free. Pick an option and Myrakal books it and handles the bills, for one case fee shown before booking
- The Myrakal Index is coming soon
- Myrakal for employers is coming soon

## Pages

- [Home](${SITE}): overview
- [Business](${SITE}/business): Myrakal for employers, coming soon
- [Blog](${SITE}/blog): notes from the Myrakal team
- [Why I started Myrakal](${SITE}/blog/why-i-started-myrakal): the founder on why Myrakal exists
- [What AI can't tell you about healthcare costs](${SITE}/blog/what-ai-cant-tell-you-about-healthcare-costs): why most care prices aren't published, and the Illinois laws that can lower a bill
- [Privacy](${SITE}/privacy): how Myrakal handles your information
- [Terms](${SITE}/terms): the terms for using Myrakal
${Object.values(TREATMENTS).map(({ name, slug, description }) => `- [${name}](${SITE}/${slug}): ${description}`).join('\n')}
- [Guides](${SITE}/guides): all Myrakal guides and tools in one place
${Object.values(GUIDES).map(({ slug, headline, description }) => `- [${headline}](${SITE}/guides/${slug}): ${description}`).join('\n')}
- [Dental insurance calculator](${SITE}/tools/dental-insurance-calculator): see what your dental plan will pay toward a quote after its annual maximum, coverage and deductible
`
