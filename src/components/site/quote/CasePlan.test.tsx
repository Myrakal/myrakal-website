import { fireEvent, render, screen, within } from '@testing-library/react'
import posthog from 'posthog-js'
import { CasePlan, LittleKnown, QuoteClosing } from '@/components/site/quote/CasePlan'

jest.mock('posthog-js', () => ({ __esModule: true, default: { capture: jest.fn() } }))

describe('LittleKnown', () => {
  it('lists eight tiles split evenly between Money and Logistics', () => {
    render(<LittleKnown />)
    expect(screen.getByRole('heading', { name: 'Things most people never hear about.' })).toBeInTheDocument()
    const items = within(screen.getByRole('list')).getAllByRole('listitem')
    expect(items).toHaveLength(8)
    expect(screen.getAllByText('Money')).toHaveLength(4)
    expect(screen.getAllByText('Logistics')).toHaveLength(4)
    expect(items[0]).toHaveTextContent('Nonprofit hospitals must offer financial help.')
    expect(items[7]).toHaveTextContent('Leave paperwork sent to HR.')
  })
})

describe('CasePlan', () => {
  it('shows the offer and five plan rows with their chips', () => {
    render(<CasePlan />)
    expect(screen.getByRole('heading', { name: 'Your Case Plan, in 24 hours.' })).toBeInTheDocument()
    expect(screen.getByText('Free. One fee only if you book.')).toBeInTheDocument()
    expect(screen.getByText('Paid only by you. Never by doctors, hospitals or lenders.')).toBeInTheDocument()
    const rows = within(screen.getByRole('list')).getAllByRole('listitem')
    expect(rows).toHaveLength(5)
    const expected = [
      ['Second look at your plan', 'Reviewed'],
      ['What insurance will pay', '$3,000 covered'],
      ['All-in prices, vetted providers', '3 options'],
      ['Payment plans', '0% for 12 mo'],
      ['Recovery and follow-up', 'Booked'],
    ]
    rows.forEach((row, i) => {
      expect(row).toHaveTextContent(expected[i][0])
      expect(row).toHaveTextContent(expected[i][1])
    })
  })
})

describe('QuoteClosing', () => {
  it('opens the intake dialog from Send your quote', () => {
    render(<QuoteClosing />)
    expect(screen.getByRole('heading', { name: "Holding a quote you're not sure about?" })).toBeInTheDocument()
    expect(screen.getByText(/Examples shown are illustrative\.$/)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Send your quote' }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(posthog.capture).toHaveBeenCalledWith('cta_clicked', { location: 'quote-closing' })
  })
})

it('uses no em dashes', () => {
  const { container } = render(<><LittleKnown /><CasePlan /><QuoteClosing /></>)
  expect(container.textContent).not.toContain('\u2014')
})
