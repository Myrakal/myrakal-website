import { readFileSync } from 'fs'
import { join } from 'path'
import { render, screen, within } from '@testing-library/react'
import Business, { metadata } from '@/app/business/page'
import { MAILTO } from '@/lib/contact'

describe('employer page', () => {
  it('has one h1 with the self-funded headline', () => {
    render(<Business />)
    const h1s = screen.getAllByRole('heading', { level: 1 })
    expect(h1s).toHaveLength(1)
    expect(h1s[0]).toHaveTextContent('Your self-funded health plan, set up and run for you.With Myra built in.')
  })

  it('says it is for self-funded employers and coming soon', () => {
    render(<Business />)
    expect(screen.getByText(/FOR SELF-FUNDED EMPLOYERS · COMING SOON/)).toBeInTheDocument()
    expect(metadata.title).toBe('Myrakal for self-funded employers | Coming soon')
    expect(String(metadata.description)).toMatch(/self-funded/)
    expect(String(metadata.description).length).toBeLessThanOrEqual(160)
  })

  it('sends every waitlist link to the employer email', () => {
    render(<Business />)
    const links = within(screen.getByRole('main')).getAllByRole('link', { name: /waitlist/i })
    expect(links.length).toBeGreaterThan(0)
    for (const link of links) expect(link).toHaveAttribute('href', MAILTO.employers)
  })

  it('asks about the plan in the waitlist email', () => {
    const body = decodeURIComponent(MAILTO.employers.split('body=')[1])
    expect(body).toContain('Self-funded, level-funded or fully insured:')
    expect(body).toContain('Current plan administrator, if self-funded:')
  })

  it('links down to how it fits the plan and shows one claim two ways', () => {
    render(<Business />)
    expect(screen.getByRole('link', { name: 'How it fits your plan' })).toHaveAttribute('href', '#flow')
    const card = screen.getByRole('figure', { name: 'One claim, two ways' })
    expect(within(card).getByText('EXAMPLE')).toBeInTheDocument()
    expect(within(card).getByText('$2,400')).toBeInTheDocument()
    expect(within(card).getByText('Marlowe Imaging')).toBeInTheDocument()
    expect(within(card).getByText('$450')).toBeInTheDocument()
    expect(within(card).getByText('−$1,950')).toBeInTheDocument()
    expect(screen.queryByText(/Halden Logistics/)).not.toBeInTheDocument()
  })

  it('animates the claim a few times, then rests', () => {
    const css = readFileSync(join(process.cwd(), 'src/components/site/business/Hero.module.css'), 'utf8')
    expect(css).toMatch(/@keyframes strike/)
    expect(css).not.toContain('infinite')
    for (const cls of ['.strike', '.pop', '.pop2']) expect(css).toMatch(new RegExp(`\\${cls} \\{[^}]*8s[^}]* 3 both`))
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
