import { fireEvent, render, screen, within } from '@testing-library/react'
import Quote, { metadata } from '@/app/quote/page'

jest.mock('posthog-js', () => ({ __esModule: true, default: { capture: jest.fn() } }))

describe('/quote landing page', () => {
  it('has one h1, a canonical url and stays out of search', () => {
    render(<Quote />)
    expect(screen.getAllByRole('heading', { level: 1 }).map((h) => h.textContent)).toEqual(['Got a quote for a big procedure? Let us take it from here.'])
    expect(metadata.alternates?.canonical).toBe('/quote')
    expect(metadata.robots).toEqual({ index: false })
  })

  it('shows the three steps, the keep-your-provider option and the fee line', () => {
    render(<Quote />)
    expect(within(within(screen.getByRole('region', { name: 'How it works' })).getAllByRole('list')[0]).getAllByRole('listitem')).toHaveLength(3)
    expect(screen.getByRole('heading', { name: 'Already have a doctor or dentist?' })).toBeInTheDocument()
    expect(screen.getByText(/Comparing is free\./)).toBeInTheDocument()
  })

  it('opens the intake form with no procedure chosen yet', () => {
    render(<Quote />)
    fireEvent.click(screen.getAllByRole('button', { name: 'Send us your quote →' })[0])
    expect(within(screen.getByRole('dialog')).getByLabelText('What procedure?')).toHaveValue('')
  })

  it('uses no em dashes', () => {
    const { container } = render(<Quote />)
    expect(container.textContent).not.toContain('—')
  })
})

describe('/quote shows what the automation does', () => {
  it('shows a case feed covering money and logistics, ending on a step that needs the patient', () => {
    render(<Quote />)
    const feed = screen.getByRole('figure', { name: /Myra on a case/ })
    expect(within(feed).getByText(/payment plans compared/)).toBeInTheDocument()
    expect(within(feed).getAllByRole('listitem').length).toBeGreaterThanOrEqual(4)
    expect(within(feed).getByText(/Needs you/)).toBeInTheDocument()
  })

  it('leads the not-a-concierge points with money and logistics', () => {
    render(<Quote />)
    const why = screen.getByRole('region', { name: /not another concierge/i })
    expect(within(why).getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(['The money, sorted.', 'The logistics, handled.', 'Real prices, not estimates.'])
  })

  it('compares doing it yourself, a patient advocate and Myrakal', () => {
    render(<Quote />)
    const table = screen.getByRole('table', { name: /How Myrakal compares/ })
    expect(within(table).getAllByRole('columnheader').map((th) => th.textContent)).toEqual(['On your own', 'Patient advocate', 'Myrakal'])
    expect(within(table).getByRole('row', { name: /Time to your options/ })).toHaveTextContent('24 hours')
  })

  it('says a person checks every plan', () => {
    render(<Quote />)
    expect(screen.getByText(/A real person checks every plan before it reaches you\./)).toBeInTheDocument()
  })
})
