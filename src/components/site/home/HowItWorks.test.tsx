import { render, screen, within } from '@testing-library/react'
import { HomeHowItWorks } from '@/components/site/home/HowItWorks'

describe('HomeHowItWorks', () => {
  beforeEach(() => render(<HomeHowItWorks />))

  it('shows the heading', () => {
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Your part takes a minute.Everything else is on us.')
  })

  it('lists the three steps in order', () => {
    const steps = within(screen.getByRole('list', { name: 'Your part' })).getAllByRole('listitem')
    expect(steps.map((s) => s.textContent)).toEqual(['01You ask.', '02You say yes.', '03You show up.'])
  })

  it('shows the nine tasks Myra does with their stages', () => {
    const tasks = within(screen.getByRole('list', { name: "Myra's work on your knee MRI" })).getAllByRole('listitem')
    expect(tasks).toHaveLength(9)
    expect(tasks[0]).toHaveTextContent('Pulled your insurance benefitsIntake')
    expect(tasks[8]).toHaveTextContent('Set up follow-up visits and refillsAftercare')
  })

  it('ends with the booked scan and the all-in price', () => {
    expect(screen.getByText('Booked · knee MRI · Thursday 9:00')).toBeInTheDocument()
    expect(screen.getByText('$450 all-in')).toBeInTheDocument()
  })
})
