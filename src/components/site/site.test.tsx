import { fireEvent, render, screen, within } from '@testing-library/react'
import Home from '@/app/page'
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
    expect(within(nav).getByRole('link', { name: 'Cases we run' })).toHaveAttribute('href', '/#cases')
    expect(within(nav).queryByRole('link', { name: /Index/ })).toBeNull()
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

jest.mock('posthog-js', () => ({ __esModule: true, default: { capture: jest.fn() } }))

describe('homepage', () => {
  it('leads with big procedures and has one h1, nav, main and footer', () => {
    const { container } = render(<Home />)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Big procedures, handled.')
    expect(container.querySelectorAll('main')).toHaveLength(1)
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    for (const id of ['cases', 'how']) expect(container.querySelector(`#${id}`)).not.toBeNull()
  })

  it('sends every call to action to the intake form, not email', () => {
    const { container } = render(<Home />)
    const main = container.querySelector('main')!
    expect(main.querySelectorAll('a[href^="mailto:"]')).toHaveLength(0)
    const sends = within(main).getAllByRole('button', { name: 'Send your quote' })
    expect(sends).toHaveLength(2)
    fireEvent.click(sends[1])
    expect(screen.getByRole('dialog', { name: 'Tell us about your procedure' })).toBeInTheDocument()
  })

  it('names the founder, links employers and drops the mocked index figures', () => {
    const { container } = render(<Home />)
    expect(screen.getByText('Eshaan Sood')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'See Myrakal for employers' })).toHaveAttribute('href', '/business')
    expect(container.textContent).not.toMatch(/41 myrakal cases|Marlowe Imaging/i)
    expect(container.textContent).not.toContain('\u2014')
  })
})
