import { act, fireEvent, render, screen, within } from '@testing-library/react'
import posthog from 'posthog-js'
import { IntakeButton } from '@/components/site/IntakeButton'
import { FORMSPREE_ENDPOINT } from '@/lib/contact'

jest.mock('posthog-js', () => ({ __esModule: true, default: { capture: jest.fn() } }))

const capture = posthog.capture as jest.Mock

const fill = (dialog: HTMLElement) => {
  fireEvent.change(within(dialog).getByLabelText('What procedure?'), { target: { value: 'Bariatric surgery' } })
  fireEvent.change(within(dialog).getByLabelText('What do you have so far?'), { target: { value: 'A quote' } })
  fireEvent.change(within(dialog).getByLabelText('Zip code'), { target: { value: '60614' } })
  fireEvent.change(within(dialog).getByLabelText('Name'), { target: { value: 'Ana Ruiz' } })
  fireEvent.change(within(dialog).getByLabelText('Phone'), { target: { value: '3125550100' } })
}

const open = (props: Partial<Parameters<typeof IntakeButton>[0]> = {}) => {
  render(<IntakeButton location="hero" {...props} />)
  fireEvent.click(screen.getByRole('button', { name: 'Ask Myra →' }))
  return screen.getByRole('dialog', { name: 'Tell us about your procedure' })
}

beforeEach(() => {
  capture.mockClear()
  sessionStorage.clear()
  localStorage.clear()
  global.fetch = jest.fn()
})

describe('IntakeButton', () => {
  it('opens the intake form and records the click and the open', () => {
    const dialog = open()
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(within(dialog).getByLabelText('What procedure?')).toHaveFocus()
    expect(capture).toHaveBeenCalledWith('cta_clicked', { location: 'hero' })
    expect(capture).toHaveBeenCalledWith('intake_opened', { location: 'hero' })
  })

  it('preselects the procedure when one is given', () => {
    const dialog = open({ procedure: 'Dental implants or major dental work' })
    expect(within(dialog).getByLabelText('What procedure?')).toHaveValue('Dental implants or major dental work')
  })

  it('sends the request with UTM tags and records a submit without health details', async () => {
    sessionStorage.setItem('utm_source', 'meta')
    sessionStorage.setItem('utm_campaign', 'bariatric-test')
    ;(global.fetch as jest.Mock).mockResolvedValue({ ok: true })
    const dialog = open()
    fill(dialog)
    await act(async () => fireEvent.submit(within(dialog).getByRole('button', { name: 'Send' }).closest('form')!))

    const [url, init] = (global.fetch as jest.Mock).mock.calls[0]
    expect(url).toBe(FORMSPREE_ENDPOINT)
    expect(JSON.parse(init.body)).toMatchObject({
      procedure: 'Bariatric surgery',
      holding: 'A quote',
      zip: '60614',
      name: 'Ana Ruiz',
      phone: '3125550100',
      location: 'hero',
      utm_source: 'meta',
      utm_campaign: 'bariatric-test',
    })
    expect(within(dialog).getByRole('status')).toHaveTextContent(/Got it/)
    expect(within(dialog).getByRole('button', { name: 'Done' })).toHaveFocus()
    expect(capture).toHaveBeenCalledWith('intake_submitted', { location: 'hero', qualified: true, utm_source: 'meta', utm_campaign: 'bariatric-test' })
    expect(JSON.stringify(capture.mock.calls)).not.toMatch(/Bariatric|60614|Ana Ruiz/)
  })

  it('reports a lead with only the ad click id for visitors from a Meta ad', async () => {
    localStorage.setItem('fbclid', 'clk1')
    localStorage.setItem('fbclid_at', String(Date.now() - 60_000))
    ;(global.fetch as jest.Mock).mockResolvedValue({ ok: true })
    const dialog = open()
    fill(dialog)
    await act(async () => fireEvent.submit(within(dialog).getByRole('button', { name: 'Send' }).closest('form')!))
    const [url, init] = (global.fetch as jest.Mock).mock.calls[1]
    expect(url).toBe('/api/lead')
    const body = JSON.parse(init.body)
    expect(Object.keys(body).sort()).toEqual(['eventId', 'fbclid', 'fbclidAt'])
    expect(body).toMatchObject({ fbclid: 'clk1', fbclidAt: expect.any(Number) })
    expect(init.body).not.toMatch(/Bariatric|60614|Ana Ruiz|hero|3125550100|@/)
  })

  it('skips the lead report for visitors who did not come from a Meta ad', async () => {
    ;(global.fetch as jest.Mock).mockResolvedValue({ ok: true })
    const dialog = open()
    fill(dialog)
    await act(async () => fireEvent.submit(within(dialog).getByRole('button', { name: 'Send' }).closest('form')!))
    expect((global.fetch as jest.Mock).mock.calls.map(([u]) => u)).toEqual([FORMSPREE_ENDPOINT])
  })

  it('skips the lead report when the send fails', async () => {
    ;(global.fetch as jest.Mock).mockResolvedValue({ ok: false })
    const dialog = open()
    fill(dialog)
    await act(async () => fireEvent.submit(within(dialog).getByRole('button', { name: 'Send' }).closest('form')!))
    expect((global.fetch as jest.Mock).mock.calls.map(([u]) => u)).not.toContain('/api/lead')
  })

  it('shows an error with an email fallback when sending fails', async () => {
    ;(global.fetch as jest.Mock).mockResolvedValue({ ok: false })
    const dialog = open()
    fill(dialog)
    await act(async () => fireEvent.submit(within(dialog).getByRole('button', { name: 'Send' }).closest('form')!))
    expect(within(dialog).getByRole('alert')).toHaveTextContent('hello@myrakal.com')
  })

  it('closes from the header close button', () => {
    const dialog = open()
    fireEvent.click(within(dialog).getByRole('button', { name: 'Close' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('closes on Escape and returns focus to the button', () => {
    const dialog = open()
    fireEvent.keyDown(dialog, { key: 'Escape' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Ask Myra →' })).toHaveFocus()
  })
})
