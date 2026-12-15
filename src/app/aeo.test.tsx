import { HELLO_EMAIL } from '@/lib/contact'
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

  it('names the founder, the hello inbox and Chicago without inventing social profiles', async () => {
    const { ORGANIZATION } = await import('@/lib/structured-data')
    expect(ORGANIZATION.founder).toEqual([{ '@type': 'Person', name: 'Eshaan Sood', jobTitle: 'Founder' }])
    expect(ORGANIZATION.email).toBe(HELLO_EMAIL)
    expect(ORGANIZATION.contactPoint).toMatchObject({ '@type': 'ContactPoint', email: HELLO_EMAIL })
    expect(ORGANIZATION.areaServed).toEqual({ '@type': 'City', name: 'Chicago' })
    expect(ORGANIZATION.slogan).toBe('Healthcare, as it should be.')
    expect(ORGANIZATION.address).toMatchObject({ addressLocality: 'Chicago', addressRegion: 'IL' })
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

  it('describes the big-procedure service in llms.txt', async () => {
    const { LLMS_TEXT: text } = await import('@/lib/llms')
    expect(text).toMatch(/big, complex procedures end to end in Chicago/i)
    expect(text).toContain('hello@myrakal.com')
    expect(text).toMatch(/the money and the logistics/i)
    expect(text).toMatch(/licensed physician reviews every plan/i)
    expect(text).toMatch(/comparing is free/i)
    expect(text).toMatch(/one case fee/i)
    expect(text).toMatch(/never takes money from providers/i)
    expect(text).not.toMatch(/Index.*coming soon/i)
    expect(text).toMatch(/employers.*60-day pilot/i)
    expect(text).not.toMatch(/employers.*coming soon/i)
    expect(text).not.toMatch(/\u2014/)
    expect(text).not.toMatch(/clinics/i)
  })

  it('lists the business, blog and legal pages in llms.txt', async () => {
    const { LLMS_TEXT: text } = await import('@/lib/llms')
    for (const path of ['/business', '/blog', '/blog/why-i-started-myrakal', '/privacy', '/terms']) {
      expect(text).toContain(`](https://www.myrakal.com${path}): `)
    }
  })
})
