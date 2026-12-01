import { render, screen } from '@testing-library/react'
import { HomeAfterCase } from '@/components/site/home/AfterCase'

describe('HomeAfterCase', () => {
  beforeEach(() => render(<HomeAfterCase />))

  it('shows the heading', () => {
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Then Myra keeps working for you.Every week, not once a year.')
  })

  it('shows the six things Myra keeps doing', () => {
    expect(screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)).toEqual([
      'Cheaper prescriptions, moved for you.',
      'Specialists, followed up.',
      'Discounts you did not know you had.',
      'Every bill, checked line by line.',
      'Seen sooner.',
      'Denials, fought for you.',
    ])
  })

  it('hides the decorative visuals from assistive tech', () => {
    const hidden = document.querySelectorAll('li > [aria-hidden="true"]')
    expect(hidden).toHaveLength(6)
    expect(screen.getByText('YES').closest('[aria-hidden="true"]')).not.toBeNull()
  })

  it('keeps badges on one line and small labels readable', () => {
    for (const b of ['Moved', '−$380', '12 weeks sooner']) expect(screen.getByText(b)).toHaveClass('whitespace-nowrap')
    for (const d of ['Day 0', 'Day 1', 'Day 2']) expect(screen.getByText(d)).toHaveClass('text-stone')
  })
})
