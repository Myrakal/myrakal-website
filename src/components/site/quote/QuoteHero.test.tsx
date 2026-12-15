import { fireEvent, render, screen, within } from '@testing-library/react'
import posthog from 'posthog-js'
import { QuoteHero } from '@/components/site/quote/QuoteHero'

jest.mock('posthog-js', () => ({ __esModule: true, default: { capture: jest.fn() } }))

describe('QuoteHero', () => {
  it('renders one h1 with the headline', () => {
    render(<QuoteHero />)
    const headings = screen.getAllByRole('heading', { level: 1 })
    expect(headings).toHaveLength(1)
    expect(headings[0]).toHaveTextContent("Send us the quote. We'll handle the money and the logistics.")
  })

  it('opens the intake dialog from Send your quote', () => {
    render(<QuoteHero />)
    fireEvent.click(screen.getByRole('button', { name: 'Send your quote' }))
    expect(screen.getByRole('dialog', { name: 'Tell us about your procedure' })).toBeInTheDocument()
    expect(posthog.capture).toHaveBeenCalledWith('cta_clicked', { location: 'quote-hero' })
  })

  it('takes a page headline and tracks the page', () => {
    render(<QuoteHero page="home" title="Big procedures, handled." />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Big procedures, handled.')
    fireEvent.click(screen.getByRole('button', { name: 'Send your quote' }))
    expect(posthog.capture).toHaveBeenCalledWith('cta_clicked', { location: 'home-hero' })
  })

  it('lists the six cases we run', () => {
    render(<QuoteHero />)
    const list = screen.getByRole('list', { name: 'Cases we run' })
    const items = within(list).getAllByRole('listitem').map((li) => li.textContent)
    expect(items).toEqual(['Dental implants and full-mouth work', 'Bariatric surgery', 'Knee, hip and spine surgery', 'Cosmetic surgery', 'IVF and fertility', 'Other big procedures'])
  })

  it('describes the quote card to screen readers', () => {
    render(<QuoteHero />)
    const card = screen.getByRole('img', { name: /\$24,000.*\$17,200/ })
    expect(card.firstElementChild).toHaveAttribute('aria-hidden', 'true')
  })

  it('uses no em dashes', () => {
    const { container } = render(<QuoteHero />)
    expect(container.textContent).not.toContain('\u2014')
  })
})
