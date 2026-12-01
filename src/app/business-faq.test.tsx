import { render, screen, within } from '@testing-library/react'
import Business from '@/app/business/page'
import { MAILTO } from '@/lib/contact'

const QUESTIONS = [
  'Do we have to switch plans?',
  'We are fully insured today. Does this work for us?',
  'We are already self-funded. When can we start?',
  'What do we see?',
  'What does it cost?',
  'Where do you start?',
]

describe('employer FAQ', () => {
  it('lists the six HR and finance questions as native disclosures', () => {
    const { container } = render(<Business />)
    const faq = screen.getByRole('region', { name: 'QUESTIONS FROM HR AND FINANCE' })
    const items = faq.querySelectorAll('details')
    expect(items).toHaveLength(6)
    QUESTIONS.forEach((q, i) => expect(items[i].querySelector('summary')).toHaveTextContent(q))
    expect(within(faq).getByText(/Never an individual's health details/)).toBeInTheDocument()
    expect(container.innerHTML).not.toMatch(/—/)
  })

  it('rotates the plus sign when a question is open', () => {
    render(<Business />)
    const plus = screen.getByRole('region', { name: 'QUESTIONS FROM HR AND FINANCE' }).querySelector('summary [aria-hidden="true"]')
    expect(plus).toHaveTextContent('+')
    expect(plus).toHaveClass('group-open:rotate-45')
  })

  it('sits right before the closing waitlist', () => {
    render(<Business />)
    const faq = screen.getByRole('region', { name: 'QUESTIONS FROM HR AND FINANCE' })
    const closing = screen.getByRole('region', { name: 'Self-funded in Chicago? Be one of our first teams.' })
    expect(faq.nextElementSibling).toBe(closing)
  })

  it('publishes the questions as FAQPage structured data', () => {
    const { container } = render(<Business />)
    const data = [...container.querySelectorAll('script[type="application/ld+json"]')].map(s => JSON.parse(s.textContent ?? '')).flat()
    const page = data.find(d => d['@type'] === 'FAQPage')
    expect(page.mainEntity.map((q: { name: string }) => q.name)).toEqual(QUESTIONS)
    expect(page.mainEntity[0].acceptedAnswer['@type']).toBe('Answer')
  })
})

describe('employer closing', () => {
  it('invites self-funded Chicago teams to the waitlist', () => {
    render(<Business />)
    const closing = screen.getByRole('region', { name: 'Self-funded in Chicago? Be one of our first teams.' })
    expect(within(closing).getByText('LIMITED SPOTS FOR LAUNCH PARTNERS')).toBeInTheDocument()
    expect(within(closing).getByText('Tell us about your plan and we will show you where the savings are.')).toBeInTheDocument()
    expect(within(closing).getByRole('link', { name: 'Join the waitlist →' })).toHaveAttribute('href', MAILTO.employers)
  })
})
