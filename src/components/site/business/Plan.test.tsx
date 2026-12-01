import { readFileSync } from 'fs'
import { join } from 'path'
import { render, screen, within } from '@testing-library/react'
import Business from '@/app/business/page'

const css = () => readFileSync(join(process.cwd(), 'src/components/site/business/business.module.css'), 'utf8')
const region = (name: RegExp) => screen.getByRole('region', { name })

describe('self-funded plan sections', () => {
  it('explains self-funding without the word TPA', () => {
    render(<Business />)
    const s = region(/Your plan pays the bill/)
    expect(within(s).getByText('SELF-FUNDED, EXPLAINED')).toBeInTheDocument()
    for (const h of ['You already pay the claims', 'The same care costs 5x more in some places', 'So the savings are in the choice']) expect(within(s).getByRole('heading', { level: 3, name: h })).toBeInTheDocument()
    expect(within(s).getByText(/A plan administrator processes them/)).toBeInTheDocument()
    expect(document.body.textContent).not.toMatch(/\bTPA\b/)
  })

  it('walks through the claim flow in five ordered steps', () => {
    render(<Business />)
    const s = region(/Myra sits in front of every claim/)
    expect(s).toHaveAttribute('id', 'flow')
    expect(within(s).getByText('HOW IT FITS YOUR PLAN')).toBeInTheDocument()
    const steps = within(within(s).getByRole('list', { name: 'How a claim works' })).getAllByRole('listitem')
    expect(steps.map(li => li.querySelector('h3')?.textContent)).toEqual(['Employee asks Myra', 'Myra compares options', 'They book the best value', 'We handle the claim', 'You see the savings'])
    expect(within(s).getByText('YOU KEEP →')).toBeInTheDocument()
    for (const k of ['your broker', 'your benefits', 'your stop-loss', 'in-network doctors']) expect(within(s).getByText(k)).toBeInTheDocument()
  })

  it('stacks the flow on phones and lays it out in a row from sm', () => {
    render(<Business />)
    const list = screen.getByRole('list', { name: 'How a claim works' })
    expect(list).toHaveClass('grid-cols-1', 'md:grid-cols-5')
    expect(list.className).not.toMatch(/min-w-\[/)
  })

  it('animates the progress line a few times, then rests', () => {
    const rule = css().match(/\.progress \{[^}]*\}/)?.[0] ?? ''
    expect(rule).toMatch(/animation: [^;]* 3 both/)
    expect(rule).not.toContain('infinite')
  })

  it('tells the employer what they get', () => {
    render(<Business />)
    const s = region(/Less to manage, not more/)
    expect(within(s).getByText('FOR YOU')).toBeInTheDocument()
    for (const stat of ['2 weeks', '1 partner', 'Your call', 'Private']) expect(within(s).getByText(stat)).toBeInTheDocument()
    expect(within(s).getByText(/plan setup, claims, navigation and reports/)).toBeInTheDocument()
  })

  it('shows the optional savings share with the claim math', () => {
    render(<Business />)
    const s = region(/Share the savings with your team/)
    expect(within(s).getByText('OPTIONAL')).toBeInTheDocument()
    for (const v of ['$2,400', '$450', '$1,950', '$0']) expect(within(s).getByText(v)).toBeInTheDocument()
  })

  it('orders the page hero, explained, flow, for you, share, closing', () => {
    render(<Business />)
    const names = screen.getAllByRole('heading', { level: 2 }).map(h => h.textContent)
    const at = (re: RegExp) => names.findIndex(n => re.test(n ?? ''))
    const order = [/Your plan pays/, /every claim/, /Less to manage/, /Share the savings/, /first teams/].map(at)
    expect(order.every(i => i >= 0)).toBe(true)
    expect([...order].sort((a, b) => a - b)).toEqual(order)
  })

  it('ships no styles from the removed dashboard and no endless animations', () => {
    expect(css()).not.toMatch(/\.bar\b|\.feed\b|@keyframes (growh|f\d)/)
    expect(css()).not.toMatch(/infinite/)
  })
})
