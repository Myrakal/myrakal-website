import { readFileSync } from 'fs'
import { join } from 'path'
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

  it('gives month labels readable contrast', () => {
    render(<Business />)
    for (const month of ['jun', 'nov']) {
      const label = screen.getAllByText(month)[0]
      expect(label).toHaveClass('text-stone')
      expect(label).not.toHaveClass('text-sand')
    }
  })

  it('grows bars with a transform a few times, then rests', () => {
    const css = readFileSync(join(process.cwd(), 'src/components/site/business/business.module.css'), 'utf8')
    const growh = css.match(/@keyframes growh[^\n]*/)?.[0] ?? ''
    expect(growh).toContain('scaleY(0)')
    expect(growh).not.toMatch(/height/)
    const bar = css.match(/\.bar \{[^}]*\}/)?.[0] ?? ''
    expect(bar).toContain('transform-origin: bottom')
    expect(bar).toMatch(/growh 9s ease-out 3 both/)
    expect(bar).not.toContain('infinite')
  })
})

describe('employer page sections', () => {
  it('scrolls the capabilities ribbon', () => {
    render(<Business />)
    for (const item of ['Imaging', 'Second opinions', 'Care abroad']) expect(screen.getAllByText(item).length).toBeGreaterThan(0)
  })

  it('explains what the team and the employer get', () => {
    const { container } = render(<Business />)
    const team = container.querySelector('#coming') as HTMLElement
    expect(within(team).getByText('FOR YOUR TEAM')).toBeInTheDocument()
    for (const h of ['Just ask Myra', 'Best care, best price', 'Bills and appeals, done']) expect(within(team).getByRole('heading', { level: 3, name: h })).toBeInTheDocument()
    expect(screen.getByText('FOR YOU')).toBeInTheDocument()
    for (const stat of ['2 weeks', '0 changes', 'Your call', 'Private']) expect(screen.getByText(stat)).toBeInTheDocument()
  })

  it('closes with the launch partner waitlist', () => {
    render(<Business />)
    const closing = screen.getByRole('region', { name: 'Be one of the first teams on Myrakal.' })
    expect(within(closing).getByText('LIMITED SPOTS FOR LAUNCH PARTNERS')).toBeInTheDocument()
    expect(within(closing).getByRole('link', { name: 'Join the waitlist →' })).toHaveAttribute('href', MAILTO.employers)
  })

  it('loops the ribbon seamlessly with readable text', () => {
    render(<Business />)
    const items = screen.getAllByText('Imaging')
    expect(items).toHaveLength(2)
    for (const item of items) {
      expect(item).toHaveClass('text-stone')
      expect(item).not.toHaveClass('text-sand')
      expect(item.parentElement).toHaveClass('pr-10')
    }
    expect(items[0].parentElement?.parentElement).not.toHaveClass('gap-10')
  })

  it('pauses the ribbon on hover and focus', () => {
    const css = readFileSync(join(process.cwd(), 'src/components/site/business/business.module.css'), 'utf8')
    expect(css).toMatch(/\.marq:hover,\s*\.marq:focus-within\s*\{\s*animation-play-state: paused/)
  })

  it('stacks team cards on phones and splits them in three from md', () => {
    const { container } = render(<Business />)
    const grid = within(container.querySelector('#coming') as HTMLElement).getByRole('heading', { level: 3, name: 'Just ask Myra' }).parentElement?.parentElement
    expect(grid).toHaveClass('grid-cols-1', 'md:grid-cols-3', 'divide-y', 'md:divide-y-0', 'md:divide-x', 'border')
  })

  it('never forces a grid wider than a small phone', () => {
    const src = readFileSync(join(process.cwd(), 'src/components/site/business/Sections.tsx'), 'utf8')
    expect(src).not.toMatch(/minmax\(280px/)
  })
})
