import { render, screen } from '@testing-library/react'
import { EmployerStrip, Founder } from '@/components/site/home/Founder'

describe('Founder', () => {
  it('names the founder and links to the story', () => {
    render(<Founder />)
    expect(screen.getByRole('heading', { level: 2, name: 'Healthcare, as it should be.' })).toBeInTheDocument()
    expect(screen.getByText('Eshaan Sood')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Why I started Myrakal' })).toHaveAttribute('href', '/blog/why-i-started-myrakal')
  })

  it('has no em dash', () => {
    const { container } = render(<Founder />)
    expect(container.textContent).not.toContain('—')
  })
})

describe('EmployerStrip', () => {
  it('points plan sponsors to the employer page', () => {
    render(<EmployerStrip />)
    expect(screen.getByRole('link', { name: 'See Myrakal for employers' })).toHaveAttribute('href', '/business')
  })
})
