import { render, screen } from '@testing-library/react'
import { Jargon } from '@/components/site/quote/Jargon'

const pairs = [
  ['D6010 x4, D6057 x4, D6058 x4; D7953 bone replacement graft, per site', 'Four implant posts, the connectors and the crowns, plus a bone graft'],
  ['Missing tooth clause: replacement of teeth extracted prior to effective date not eligible', "Teeth pulled before your plan started aren't covered. We check this first."],
  ['Frequency limitation: 1 per 60 months per arch; alternate benefit D2140 applied', 'They pay once every 5 years, and only at the price of a cheaper option'],
  ['OON reimbursement at 80% of UCR; balance billing may apply', 'They pay 80% of what they think is fair. The office can bill you the rest.'],
  ['PA requires 6 mo documented supervised weight management, psych eval, BMI >= 35 w/ comorbidity', 'Your plan wants proof of a diet program and an evaluation before it says yes'],
  ['CARC CO-45: charge exceeds fee schedule / contracted arrangement', "The office billed over the agreed rate. You don't owe the difference."],
]

describe('Jargon', () => {
  it('renders the heading and subcopy', () => {
    render(<Jargon />)
    expect(screen.getByRole('heading', { level: 2, name: "You don't need to be a healthcare expert." })).toBeInTheDocument()
    expect(screen.getByText('Myra reads the codes, forms and fine print, and tells you what they mean.')).toBeInTheDocument()
  })

  it('pairs six jargon terms with plain English', () => {
    render(<Jargon />)
    const terms = screen.getAllByRole('term')
    const defs = screen.getAllByRole('definition')
    expect(terms).toHaveLength(6)
    expect(defs).toHaveLength(6)
    pairs.forEach(([code, plain], i) => {
      expect(terms[i]).toHaveTextContent(code)
      expect(defs[i]).toHaveTextContent(plain)
    })
  })

  it('hides arrows and has no em dash', () => {
    const { container } = render(<Jargon />)
    container.querySelectorAll('svg').forEach((svg) => expect(svg).toHaveAttribute('aria-hidden', 'true'))
    expect(container.textContent).not.toContain('\u2014')
  })
})
