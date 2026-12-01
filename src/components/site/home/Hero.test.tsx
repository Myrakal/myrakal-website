import { render, screen, within } from '@testing-library/react'
import { HomeHero } from '@/components/site/home/Hero'
import { MAILTO } from '@/lib/contact'

describe('HomeHero', () => {
  it('renders the only h1 with the headline', () => {
    render(<HomeHero />)
    const headings = screen.getAllByRole('heading', { level: 1 })
    expect(headings).toHaveLength(1)
    expect(headings[0]).toHaveTextContent('Healthcare, as it should be.')
  })

  it('links Ask Myra to email and See how it works to the how section', () => {
    render(<HomeHero />)
    expect(screen.getByRole('link', { name: 'Ask Myra →' })).toHaveAttribute('href', MAILTO.ask)
    expect(screen.getByRole('link', { name: 'See how it works' })).toHaveAttribute('href', '/#how')
  })

  it('mentions the range of care and links to everything we handle', () => {
    render(<HomeHero />)
    expect(screen.getByText(/MRIs, dental, therapy, Botox and more\./)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'See everything we handle ↓' })).toHaveAttribute('href', '/#everything')
  })

  it('exposes the phone mockup as one labelled image with hidden bubbles', () => {
    render(<HomeHero />)
    const phone = screen.getByRole('img', { name: /text conversation with Myra/i })
    expect(phone).toHaveAccessibleName(expect.stringMatching(/\$2,400.*\$450.*books Marlowe/i))
    const thread = within(phone).getByTestId('thread')
    expect(thread).toHaveAttribute('aria-hidden', 'true')
    expect(within(thread).getByText(/The hospital quoted \$2,400/)).toBeInTheDocument()
    expect(within(thread).getByText(/Booked ✓ You save \$1,950/)).toBeInTheDocument()
    expect(within(thread).getByText('Marlowe Imaging')).toBeInTheDocument()
    expect(within(thread).getByText('$520')).toBeInTheDocument()
  })
})
