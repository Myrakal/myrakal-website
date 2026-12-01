import { render, screen, within } from '@testing-library/react'
import { HomeApproach } from '@/components/site/home/Approach'

describe('HomeApproach', () => {
  it('states the approach as a heading', () => {
    render(<HomeApproach />)
    const h2 = screen.getByRole('heading', { level: 2 })
    expect(h2).toHaveTextContent('So we find the best care at the best price.')
    expect(h2).toHaveTextContent('Not one or the other.')
  })

  it('plots 18 providers and highlights the 3 picks in the best care, best price zone', () => {
    render(<HomeApproach />)
    const dots = screen.getAllByTestId('provider-dot')
    expect(dots).toHaveLength(18)
    expect(dots.filter(d => d.dataset.pick === 'true')).toHaveLength(3)
    expect(screen.getByText('BEST CARE · BEST PRICE')).toBeInTheDocument()
  })

  it('lists the five checks every option passes', () => {
    render(<HomeApproach />)
    const items = within(screen.getByRole('list', { name: 'Checks every option passes' })).getAllByRole('listitem')
    expect(items.map(i => i.querySelector('h3')?.textContent)).toEqual([
      'Licensed and board-certified',
      'Accredited facilities',
      'Real patient reviews',
      'Reviewed by a physician',
      'Close and soon',
    ])
  })
})
