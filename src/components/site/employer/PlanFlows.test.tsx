import { render, screen } from '@testing-library/react'
import { PlanFlows } from '@/components/site/employer/PlanFlows'

describe('PlanFlows', () => {
  it('shows both plan types with a three-step flow each', () => {
    render(<PlanFlows />)
    expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent('Built for two kinds of plan.')
    const h3s = screen.getAllByRole('heading', { level: 3 })
    expect(h3s.map(h => h.textContent)).toEqual(['Self-funded plans', 'ICHRA employers and platforms'])
    const flows = screen.getAllByRole('list')
    expect(flows).toHaveLength(2)
    for (const flow of flows) expect(flow.querySelectorAll('li')).toHaveLength(3)
  })

  it('uses no em dashes', () => {
    const { container } = render(<PlanFlows />)
    expect(container.textContent).not.toContain(String.fromCharCode(0x2014))
  })
})
