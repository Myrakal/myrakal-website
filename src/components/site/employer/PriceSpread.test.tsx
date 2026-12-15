import { render, screen } from '@testing-library/react'
import { PriceSpread } from './PriceSpread'

describe('PriceSpread', () => {
  it('shows four hospitals with prices', () => {
    const { container } = render(<PriceSpread />)
    expect(screen.getByRole('heading', { level: 2, name: 'Same knee replacement, in network. Nearly 3x apart.' })).toBeInTheDocument()
    const items = screen.getAllByRole('listitem')
    expect(items).toHaveLength(4)
    for (const price of ['$61,000', '$48,000', '$27,500', '$22,000']) expect(screen.getByText(price)).toBeInTheDocument()
    expect(screen.getByText('Surgery center D')).toBeInTheDocument()
    expect(screen.getByText(/Myra points to the fair one/)).toBeInTheDocument()
    expect(container.textContent).not.toContain('—')
  })
})
