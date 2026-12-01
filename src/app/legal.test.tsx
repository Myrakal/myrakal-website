import { render, screen, within } from '@testing-library/react'
import Privacy, { metadata as privacyMeta } from '@/app/privacy/page'
import Terms, { metadata as termsMeta } from '@/app/terms/page'

const pages = [
  { name: 'privacy', Page: Privacy, meta: privacyMeta, title: 'Privacy Policy | Myrakal', h1: 'Your health information stays yours.', kicker: 'PRIVACY POLICY', sections: 11 },
  { name: 'terms', Page: Terms, meta: termsMeta, title: 'Terms of Service | Myrakal', h1: 'The rules of working together.', kicker: 'TERMS OF SERVICE', sections: 12 },
]

describe.each(pages)('$name page', ({ Page, meta, title, h1, kicker, sections }) => {
  it('renders one h1, the kicker and the last updated date', () => {
    render(<Page />)
    const h1s = screen.getAllByRole('heading', { level: 1 })
    expect(h1s).toHaveLength(1)
    expect(h1s[0]).toHaveTextContent(h1)
    expect(screen.getByText(kicker)).toBeInTheDocument()
    expect(screen.getByText('Last updated December 1, 2026')).toBeInTheDocument()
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

  it('shows the contact email as a link', () => {
    render(<Page />)
    const article = screen.getByRole('article')
    expect(within(article).getByRole('link', { name: 'hello@myrakal.com' })).toHaveAttribute('href', 'mailto:hello@myrakal.com')
  })
})
