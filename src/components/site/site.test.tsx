import { render, screen, within } from '@testing-library/react'
import Home from '@/app/page'
import { Chapter } from '@/components/site/Chapter'
import { SiteFooter } from '@/components/site/SiteFooter'
import { SiteNav } from '@/components/site/SiteNav'
import { HELLO_EMAIL, MAILTO, mailto } from '@/lib/contact'

describe('mailto links', () => {
  it('opens an email to hello@myrakal.com with an encoded subject and body', () => {
    expect(HELLO_EMAIL).toBe('hello@myrakal.com')
    expect(mailto('Ask Myra', 'Hi Myra,\nMy zip code:')).toBe('mailto:hello@myrakal.com?subject=Ask%20Myra&body=Hi%20Myra%2C%0AMy%20zip%20code%3A')
    expect(MAILTO.ask).toMatch(/^mailto:hello@myrakal\.com\?subject=Ask%20Myra&body=/)
    expect(MAILTO.employers).toContain('subject=Myrakal%20for%20employers')
  })
})

describe('site navigation', () => {
  it('links to the homepage sections, the employer page and Ask Myra', () => {
    render(<SiteNav />)
    const nav = screen.getByRole('navigation', { name: 'Main' })
    expect(within(nav).getByRole('link', { name: 'Myrakal home' })).toHaveAttribute('href', '/')
    expect(within(nav).getByRole('link', { name: 'How it works' })).toHaveAttribute('href', '/#how')
    expect(within(nav).getByRole('link', { name: 'What we handle' })).toHaveAttribute('href', '/#everything')
    expect(within(nav).getByRole('link', { name: /Index/ })).toHaveAttribute('href', '/#index')
    expect(within(nav).getByRole('link', { name: /employers/i })).toHaveAttribute('href', '/business')
    expect(within(nav).getByRole('link', { name: 'Blog' })).toHaveAttribute('href', '/blog')
    expect(within(nav).getByRole('link', { name: 'Blog' })).not.toHaveClass('hidden')
    expect(within(nav).getByRole('button', { name: /Ask Myra/ })).toHaveAttribute('aria-haspopup', 'dialog')
  })
})

describe('site footer', () => {
  it('links the blog, employer page and every legal page', () => {
    render(<SiteFooter />)
    const footer = screen.getByRole('contentinfo')
    const href = (name: RegExp) => within(footer).getByRole('link', { name }).getAttribute('href')
    expect(href(/^Blog$/)).toBe('/blog')
    expect(href(/For employers/)).toBe('/business')
    expect(href(/Privacy Policy/)).toBe('/privacy')
    expect(href(/Terms of Service/)).toBe('/terms')
    expect(href(/Messaging Terms/)).toBe('/messaging')
    expect(href(/Accessibility/)).toBe('/accessibility')
    expect(href(/hello@myrakal\.com/)).toBe('mailto:hello@myrakal.com')
    expect(footer).toHaveTextContent(/Not for emergencies/)
  })

  it('does not link the old treatment pages', () => {
    render(<SiteFooter />)
    const hrefs = within(screen.getByRole('contentinfo')).getAllByRole('link').map((a) => a.getAttribute('href'))
    expect(hrefs).not.toContain('/dental')
    expect(hrefs).not.toContain('/guides')
  })
})

describe('homepage chapters', () => {
  it('numbers the chapters with what we handle before the index', () => {
    render(<Home />)
    const label = (id: string) => document.getElementById(id)?.getAttribute('aria-label')
    expect(label('everything')).toBe('What we handle')
    expect(within(document.getElementById('everything')!).getByText('05')).toBeInTheDocument()
    expect(within(document.getElementById('index')!).getByText('06')).toBeInTheDocument()
    const ids = [...document.querySelectorAll('section[id]')].map((s) => s.id)
    expect(ids.indexOf('care')).toBeLessThan(ids.indexOf('everything'))
    expect(ids.indexOf('everything')).toBeLessThan(ids.indexOf('index'))
  })
})

describe('chapter', () => {
  it('shows its number, label and bridge line and can be linked to', () => {
    const { container } = render(<Chapter n="03" id="how" label="How it works" bridge="3 options passed every check"><p>body</p></Chapter>)
    expect(container.querySelector('#how')).not.toBeNull()
    expect(screen.getByText('03')).toBeInTheDocument()
    expect(screen.getByText('How it works')).toBeInTheDocument()
    expect(screen.getByText(/3 options passed every check/)).toBeInTheDocument()
    expect(screen.getByText('body')).toBeInTheDocument()
  })
})

describe('homepage shell', () => {
  it('has one main landmark, the nav, the footer and five chapters', () => {
    const { container } = render(<Home />)
    expect(container.querySelectorAll('main')).toHaveLength(1)
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    for (const id of ['problem', 'approach', 'how', 'care', 'index']) expect(container.querySelector(`#${id}`)).not.toBeNull()
  })

  it('ends with an Ask Myra call to action', () => {
    render(<Home />)
    const cta = screen.getByRole('region', { name: 'Need care? Just ask.' })
    expect(within(cta).getByRole('button', { name: /Ask Myra/ })).toHaveAttribute('aria-haspopup', 'dialog')
    expect(within(cta).getByRole('link', { name: /For employers/ })).toHaveAttribute('href', '/business')
  })
})
