import { render, screen } from '@testing-library/react'
import { readFileSync } from 'fs'
import { join } from 'path'
import { HomeProblem } from '@/components/site/home/Problem'

describe('HomeProblem', () => {
  it('states the problem as a heading', () => {
    render(<HomeProblem />)
    const h2 = screen.getByRole('heading', { level: 2 })
    expect(h2).toHaveTextContent('The same care, wildly different prices.')
    expect(h2).toHaveTextContent('And the price says nothing about quality.')
  })

  it('plots all 14 Chicago knee MRI prices with the extremes highlighted', () => {
    render(<HomeProblem />)
    const dots = screen.getAllByTestId('price-dot')
    expect(dots).toHaveLength(14)
    expect(dots.filter(d => d.dataset.extreme === 'true')).toHaveLength(2)
    expect(screen.getByText('Knee MRI · every Chicago price we found', { exact: false })).toBeInTheDocument()
  })

  it('lists the lowest, median and highest prices', () => {
    render(<HomeProblem />)
    const stats = screen.getByRole('list', { name: 'Knee MRI price range' })
    expect(stats).toHaveTextContent('Lowest$380')
    expect(stats).toHaveTextContent('Median$1,650')
    expect(stats).toHaveTextContent('Highest$2,900')
  })

  it('states a median that matches the plotted prices', () => {
    render(<HomeProblem />)
    const values = screen.getAllByTestId('price-dot').map(d => Number(d.dataset.value)).sort((a, b) => a - b)
    expect(new Set(values).size).toBe(14)
    expect(values[0]).toBe(380)
    expect(values[13]).toBe(2900)
    expect((values[6] + values[7]) / 2).toBe(1650)
    expect(parseFloat(screen.getByTestId('median-line').style.left)).toBeCloseTo(((1650 - 300) / 2700) * 100, 1)
  })

  it('places axis labels at their true scale positions', () => {
    render(<HomeProblem />)
    const labels = screen.getAllByTestId('axis-label')
    expect(labels.map(l => l.textContent)).toEqual(['$300', '$1,000', '$2,000', '$3,000'])
    labels.forEach((l, i) => expect(parseFloat(l.style.left)).toBeCloseTo((([300, 1000, 2000, 3000][i] - 300) / 2700) * 100, 1))
    labels.forEach(l => expect(l.className).toContain('-translate-x-1/2'))
  })

  it('centers the middle dot row on the axis line with even spacing', () => {
    render(<HomeProblem />)
    const line = parseFloat(screen.getByTestId('axis-line').style.top)
    const rows = [...new Set(screen.getAllByTestId('price-dot').map(d => parseFloat(d.style.top)))].sort((a, b) => a - b)
    expect(rows).toHaveLength(3)
    expect(rows[1]).toBe(line)
    expect(rows[1] - rows[0]).toBe(rows[2] - rows[1])
  })

  it('hides the decorative caption bullet from screen readers', () => {
    render(<HomeProblem />)
    const bullet = screen.getByText('●')
    expect(bullet).toHaveAttribute('aria-hidden', 'true')
  })

  it('reveals the dots once on scroll instead of looping', () => {
    const css = readFileSync(join(__dirname, 'Problem.module.css'), 'utf8')
    expect(css).not.toMatch(/infinite/)
    expect(css).toMatch(/animation-timeline:\s*view\(\)/)
  })
})
