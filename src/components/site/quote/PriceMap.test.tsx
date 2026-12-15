import { render, screen } from '@testing-library/react'
import { PriceMap } from './PriceMap'

describe('PriceMap', () => {
  it('shows the heading, labelled map and eight priced pins', () => {
    const { container } = render(<PriceMap />)
    expect(screen.getByRole('heading', { level: 2, name: 'Same knee MRI. $380 to $2,900 across Chicagoland.' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /Map of Chicagoland with knee MRI prices/ })).toBeInTheDocument()
    const pins = container.querySelectorAll('svg g g')
    expect(pins).toHaveLength(8)
    const prices = ['$2,900', '$2,400', '$1,900', '$1,650', '$1,100', '$450', '$380', '$520']
    prices.forEach((p, i) => expect(pins[i].textContent).toContain(p))
    expect(container.querySelector('circle[cx="630"][cy="206"]')).not.toBeNull()
    expect(screen.getByText('Myra checks quality, not just price.')).toBeInTheDocument()
  })
})
