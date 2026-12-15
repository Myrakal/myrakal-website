import { render, screen, within } from '@testing-library/react'
import { PilotTimeline } from './PilotTimeline'

describe('PilotTimeline', () => {
  it('lists four ordered pilot steps', () => {
    const { container } = render(<PilotTimeline />)
    expect(screen.getByRole('heading', { level: 2, name: 'A 60-day pilot.' })).toBeInTheDocument()
    expect(container.querySelector('section')).toHaveAttribute('id', 'pilot-steps')
    const list = screen.getByRole('list')
    expect(list.tagName).toBe('OL')
    const steps = within(list).getAllByRole('listitem')
    expect(steps).toHaveLength(4)
    expect(steps[0]).toHaveTextContent('Week 0')
    expect(steps[0]).toHaveTextContent('Pick the scope')
    expect(steps[3]).toHaveTextContent('See what it saved')
    expect(container.textContent).not.toContain('—')
  })
})
