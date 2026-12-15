import { render, screen, within } from '@testing-library/react'
import { MyraTasks } from '@/components/site/quote/MyraTasks'

const tasks = [
  ['Read your treatment plan', 'Photo you sent', '11 line items'],
  ['Check your dental benefits', 'Insurer portal', '$1,500 left this year'],
  ['Get X-rays and records', 'Call to the office', 'Records received'],
  ['Compare all-in prices', '14 Chicago offices', '3 vetted options'],
  ['Compare payment plans', '3 lenders', '0%, no back interest'],
  ['Hold consult times', '2 offices', 'Tue 9:30 or Thu 2:00'],
]

describe('MyraTasks', () => {
  it('renders the heading, subcopy and section id', () => {
    const { container } = render(<MyraTasks />)
    expect(screen.getByRole('heading', { level: 2, name: 'Myra works your whole case at once.' })).toBeInTheDocument()
    expect(screen.getByText('Portals, phone calls and price data in parallel. A person checks it before it reaches you.')).toBeInTheDocument()
    expect(container.querySelector('section#how')).not.toBeNull()
  })

  it('lists six tasks with source and result', () => {
    render(<MyraTasks />)
    const items = within(screen.getByRole('list')).getAllByRole('listitem')
    expect(items).toHaveLength(6)
    tasks.forEach(([task, src, done], i) => {
      expect(items[i]).toHaveTextContent(task)
      expect(items[i]).toHaveTextContent(src)
      expect(items[i]).toHaveTextContent(done)
    })
  })

  it('shows the panel header and footer with hidden icons', () => {
    const { container } = render(<MyraTasks />)
    expect(screen.getByText('Myra on your case')).toBeInTheDocument()
    expect(screen.getByText('6 tasks, 1 day')).toBeInTheDocument()
    expect(screen.getByText('Reviewed by a person. Case Plan sent.')).toBeInTheDocument()
    container.querySelectorAll('svg').forEach((svg) => expect(svg).toHaveAttribute('aria-hidden', 'true'))
  })

  it('has no em dash', () => {
    const { container } = render(<MyraTasks />)
    expect(container.textContent).not.toContain('\u2014')
  })
})
