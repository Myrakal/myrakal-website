import { render, screen } from '@testing-library/react'
import { SavingsCharts } from './SavingsCharts'

describe('SavingsCharts', () => {
  it('shows the heading, four chart captions and no em dash', () => {
    const { container } = render(<SavingsCharts />)
    expect(screen.getByRole('heading', { level: 2, name: 'Where the savings hide.' })).toBeInTheDocument()
    const captions = [
      'Split across plan years, covered twice.',
      'Cash sometimes beats your plan. We price both.',
      'Not every 0% is 0%. We flag the traps.',
      'Every stage booked before the last one ends.',
    ]
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual(captions)
    for (const l of ['2026 plan year', '2027 plan year', 'All in one year', 'Extractions', 'Final teeth']) expect(screen.getByText(l)).toBeInTheDocument()
    expect(screen.getByRole('img', { name: /back interest is charged/ })).toBeInTheDocument()
    expect(container.textContent).not.toContain('\u2014')
  })
})
