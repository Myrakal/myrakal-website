import { render, screen, within } from '@testing-library/react'
import { readFileSync } from 'fs'
import { join } from 'path'
import { HomeApproach } from '@/components/site/home/Approach'

describe('HomeApproach', () => {
  it('states the approach as a heading', () => {
    render(<HomeApproach />)
    const h2 = screen.getByRole('heading', { level: 2 })
    expect(h2).toHaveTextContent('So we find the best care at the best price.')
    expect(h2).toHaveTextContent('Not one or the other.')
  })

  it('plots the same 14 providers as the price chart and highlights the 3 picks in the best care, best price zone', () => {
    render(<HomeApproach />)
    const dots = screen.getAllByTestId('provider-dot')
    expect(dots).toHaveLength(14)
    expect(screen.getByRole('img', { name: '14 knee MRI providers by quality and price. 3 are high quality and low price.' })).toBeInTheDocument()
    expect(dots.filter(d => d.dataset.pick === 'true')).toHaveLength(3)
    expect(screen.getByText('BEST CARE · BEST PRICE')).toBeInTheDocument()
  })

  it('lists the five checks every option passes', () => {
    render(<HomeApproach />)
    const items = within(screen.getByRole('list', { name: 'Checks every option passes' })).getAllByRole('listitem')
    expect(items.map(i => i.querySelector('h3')?.textContent)).toEqual([
      'Licensed and board-certified',
      'Accredited facilities',
      'Real patient reviews',
      'Reviewed by a physician',
      'Close and soon',
    ])
  })

  it('puts only the 3 picks inside the best zone', () => {
    render(<HomeApproach />)
    const inZone = screen.getAllByTestId('provider-dot').filter(d => parseFloat(d.style.left) < 42 && parseFloat(d.style.bottom) > 55)
    expect(inZone).toHaveLength(3)
    inZone.forEach(d => expect(d.dataset.pick).toBe('true'))
  })

  it('labels the corners at the right place in a readable color', () => {
    render(<HomeApproach />)
    const expensive = screen.getByText('Expensive, not better')
    const cheap = screen.getByText('Cheap, with tradeoffs')
    expect(expensive.className).toMatch(/\bbottom-/)
    expect(expensive.className).toMatch(/\bright-/)
    expect(cheap.className).toMatch(/\bbottom-/)
    expect(cheap.className).toMatch(/\bleft-/)
    ;[expensive, cheap].forEach(l => {
      expect(l.className).toContain('text-stone')
      expect(l.className).not.toContain('text-sand')
      expect(l.className).toContain('max-w-[45%]')
    })
  })

  it('lets the zone label wrap inside the zone on small screens', () => {
    render(<HomeApproach />)
    const label = screen.getByText('BEST CARE · BEST PRICE')
    expect(label.className).toMatch(/\bright-/)
    expect(label.className).not.toContain('whitespace-nowrap')
  })

  it('reveals the zone once and pulses the pick ring with transform and opacity', () => {
    const css = readFileSync(join(__dirname, 'Approach.module.css'), 'utf8')
    const zone = css.match(/\.zone\s*{[^}]*}/)?.[0] ?? ''
    expect(zone).not.toMatch(/infinite/)
    expect(zone).toMatch(/animation-timeline:\s*view\(\)/)
    expect(css).not.toMatch(/box-shadow/)
    expect(css).toMatch(/\.pick::after\s*{[^}]*animation:\s*ring/)
    expect(css.match(/@keyframes ring\s*{[\s\S]*?\n}/)?.[0]).toMatch(/transform/)
  })
})
