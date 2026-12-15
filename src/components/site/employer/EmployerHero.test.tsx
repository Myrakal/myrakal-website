import { render, screen, within } from '@testing-library/react'
import { EmployerHero } from '@/components/site/employer/EmployerHero'
import { MAILTO } from '@/lib/contact'

describe('EmployerHero', () => {
  it('renders a single h1 with the headline', () => {
    render(<EmployerHero />)
    const h1s = screen.getAllByRole('heading', { level: 1 })
    expect(h1s).toHaveLength(1)
    expect(h1s[0]).toHaveTextContent('Big procedures, handled. Your plan pays less.')
  })

  it('points the pilot call to action at the employer email', () => {
    render(<EmployerHero />)
    expect(screen.getByRole('link', { name: 'Start a 60-day pilot' })).toHaveAttribute('href', MAILTO.employers)
  })

  it('shows the four savings categories in the example report', () => {
    render(<EmployerHero />)
    const report = screen.getByLabelText('Example pilot report')
    const bars = within(report).getAllByTestId('category-bar')
    expect(bars).toHaveLength(4)
    for (const name of ['Orthopedic', 'Dental', 'Bariatric', 'Imaging']) expect(report).toHaveTextContent(name)
    expect(within(report).getByText('No individual health details')).toBeInTheDocument()
  })
})
