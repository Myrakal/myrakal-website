import { fireEvent, render, screen, within } from '@testing-library/react'
import Bariatric, { metadata as bariatricMeta } from '@/app/bariatric/page'
import Implants, { metadata as implantsMeta } from '@/app/implants/page'

jest.mock('posthog-js', () => ({ __esModule: true, default: { capture: jest.fn() } }))

describe.each([
  { Page: Implants, meta: implantsMeta, path: '/implants', h1: 'Got a dental implant quote? Let us take it from here.', cta: 'Send us your quote →', procedure: 'Dental implants or major dental work', keep: 'Already have a dentist?' },
  { Page: Bariatric, meta: bariatricMeta, path: '/bariatric', h1: 'Weight loss surgery, without the runaround.', cta: 'Find my best option →', procedure: 'Bariatric surgery', keep: 'Already have a surgeon?' },
])('$path landing page', ({ Page, meta, path, h1, cta, procedure, keep }) => {
  it('has one h1 and a canonical url', () => {
    render(<Page />)
    expect(screen.getAllByRole('heading', { level: 1 }).map((h) => h.textContent)).toEqual([h1])
    expect(meta.alternates?.canonical).toBe(path)
    expect(meta.robots).toEqual({ index: false })
  })

  it('shows the three steps, the keep-your-provider option and the fee line', () => {
    render(<Page />)
    expect(within(screen.getByRole('list', { name: 'How it works' })).getAllByRole('listitem')).toHaveLength(3)
    expect(screen.getByRole('heading', { name: keep })).toBeInTheDocument()
    expect(screen.getByText(/Comparing is free\./)).toBeInTheDocument()
  })

  it('opens the intake form with the procedure preselected', () => {
    render(<Page />)
    fireEvent.click(screen.getAllByRole('button', { name: cta })[0])
    expect(within(screen.getByRole('dialog')).getByLabelText('What procedure?')).toHaveValue(procedure)
  })

  it('uses no em dashes', () => {
    const { container } = render(<Page />)
    expect(container.textContent).not.toContain('—')
  })
})
