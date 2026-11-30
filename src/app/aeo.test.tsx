import { CONTACT_EMAIL } from '@/lib/contact'
import { render } from '@testing-library/react'

import Home from '@/app/page'
import { JsonLd } from '@/components/JsonLd'

describe('answer engine markup', () => {
  it('describes Myrakal as an organization and a website on the home page', () => {
    const { container } = render(<Home />)
    const items = [...container.querySelectorAll('script[type="application/ld+json"]')].flatMap((s) => JSON.parse(s.textContent!))
    expect(items.find((i) => i['@type'] === 'Organization')).toMatchObject({ name: 'Myrakal', url: 'https://www.myrakal.com' })
    expect(items.find((i) => i['@type'] === 'WebSite')).toMatchObject({ name: 'Myrakal' })
    expect(items.find((i) => i['@type'] === 'Organization').slogan).toBe('Healthcare, as it should be.')
  })

  it('names the founders and a support contact without inventing social profiles', async () => {
    const { ORGANIZATION } = await import('@/lib/structured-data')
    expect(ORGANIZATION.founder.map((f) => f.name)).toEqual(['Eshaan Sood', 'Anirudh Kuppili'])
    expect(ORGANIZATION.founder.every((f) => f['@type'] === 'Person' && f.jobTitle)).toBe(true)
    expect(CONTACT_EMAIL).toBe('hello@myrakal.com')
    expect(ORGANIZATION.email).toBe(CONTACT_EMAIL)
    expect(ORGANIZATION.contactPoint).toMatchObject({ '@type': 'ContactPoint', email: CONTACT_EMAIL })
    expect(ORGANIZATION).not.toHaveProperty('sameAs')
  })

  it('escapes markup inside structured data', () => {
    const { container } = render(<JsonLd data={{ name: '</script><b>x</b>' }} />)
    expect(container.querySelector('script')!.innerHTML).not.toContain('</script>')
  })

  it('publishes a plain-language summary for AI crawlers', async () => {
    const { LLMS_TEXT: text } = await import('@/lib/llms')
    expect(text.startsWith('# Myrakal')).toBe(true)
    expect(text).toMatch(/free/i)
    expect(text).toMatch(/dental/i)
    expect(text).toMatch(/cosmetic/i)
    expect(text).not.toMatch(/autonomous|intelligent data platform/i)
    expect(text).toMatch(/not medical advice/i)
  })
})
