import { act, fireEvent, render, screen } from '@testing-library/react'
import posthog from 'posthog-js'
import { OfferPopup } from '@/components/site/OfferPopup'

jest.mock('posthog-js', () => ({ __esModule: true, default: { capture: jest.fn() } }))

const capture = posthog.capture as jest.Mock
const DAY = 24 * 60 * 60 * 1000
const popup = () => screen.queryByRole('dialog', { name: 'Holding a quote for a big procedure?' })
const wait = (ms: number) => act(() => jest.advanceTimersByTime(ms))

beforeEach(() => {
  jest.useFakeTimers()
  capture.mockClear()
  localStorage.clear()
})

afterEach(() => {
  jest.useRealTimers()
  document.body.innerHTML = ''
})

describe('OfferPopup', () => {
  it('stays hidden before 20 seconds and shows at 20 seconds', () => {
    render(<OfferPopup />)
    wait(19_999)
    expect(popup()).not.toBeInTheDocument()
    wait(1)
    const card = popup()!
    expect(card).not.toHaveAttribute('aria-modal')
    expect(card).toHaveTextContent("Send it over. We'll check the price, your coverage and how to pay, free.")
    expect(card).not.toContainElement(document.activeElement as HTMLElement)
    expect(capture).toHaveBeenCalledWith('offer_shown', { trigger: 'timer' })
    expect(Number(localStorage.getItem('myr_offer_seen'))).toBeGreaterThan(0)
  })

  it('shows early on exit intent, only once', () => {
    render(<OfferPopup />)
    wait(1000)
    act(() => { document.dispatchEvent(new MouseEvent('mouseout', { clientY: 0, relatedTarget: null })) })
    expect(popup()).toBeInTheDocument()
    wait(20_000)
    expect(capture).toHaveBeenCalledTimes(1)
    expect(capture).toHaveBeenCalledWith('offer_shown', { trigger: 'exit' })
  })

  it('ignores mouseout that does not leave through the top', () => {
    render(<OfferPopup />)
    act(() => { document.dispatchEvent(new MouseEvent('mouseout', { clientY: 200, relatedTarget: null })) })
    expect(popup()).not.toBeInTheDocument()
  })

  it('does not show when seen within 7 days', () => {
    localStorage.setItem('myr_offer_seen', String(Date.now() - 6 * DAY))
    render(<OfferPopup />)
    wait(20_000)
    expect(popup()).not.toBeInTheDocument()
    expect(capture).not.toHaveBeenCalled()
  })

  it('shows when last seen more than 7 days ago', () => {
    localStorage.setItem('myr_offer_seen', String(Date.now() - 8 * DAY))
    render(<OfferPopup />)
    wait(20_000)
    expect(popup()).toBeInTheDocument()
  })

  it('skips without recording when another dialog is open', () => {
    const other = document.createElement('div')
    other.setAttribute('role', 'dialog')
    document.body.appendChild(other)
    render(<OfferPopup />)
    wait(20_000)
    expect(popup()).not.toBeInTheDocument()
    expect(localStorage.getItem('myr_offer_seen')).toBeNull()
    expect(capture).not.toHaveBeenCalled()
  })

  it('closes from the close button', () => {
    render(<OfferPopup />)
    wait(20_000)
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(popup()).not.toBeInTheDocument()
    expect(capture).toHaveBeenCalledWith('offer_dismissed', { trigger: 'timer' })
  })

  it('closes on Escape', () => {
    render(<OfferPopup />)
    wait(20_000)
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(popup()).not.toBeInTheDocument()
    expect(capture).toHaveBeenCalledWith('offer_dismissed', { trigger: 'timer' })
  })

  it('opens the intake form, leaves Escape to the form and returns focus', () => {
    render(<OfferPopup />)
    wait(20_000)
    const send = screen.getByRole('button', { name: 'Send your quote' })
    fireEvent.click(send)
    const form = screen.getByRole('dialog', { name: 'Tell us about your procedure' })
    expect(capture).toHaveBeenCalledWith('cta_clicked', { location: 'offer-popup' })
    fireEvent.keyDown(form, { key: 'Escape' })
    expect(screen.queryByRole('dialog', { name: 'Tell us about your procedure' })).not.toBeInTheDocument()
    expect(capture).not.toHaveBeenCalledWith('offer_dismissed', expect.anything())
    expect(send).toHaveFocus()
  })

  it('waits for a hidden tab to come back before showing', () => {
    const vis = jest.spyOn(document, 'visibilityState', 'get').mockReturnValue('hidden')
    render(<OfferPopup />)
    wait(20_000)
    expect(popup()).not.toBeInTheDocument()
    expect(localStorage.getItem('myr_offer_seen')).toBeNull()
    vis.mockReturnValue('visible')
    act(() => void document.dispatchEvent(new Event('visibilitychange')))
    expect(popup()).toBeInTheDocument()
    vis.mockRestore()
  })

  it('ignores a seen time in the future', () => {
    localStorage.setItem('myr_offer_seen', String(Date.now() + DAY))
    render(<OfferPopup />)
    wait(20_000)
    expect(popup()).toBeInTheDocument()
  })
})
