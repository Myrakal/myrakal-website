import { render, screen, within } from '@testing-library/react'
import Business, { metadata } from '@/app/business/page'
import { MAILTO } from '@/lib/contact'

describe('employer page', () => {
  it('has one h1 about big procedures', () => {
    render(<Business />)
    expect(screen.getAllByRole('heading', { level: 1 }).map((h) => h.textContent)).toEqual(['Big procedures, handled. Your plan pays less.'])
  })

  it('describes self-funded plans and ICHRA in the metadata', () => {
    expect(metadata.title).toBe('Myrakal for employers | Big procedures, handled')
    expect(String(metadata.description)).toMatch(/self-funded/)
    expect(String(metadata.description)).toMatch(/ICHRA/)
    expect(String(metadata.description).length).toBeLessThanOrEqual(160)
  })

  it('shows the new sections in order', () => {
    render(<Business />)
    expect(screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual([
      'Built for two kinds of plan.',
      'Same knee replacement, in network. Nearly 3x apart.',
      'A 60-day pilot.',
      'You see savings. Never health details.',
      expect.stringContaining('What teams ask first.'),
      'Send us your next big procedure.',
    ])
  })

  it('sends every pilot link to the employer email', () => {
    render(<Business />)
    const links = within(screen.getByRole('main')).getAllByRole('link', { name: /Start a 60-day pilot/ })
    expect(links).toHaveLength(2)
    for (const link of links) expect(link).toHaveAttribute('href', MAILTO.employers)
  })

  it('no longer claims to set up or run the plan, and uses no em dashes', () => {
    const { container } = render(<Business />)
    expect(container.textContent).not.toMatch(/set up and run|COMING SOON|waitlist/i)
    expect(container.textContent).not.toContain('—')
  })
})
