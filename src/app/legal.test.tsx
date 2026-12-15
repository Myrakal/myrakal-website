import { render, screen, within } from '@testing-library/react'
import { LegalPage } from '@/components/site/LegalPage'
import Privacy, { metadata as privacyMeta } from '@/app/privacy/page'
import Terms, { metadata as termsMeta } from '@/app/terms/page'
import Messaging, { metadata as messagingMeta } from '@/app/messaging/page'
import Accessibility, { metadata as accessibilityMeta } from '@/app/accessibility/page'

const pages = [
  { name: 'privacy', Page: Privacy, meta: privacyMeta, title: 'Privacy Policy | Myrakal', h1: 'Your health information stays yours.', kicker: 'PRIVACY POLICY', sections: 11, updated: ['2026-12-15', 'December 15, 2026'] },
  { name: 'terms', Page: Terms, meta: termsMeta, title: 'Terms of Service | Myrakal', h1: 'The rules of working together.', kicker: 'TERMS OF SERVICE', sections: 12, updated: ['2026-12-01', 'December 1, 2026'] },
  { name: 'messaging', Page: Messaging, meta: messagingMeta, title: 'Messaging Terms | Myrakal', h1: 'Texts and emails from Myra.', kicker: 'MESSAGING TERMS', sections: 6, updated: ['2026-12-01', 'December 1, 2026'] },
  { name: 'accessibility', Page: Accessibility, meta: accessibilityMeta, title: 'Accessibility | Myrakal', h1: 'Myrakal is for everyone.', kicker: 'ACCESSIBILITY', sections: 4, updated: ['2026-12-01', 'December 1, 2026'] },
]

describe.each(pages)('$name page', ({ Page, meta, title, h1, kicker, sections, updated: [iso, long] }) => {
  it('renders one h1, the kicker and the last updated date', () => {
    render(<Page />)
    const h1s = screen.getAllByRole('heading', { level: 1 })
    expect(h1s).toHaveLength(1)
    expect(h1s[0]).toHaveTextContent(h1)
    expect(screen.getByText(kicker)).toBeInTheDocument()
    const time = screen.getByText(long)
    expect(time.tagName).toBe('TIME')
    expect(time).toHaveAttribute('datetime', iso)
    expect(time.parentElement).toHaveTextContent(`Last updated ${long}`)
    expect(meta.title).toBe(title)
    expect(meta.description).toBeTruthy()
  })

  it('links every table of contents entry to its section', () => {
    const { container } = render(<Page />)
    const links = within(screen.getByRole('navigation', { name: 'On this page' })).getAllByRole('link')
    const headings = within(screen.getByRole('article')).getAllByRole('heading', { level: 2 })
    expect(links).toHaveLength(sections)
    expect(headings).toHaveLength(sections)
    links.forEach((link, i) => {
      const id = link.getAttribute('href')!.slice(1)
      expect(container.querySelector(`#${id}`)).toBe(headings[i].closest('section'))
      expect(link).toHaveTextContent(headings[i].textContent!)
    })
  })

  it('links every contact email to hello@myrakal.com', () => {
    render(<Page />)
    const article = screen.getByRole('article')
    expect(article).toHaveTextContent('hello@myrakal.com')
    const mailLinks = within(article).getAllByRole('link').filter((a) => a.getAttribute('href')!.startsWith('mailto:'))
    mailLinks.forEach((a) => {
      expect(a.getAttribute('href')!.split('?')[0]).toBe('mailto:hello@myrakal.com')
      expect(a).toHaveTextContent('hello@myrakal.com')
    })
  })
})

it('links the privacy choices email', () => {
  render(<Privacy />)
  const choices = screen.getByRole('heading', { name: 'Your choices' }).closest('section')!
  expect(within(choices).getByRole('link', { name: 'hello@myrakal.com' })).toHaveAttribute('href', 'mailto:hello@myrakal.com')
})

describe('LegalPage', () => {
  it('formats the updated date from the prop', () => {
    render(<LegalPage kicker="K" title="T" lede="L" updated="2027-03-09" sections={[]} />)
    expect(screen.getByText('March 9, 2027')).toHaveAttribute('datetime', '2027-03-09')
  })

  it('keeps section ids unique when titles collide', () => {
    const { container } = render(
      <LegalPage kicker="K" title="T" lede="L" updated="2026-12-01" sections={[{ title: 'Contact us', body: null }, { title: 'Contact us!', body: null }, { title: 'Other', body: null }]} />,
    )
    const ids = [...container.querySelectorAll('article section')].map((s) => s.id)
    expect(ids).toEqual(['contact-us-0', 'contact-us-1', 'other'])
    const hrefs = within(screen.getByRole('navigation', { name: 'On this page' })).getAllByRole('link').map((a) => a.getAttribute('href'))
    expect(hrefs).toEqual(['#contact-us-0', '#contact-us-1', '#other'])
  })

  it('uses the claret-dark token for link hover', () => {
    render(<LegalPage kicker="K" title="T" lede="L" updated="2026-12-01" sections={[]} />)
    expect(screen.getByRole('article').className).toContain('[&_a:hover]:text-claret-dark')
  })
})

describe.each([Privacy, Terms, Messaging, Accessibility])('contact link', (Page) => {
  it('links the contact email', () => {
    render(<Page />)
    expect(within(screen.getByRole('article')).getAllByRole('link', { name: 'hello@myrakal.com' })[0]).toHaveAttribute('href', 'mailto:hello@myrakal.com')
  })
})

describe('messaging and accessibility links', () => {
  it('sends the messaging Privacy Policy link to /privacy', () => {
    render(<Messaging />)
    expect(within(screen.getByRole('article')).getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute('href', '/privacy')
  })

  it('opens accessibility feedback with a subject', () => {
    render(<Accessibility />)
    expect(within(screen.getByRole('article')).getAllByRole('link', { name: 'hello@myrakal.com' })[1]).toHaveAttribute('href', 'mailto:hello@myrakal.com?subject=Accessibility')
  })
})
