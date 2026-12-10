import { existsSync, readFileSync } from 'node:fs'

import { metadata as layout } from './layout'
import robots from './robots'
import sitemap from './sitemap'

const SITE = 'https://www.myrakal.com'

describe('search and sharing', () => {
  it('resolves every URL against the live site', () => {
    expect(String(layout.metadataBase)).toBe(`${SITE}/`)
    expect(layout.description).toBe('Myrakal is a Chicago healthcare concierge. Ask Myra and we find the best care at the best price, book it and handle the bills. Comparing is free.')
    expect(layout.description).not.toMatch(/\u2014/)
    expect(layout.openGraph).toMatchObject({ siteName: 'Myrakal', type: 'website', locale: 'en_US' })
  })

  it('lists the home page, treatment pages, guides, the calculator, business, blog and legal pages in the sitemap', () => {
    expect(sitemap().map((entry) => entry.url)).toEqual([SITE, `${SITE}/dental`, `${SITE}/cosmetic`, `${SITE}/guides`, `${SITE}/guides/verify-a-dentist-or-surgeon`, `${SITE}/guides/is-dental-work-abroad-safe`, `${SITE}/guides/when-not-to-get-dental-work-abroad`, `${SITE}/guides/dental-tourism-facilitators-compared`, `${SITE}/how-we-verify`, `${SITE}/tools/dental-insurance-calculator`, `${SITE}/business`, `${SITE}/blog`, `${SITE}/blog/why-i-started-myrakal`, `${SITE}/blog/what-ai-cant-tell-you-about-healthcare-costs`, `${SITE}/privacy`, `${SITE}/terms`, `${SITE}/messaging`, `${SITE}/accessibility`])
  })

  it('weights the new pages and dates the founder post', () => {
    const entry = (path: string) => sitemap().find((e) => e.url === `${SITE}${path}`)
    expect(entry('/business')?.priority).toBe(0.7)
    expect(entry('/blog')?.priority).toBe(0.7)
    expect(entry('/blog/why-i-started-myrakal')).toMatchObject({ priority: 0.6, lastModified: '2026-12-01' })
    for (const path of ['/privacy', '/terms', '/messaging', '/accessibility']) expect(entry(path)?.priority).toBe(0.3)
  })

  it('allows discovery and user fetchers without opting into model training', () => {
    const robotsFile = robots()
    expect(robotsFile.sitemap).toBe(`${SITE}/sitemap.xml`)
    expect(Array.isArray(robotsFile.rules)).toBe(true)
    const rules = Array.isArray(robotsFile.rules) ? robotsFile.rules : [robotsFile.rules]
    const ruleFor = (agent: string) => rules.find((rule) =>
      (Array.isArray(rule.userAgent) ? rule.userAgent : [rule.userAgent]).includes(agent),
    )

    for (const agent of ['Googlebot', 'Bingbot', 'OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User']) {
      expect(ruleFor(agent)?.allow).toBe('/')
    }
    for (const agent of ['GPTBot', 'ClaudeBot', 'Google-Extended']) {
      expect(ruleFor(agent)?.disallow).toBe('/')
    }
    expect(ruleFor('*')?.allow).toBe('/')
  })

  it('reads the site address from the environment, defaulting to the live site', async () => {
    jest.resetModules()
    process.env.NEXT_PUBLIC_SITE_URL = 'https://myrakal.com'
    const { SITE: fromEnv } = await import('@/lib/site')
    expect(fromEnv).toBe('https://myrakal.com')
    delete process.env.NEXT_PUBLIC_SITE_URL
  })

  it('gives the home page a canonical URL, title and description', async () => {
    const { metadata } = await import('./page')
    expect(metadata.alternates?.canonical).toBe('/')
    expect(metadata.title).toBe('Myrakal | Best care at the best price in Chicago')
    expect(metadata.description?.length).toBeGreaterThan(40)
    expect(metadata.description?.length).toBeLessThanOrEqual(160)
  })

  it('pairs every canonical URL with a page-specific Open Graph URL', async () => {
    const [{ metadata: home }, { metadata: dental }, { metadata: cosmetic }, { metadata: guides }, { metadata: verification }, { metadata: calculator }, guideRoute] = await Promise.all([
      import('./page'),
      import('./dental/page'),
      import('./cosmetic/page'),
      import('./guides/page'),
      import('./how-we-verify/page'),
      import('./tools/dental-insurance-calculator/page'),
      import('./guides/[slug]/page'),
    ])
    const guide = await guideRoute.generateMetadata({ params: Promise.resolve({ slug: 'is-dental-work-abroad-safe' }) })

    for (const page of [home, dental, cosmetic, guides, verification, calculator, guide]) {
      expect((page.openGraph as { url?: string })?.url).toBe(page.alternates?.canonical)
    }
  })

  it('ships a share image with alt text', () => {
    expect(existsSync(`${__dirname}/opengraph-image.jpg`)).toBe(true)
    expect(existsSync(`${__dirname}/opengraph-image.alt.txt`)).toBe(true)
  })

  it('sizes the share image at 1200 by 630', () => {
    const bytes = readFileSync(`${__dirname}/opengraph-image.jpg`)
    expect(bytes.readUInt16BE(0)).toBe(0xffd8)
    let offset = 2
    let size: { width: number; height: number } | undefined
    while (offset < bytes.length && !size) {
      const marker = bytes[offset + 1]
      if (marker === 0xc0 || marker === 0xc2) size = { height: bytes.readUInt16BE(offset + 5), width: bytes.readUInt16BE(offset + 7) }
      offset += 2 + bytes.readUInt16BE(offset + 2)
    }
    expect(size).toEqual({ width: 1200, height: 630 })
  })
})
