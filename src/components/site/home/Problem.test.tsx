import { render, screen } from '@testing-library/react'
import { HomeProblem } from '@/components/site/home/Problem'

describe('HomeProblem', () => {
  it('states the problem as a heading', () => {
    render(<HomeProblem />)
    const h2 = screen.getByRole('heading', { level: 2 })
    expect(h2).toHaveTextContent('The same care, wildly different prices.')
    expect(h2).toHaveTextContent('And the price says nothing about quality.')
  })

  it('plots all 14 Chicago knee MRI prices with the extremes highlighted', () => {
    render(<HomeProblem />)
    const dots = screen.getAllByTestId('price-dot')
    expect(dots).toHaveLength(14)
    expect(dots.filter(d => d.dataset.extreme === 'true')).toHaveLength(2)
    expect(screen.getByText('● Knee MRI · every Chicago price we found')).toBeInTheDocument()
  })

  it('lists the lowest, median and highest prices', () => {
    render(<HomeProblem />)
    const stats = screen.getByRole('list', { name: 'Knee MRI price range' })
    expect(stats).toHaveTextContent('Lowest$380')
    expect(stats).toHaveTextContent('Median$1,650')
    expect(stats).toHaveTextContent('Highest$2,900')
  })
})
