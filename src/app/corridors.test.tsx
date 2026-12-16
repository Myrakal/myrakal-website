import { fireEvent, render, screen } from '@testing-library/react'

import Bariatric, { metadata as bariatricMeta } from '@/app/bariatric/page'
import Implants, { metadata as implantsMeta } from '@/app/implants/page'

jest.mock('posthog-js', () => ({ __esModule: true, default: { capture: jest.fn() } }))

const pages = [
  { path: '/implants', Page: Implants, meta: implantsMeta, h1: 'Got a dental implant quote? Let us take it from here.', keep: 'Already have a dentist? Keep them.', cta: 'Send us your quote', procedure: 'Dental implants or major dental work' },
  { path: '/bariatric', Page: Bariatric, meta: bariatricMeta, h1: 'Weight loss surgery, without the runaround.', keep: 'Already have a surgeon? Keep them.', cta: 'Find my best option', procedure: 'Bariatric surgery' },
]

describe.each(pages)('$path', ({ path, Page, meta, h1, keep, cta, procedure }) => {
  it('has one h1, a canonical url and stays out of search', () => {
    render(<Page />)
    expect(screen.getAllByRole('heading', { level: 1 }).map((h) => h.textContent)).toEqual([h1])
    expect(meta.alternates?.canonical).toBe(path)
    expect(meta.robots).toEqual({ index: false })
  })

  it('shows its sections in order', () => {
    render(<Page />)
    expect(screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual(['How it works', 'What we handle', keep, "Holding a quote you're not sure about?"])
    expect(screen.getAllByRole('listitem').length).toBeGreaterThanOrEqual(9)
  })

  it('opens the intake form with its procedure preselected', () => {
    render(<Page />)
    fireEvent.click(screen.getByRole('button', { name: cta }))
    expect(screen.getByRole('dialog', { name: 'Tell us about your procedure' })).toBeInTheDocument()
    expect(screen.getByLabelText('What procedure?')).toHaveValue(procedure)
  })

  it('preselects the procedure from the closing button too', () => {
    render(<Page />)
    fireEvent.click(screen.getByRole('button', { name: 'Send your quote' }))
    expect(screen.getByLabelText('What procedure?')).toHaveValue(procedure)
  })

  it('follows the copy rules', () => {
    const { container } = render(<Page />)
    expect(container.textContent).not.toContain('—')
    expect(container.textContent).not.toMatch(/cheap|physician|second look/i)
    expect(container.textContent).toContain('Comparing is free.')
    expect(container.textContent).toMatch(/not a medical or dental provider/)
  })
})
