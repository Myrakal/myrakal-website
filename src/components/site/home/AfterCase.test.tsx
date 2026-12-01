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
})
