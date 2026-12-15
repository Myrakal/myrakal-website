import { fireEvent, render, screen } from '@testing-library/react'
import Quote, { metadata } from '@/app/quote/page'

jest.mock('posthog-js', () => ({ __esModule: true, default: { capture: jest.fn() } }))

describe('/quote', () => {
  it('has one h1, a canonical url and stays out of search', () => {
    render(<Quote />)
    expect(screen.getAllByRole('heading', { level: 1 }).map((h) => h.textContent)).toEqual(["Send us the quote. We'll handle the money and the logistics."])
    expect(metadata.alternates?.canonical).toBe('/quote')
    expect(metadata.robots).toEqual({ index: false })
  })

  it('shows the new sections in order', () => {
    render(<Quote />)
    expect(screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual([
      'Cases we run',
      'Myra works your whole case at once.',
      "You don't need to be a healthcare expert.",
      'Same knee MRI. $380 to $2,900 across Chicagoland.',
      'Where the savings hide.',
      'Things most people never hear about.',
      'Your Case Plan, in 24 hours.',
      "Holding a quote you're not sure about?",
    ])
  })

  it('opens the intake form from both quote buttons and uses no em dashes', () => {
    const { container } = render(<Quote />)
    const buttons = screen.getAllByRole('button', { name: /Send your quote/ })
    expect(buttons).toHaveLength(2)
    fireEvent.click(buttons[1])
    expect(screen.getByRole('dialog', { name: 'Tell us about your procedure' })).toBeInTheDocument()
    expect(container.textContent).not.toContain('—')
  })
})
