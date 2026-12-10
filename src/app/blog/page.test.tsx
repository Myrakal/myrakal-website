import { render, screen } from '@testing-library/react'

import Blog, { metadata } from './page'
import { mailto } from '@/lib/contact'
import { POSTS } from '@/lib/blog'

describe('blog index', () => {
  it('lists the founder post first', () => {
    expect(POSTS.map((p) => p.slug)).toEqual(['why-i-started-myrakal', 'what-ai-cant-tell-you-about-healthcare-costs'])
    expect(POSTS[0]).toMatchObject({ category: "Founder's note", date: '2026-12-01', readTime: '3 min' })
  })

  it('renders the header', () => {
    render(<Blog />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('What care really costs.Written from real cases.')
    expect(screen.getByText(/Medical posts are reviewed by a licensed physician\./)).toBeInTheDocument()
  })

  it('features the founder post', () => {
    render(<Blog />)
    const card = screen.getByRole('link', { name: /Why I started Myrakal/ })
    expect(card).toHaveAttribute('href', '/blog/why-i-started-myrakal')
    expect(card).toHaveTextContent('Myrakal exists to pop it.')
  })

  it('links the other posts', () => {
    render(<Blog />)
    expect(screen.getByRole('link', { name: /What AI can't tell you about healthcare costs/ })).toHaveAttribute('href', '/blog/what-ai-cant-tell-you-about-healthcare-costs')
  })

  it('offers email subscription', () => {
    render(<Blog />)
    const link = screen.getByRole('link', { name: 'Get new posts by email' })
    expect(link).toHaveAttribute('href', mailto('Subscribe to the Myrakal blog'))
    expect(link.getAttribute('href')).toBe('mailto:hello@myrakal.com?subject=Subscribe%20to%20the%20Myrakal%20blog')
  })

  it('has metadata', () => {
    expect(metadata.title).toBe('Myrakal Blog | Healthcare prices, bills and insurance in Chicago')
    expect(metadata.alternates?.canonical).toBe('/blog')
  })
})
