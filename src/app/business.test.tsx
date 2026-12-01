import { render, screen, within } from '@testing-library/react'
import Business, { metadata } from '@/app/business/page'
import { MAILTO } from '@/lib/contact'

describe('employer page', () => {
  it('has one h1 with the team headline', () => {
    render(<Business />)
    const h1s = screen.getAllByRole('heading', { level: 1 })
    expect(h1s).toHaveLength(1)
    expect(h1s[0]).toHaveTextContent('Everything Myra does for one person.Now for your whole team.')
  })

  it('says it is coming soon', () => {
    render(<Business />)
    expect(screen.getByText(/MYRAKAL FOR BUSINESS · COMING SOON/)).toBeInTheDocument()
    expect(metadata.title).toBe('Myrakal for employers | Coming soon')
    expect(metadata.description).toBeTruthy()
  })

  it('sends every waitlist link to the employer email', () => {
    render(<Business />)
    const links = within(screen.getByRole('main')).getAllByRole('link', { name: /waitlist/i })
    expect(links.length).toBeGreaterThan(0)
    for (const link of links) expect(link).toHaveAttribute('href', MAILTO.employers)
  })

  it('links to what is coming and shows the dashboard preview', () => {
    render(<Business />)
    expect(screen.getByRole('link', { name: "See what's coming" })).toHaveAttribute('href', '#coming')
    expect(screen.getByText('Halden Logistics · 140 people')).toBeInTheDocument()
    expect(screen.getByText('$68,400')).toBeInTheDocument()
    expect(screen.getByText('Knee MRI moved from hospital to imaging center')).toBeInTheDocument()
  })
})
