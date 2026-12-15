import { render, screen, within } from '@testing-library/react'
import Business, { metadata } from '@/app/business/page'
import { MAILTO } from '@/lib/contact'

describe('employer page', () => {
  it('has one h1 about big procedures', () => {
    render(<Business />)
    expect(screen.getAllByRole('heading', { level: 1 }).map((h) => h.textContent)).toEqual(["Your employees' big procedures, handled end to end.And priced right for your plan."])
  })

  it('describes self-funded plans and ICHRA in the metadata', () => {
    expect(metadata.title).toBe('Myrakal for employers | Big procedures, handled')
    expect(String(metadata.description)).toMatch(/self-funded/)
    expect(String(metadata.description)).toMatch(/ICHRA/)
    expect(String(metadata.description).length).toBeLessThanOrEqual(160)
  })

  it('no longer claims to set up or run the health plan', () => {
    const { container } = render(<Business />)
    expect(container.textContent).not.toMatch(/set up and run|COMING SOON|waitlist/i)
    expect(container.textContent).not.toContain('—')
  })

  it('speaks to self-funded plans and ICHRA', () => {
    render(<Business />)
    const who = screen.getByRole('region', { name: /Built for two kinds of employer/ })
    expect(within(who).getByRole('heading', { name: 'Self-funded plans' })).toBeInTheDocument()
    expect(within(who).getByRole('heading', { name: 'ICHRA employers and platforms' })).toBeInTheDocument()
  })

  it('lays out the 60-day pilot in four steps', () => {
    render(<Business />)
    expect(within(screen.getByRole('list', { name: 'How a pilot works' })).getAllByRole('listitem')).toHaveLength(4)
  })

  it('sends every pilot link to the employer email, which asks about the plan type', () => {
    render(<Business />)
    const links = within(screen.getByRole('main')).getAllByRole('link', { name: /Start a 60-day pilot/ })
    expect(links.length).toBeGreaterThan(1)
    for (const link of links) expect(link).toHaveAttribute('href', MAILTO.employers)
    const body = decodeURIComponent(MAILTO.employers.split('body=')[1])
    expect(body).toContain('Plan type (self-funded, ICHRA or other):')
    expect(body).toContain('Current administrator or ICHRA platform:')
  })

  it('answers the common questions as native disclosures', () => {
    render(<Business />)
    const faq = screen.getByRole('region', { name: /What teams ask first/ })
    expect(faq.querySelectorAll('details').length).toBeGreaterThanOrEqual(4)
    expect(within(faq).getByText('Do we have to change our plan?')).toBeInTheDocument()
  })
})
