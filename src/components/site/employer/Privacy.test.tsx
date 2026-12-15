import { render, screen, within } from '@testing-library/react'
import { MAILTO } from '@/lib/contact'
import { EmployerClosing, Privacy } from './Privacy'

describe('Privacy', () => {
  it('shows what employers see and never see', () => {
    const { container } = render(<Privacy />)
    expect(screen.getByRole('heading', { level: 2, name: 'You see savings. Never health details.' })).toBeInTheDocument()
    const see = within(screen.getByRole('list', { name: 'In your report' })).getAllByRole('listitem')
    const never = within(screen.getByRole('list', { name: 'Never shared with you' })).getAllByRole('listitem')
    expect(see).toHaveLength(4)
    expect(never).toHaveLength(4)
    expect(see[0]).toHaveTextContent('Plan and employee savings')
    expect(never[3]).toHaveTextContent('Medical records')
    expect(screen.getByText('Names').tagName).toBe('S')
    expect(container.textContent).not.toContain('—')
  })
})

describe('EmployerClosing', () => {
  it('links the pilot call to action to the employer email', () => {
    const { container } = render(<EmployerClosing />)
    expect(container.querySelector('section')).toHaveAttribute('id', 'pilot')
    expect(screen.getByRole('heading', { level: 2, name: 'Send us your next big procedure.' })).toBeInTheDocument()
    expect(screen.getByText('Chicago and Illinois employers, plus ICHRA platforms with members here.')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Start a 60-day pilot' })).toHaveAttribute('href', MAILTO.employers)
    expect(screen.getByText('We never take money from doctors, hospitals or lenders. Report, company and prices shown are illustrative.')).toBeInTheDocument()
    expect(container.textContent).not.toContain('—')
  })
})
