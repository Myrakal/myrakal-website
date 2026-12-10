import { render, screen, within } from '@testing-library/react'
import { notFound } from 'next/navigation'

import Post, { generateMetadata, generateStaticParams } from './page'
import { MAILTO } from '@/lib/contact'
import { SITE } from '@/lib/site'

jest.mock('next/navigation', () => ({
  notFound: jest.fn(() => {
    throw new Error('NEXT_NOT_FOUND')
  }),
}))

const params = (slug: string) => ({ params: Promise.resolve({ slug }) })
const renderPost = async (slug = 'why-i-started-myrakal') => render(await Post(params(slug)))

describe('blog post', () => {
  it('generates a page for each post', async () => {
    expect(await generateStaticParams()).toEqual([{ slug: 'why-i-started-myrakal' }, { slug: 'what-ai-cant-tell-you-about-healthcare-costs' }])
  })

  it('renders the founder post', async () => {
    await renderPost()
    expect(screen.getByRole('heading', { level: 1, name: 'Why I started Myrakal' })).toBeInTheDocument()
    expect(screen.getByText('A while ago, a friend of mine had a seizure.')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Healthcare should be as easy as buying candy' })).toBeInTheDocument()
    expect(screen.getByRole('region', { name: 'Myrakal in brief' })).toBeInTheDocument()
    expect(within(screen.getByRole('navigation', { name: 'Breadcrumb' })).getByRole('link', { name: 'Blog' })).toHaveAttribute('href', '/blog')
    expect(screen.getAllByRole('link', { name: /Ask Myra/ }).at(-1)).toHaveAttribute('href', MAILTO.ask)
  })

  it('calls notFound for an unknown slug', async () => {
    await expect(Post(params('nope'))).rejects.toThrow('NEXT_NOT_FOUND')
    expect(notFound).toHaveBeenCalled()
  })

  it('has article metadata', async () => {
    const meta = await generateMetadata(params('why-i-started-myrakal'))
    expect(meta.title).toBe('Why I started Myrakal: making healthcare as simple as it should be')
    expect(meta.description).toBe("A friend's seizure, a price nobody could tell him, and why Myrakal is making healthcare in Chicago as easy as buying candy.")
    expect(meta.alternates?.canonical).toBe('/blog/why-i-started-myrakal')
    expect(meta.openGraph).toMatchObject({ type: 'article' })
  })

  it('publishes BlogPosting and BreadcrumbList JSON-LD', async () => {
    const { container } = await renderPost()
    const data = [...container.querySelectorAll('script[type="application/ld+json"]')].flatMap((s) => JSON.parse(s.textContent!))
    expect(data.find((d) => d['@type'] === 'BlogPosting')).toMatchObject({
      headline: 'Why I started Myrakal',
      datePublished: '2026-12-01',
      author: { '@type': 'Person', name: 'Eshaan Sood', jobTitle: 'Founder', worksFor: { '@id': `${SITE}/#organization` } },
      publisher: { '@id': `${SITE}/#organization` },
      mainEntityOfPage: `${SITE}/blog/why-i-started-myrakal`,
    })
    const crumbs = data.find((d) => d['@type'] === 'BreadcrumbList')
    expect(crumbs.itemListElement.map((i: { name: string }) => i.name)).toEqual(['Home', 'Blog', 'Why I started Myrakal'])
    expect(data.find((d) => d['@type'] === 'Organization')).toMatchObject({ '@id': `${SITE}/#organization` })
  })

  it('shows a breadcrumb ending at the current post', async () => {
    await renderPost()
    const nav = screen.getByRole('navigation', { name: 'Breadcrumb' })
    expect(within(nav).getAllByRole('link').map((a) => a.getAttribute('href'))).toEqual(['/', '/blog'])
    const current = within(nav).getByText('Why I started Myrakal')
    expect(current).toHaveAttribute('aria-current', 'page')
    expect(current.tagName).not.toBe('A')
    expect(within(nav).queryByText("Founder's note")).not.toBeInTheDocument()
  })

  it('keeps the visible byline and uses readable meta text', async () => {
    const { container } = await renderPost()
    expect(container.textContent).toContain('By Eshaan, founder')
    const meta = screen.getByText(/min read/)
    expect(meta).toHaveClass('text-stone')
    expect(meta).not.toHaveClass('text-sand')
  })

  it('hides the duplicate pull quote from screen readers', async () => {
    const { container } = await renderPost()
    expect(container.querySelector('blockquote')).toBeNull()
    const quote = screen.getByText('Everything sits inside an opaque bubble. Myrakal exists to pop it.')
    expect(quote.tagName).toBe('P')
    expect(quote).toHaveAttribute('aria-hidden', 'true')
  })

  it('has no em dashes', async () => {
    const { container } = await renderPost()
    expect(container.textContent).not.toContain('—')
  })

  describe('what AI cannot tell you post', () => {
    const slug = 'what-ai-cant-tell-you-about-healthcare-costs'

    it('renders the quick answer, question headings and tables', async () => {
      await renderPost(slug)
      expect(screen.getByRole('heading', { level: 1, name: "What AI can't tell you about healthcare costs" })).toBeInTheDocument()
      expect(screen.getByRole('region', { name: 'The quick answer' })).toBeInTheDocument()
      expect(screen.getByRole('heading', { level: 2, name: "Why can't AI tell me what my care will cost?" })).toBeInTheDocument()
      expect(screen.getByRole('heading', { level: 2, name: 'Can laws really lower my medical bill?' })).toBeInTheDocument()
      expect(screen.getAllByRole('table')).toHaveLength(2)
      expect(screen.getByRole('table', { name: /Laws and programs/ })).toBeInTheDocument()
      expect(screen.getByText(/We can't promise every bill matches the quote/)).toBeInTheDocument()
    })

    it('has article metadata', async () => {
      const meta = await generateMetadata(params(slug))
      expect(meta.title).toBe("What AI can't tell you about healthcare costs (2026)")
      expect(String(meta.description).length).toBeLessThanOrEqual(155)
      expect(meta.alternates?.canonical).toBe(`/blog/${slug}`)
    })

    it('marks up only the visible FAQ', async () => {
      const { container } = await renderPost(slug)
      const data = [...container.querySelectorAll('script[type="application/ld+json"]')].flatMap((s) => JSON.parse(s.textContent!))
      const faq = data.find((d) => d['@type'] === 'FAQPage')
      expect(faq.mainEntity).toHaveLength(5)
      for (const q of faq.mainEntity) expect(screen.getByText(q.name)).toBeInTheDocument()
    })

    it('has no em dashes', async () => {
      const { container } = await renderPost(slug)
      expect(container.textContent).not.toContain('\u2014')
    })
  })

  it('has no FAQPage on the founder post', async () => {
    const { container } = await renderPost()
    expect(container.innerHTML).not.toContain('FAQPage')
  })
})
