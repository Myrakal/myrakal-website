import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { HomeIndexPreview } from '@/components/site/home/IndexPreview'
import { MAILTO } from '@/lib/contact'

const rows = () => within(screen.getByRole('table')).getAllByRole('row').slice(1)
const pressed = (name: RegExp | string) => screen.getByRole('button', { name }).getAttribute('aria-pressed')
const tick = (ms: number) => act(() => { jest.advanceTimersByTime(ms) })

describe('Myrakal Index detail panel', () => {
  it('shows the selected provider in the inside the index panel', () => {
    render(<HomeIndexPreview />)
    expect(screen.getByRole('heading', { level: 3, name: 'INSIDE THE INDEX · NOT ON GOOGLE' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Price history for the selected provider' })).toBeInTheDocument()
    expect(screen.getByText('pay cash, save $730')).toBeInTheDocument()
    expect(screen.getByText('cash $450 · plan $1,180')).toBeInTheDocument()
    expect(screen.getByText('41 myrakal cases')).toBeInTheDocument()
    expect(screen.getByText(/Quoted \$450, paid \$450\. In and out in 40 minutes\./)).toBeInTheDocument()
    fireEvent.click(rows()[4])
    expect(screen.getByText('use plan, save $800')).toBeInTheDocument()
    expect(screen.getByText('read, facility or lab fee')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'book through myra →' })).toHaveAttribute('href', MAILTO.book)
  })

  it('reads the payment plan from the provider data', () => {
    render(<HomeIndexPreview />)
    expect(screen.getByText('0% for 6 months')).toBeInTheDocument()
    fireEvent.click(rows()[1])
    expect(screen.getByText('not offered')).toBeInTheDocument()
    fireEvent.click(rows()[2])
    expect(screen.getByText('0% for 6 months')).toBeInTheDocument()
  })

  it('shows not applicable for counteroffers on labs', () => {
    render(<HomeIndexPreview />)
    expect(screen.getByText('8 of 10')).toBeInTheDocument()
    expect(screen.getByText('ask through myra')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'labs' }))
    expect(screen.getByText('not applicable')).toBeInTheDocument()
    expect(screen.getByText('price is fixed')).toBeInTheDocument()
    expect(screen.queryByText('n/a')).not.toBeInTheDocument()
    expect(screen.queryByText('ask through myra')).not.toBeInTheDocument()
  })

  it('keeps chart strokes crisp and places month labels at their true positions', () => {
    render(<HomeIndexPreview />)
    const chart = screen.getByRole('img', { name: 'Price history for the selected provider' })
    expect(chart.querySelector('polyline')).toHaveAttribute('vector-effect', 'non-scaling-stroke')
    expect(chart.querySelector('line')).toHaveAttribute('vector-effect', 'non-scaling-stroke')
    expect(screen.getByText('mar')).toHaveStyle({ left: `${(3 / 11) * 100}%` })
    expect(screen.getByText('nov')).toHaveStyle({ left: '100%' })
  })

  it('lists five live feed lines for the category', () => {
    render(<HomeIndexPreview />)
    const feed = screen.getByRole('list', { name: 'Live feed' })
    expect(within(feed).getAllByRole('listitem')).toHaveLength(5)
    expect(within(feed).getAllByRole('listitem')[0]).toHaveTextContent('09:14 [quote] marlowe imaging confirmed $450 all-in')
    expect(feed.parentElement).toHaveClass('border-t', 'lg:border-t-0', 'lg:border-l')
    expect(feed.parentElement).not.toHaveClass('border-l')
    fireEvent.click(screen.getByRole('button', { name: 'dental' }))
    expect(within(screen.getByRole('list', { name: 'Live feed' })).getAllByRole('listitem')[2]).toHaveTextContent('[nego] pierce accepted our $3,900 counteroffer')
  })

  it('replaces the detail panel with an unlock row in the public view', () => {
    render(<HomeIndexPreview />)
    fireEvent.click(screen.getByRole('button', { name: 'public' }))
    expect(screen.queryByText('INSIDE THE INDEX · NOT ON GOOGLE')).not.toBeInTheDocument()
    expect(screen.getByText(/members see plan prices, bill accuracy, real waits, hidden fees, price history and the live feed\./)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'unlock with myra →' })).toHaveAttribute('href', MAILTO.indexAccess)
  })
})

describe('Myrakal Index autoplay', () => {
  const original = window.matchMedia
  const OriginalIO = globalThis.IntersectionObserver
  let visible: (on: boolean) => void
  const terminal = () => screen.getByRole('table').closest('.rounded-xl') as HTMLElement
  const start = () => {
    const view = render(<HomeIndexPreview />)
    act(() => visible(true))
    return view
  }
  beforeEach(() => {
    jest.useFakeTimers()
    globalThis.IntersectionObserver = class {
      constructor(cb: IntersectionObserverCallback) { visible = (on) => cb([{ isIntersecting: on } as IntersectionObserverEntry], this as unknown as IntersectionObserver) }
      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() { return [] }
    } as unknown as typeof IntersectionObserver
  })
  afterEach(() => {
    jest.useRealTimers()
    window.matchMedia = original
    globalThis.IntersectionObserver = OriginalIO
  })

  it('waits until the terminal is in view', () => {
    render(<HomeIndexPreview />)
    tick(6000)
    expect(pressed(/Marlowe Imaging/)).toBe('true')
    act(() => visible(true))
    tick(2800)
    expect(pressed(/Ashby MRI Center/)).toBe('true')
    act(() => visible(false))
    tick(6000)
    expect(pressed(/Ashby MRI Center/)).toBe('true')
  })

  it('pauses while the pointer is over the terminal', () => {
    start()
    fireEvent.pointerEnter(terminal())
    tick(6000)
    expect(pressed(/Marlowe Imaging/)).toBe('true')
    fireEvent.pointerLeave(terminal())
    tick(2800)
    expect(pressed(/Ashby MRI Center/)).toBe('true')
  })

  it('pauses while keyboard focus is inside the terminal', () => {
    start()
    act(() => screen.getByRole('button', { name: 'labs' }).focus())
    tick(6000)
    expect(pressed(/Marlowe Imaging/)).toBe('true')
    expect(screen.getByText('● autoplay · click to take over')).toBeInTheDocument()
    act(() => screen.getByRole('button', { name: 'dental' }).focus())
    tick(6000)
    expect(pressed(/Marlowe Imaging/)).toBe('true')
    act(() => (document.activeElement as HTMLElement).blur())
    tick(2800)
    expect(pressed(/Ashby MRI Center/)).toBe('true')
  })

  it('walks the first three providers, moves to the next category and stops after a click', () => {
    const { unmount } = start()
    tick(2800)
    expect(pressed(/Ashby MRI Center/)).toBe('true')
    tick(2800)
    expect(pressed(/Northgate Diagnostic/)).toBe('true')
    tick(2800)
    expect(pressed('labs')).toBe('true')
    expect(pressed(/Wellfield Labs/)).toBe('true')
    fireEvent.click(screen.getByRole('button', { name: 'procedures' }))
    tick(12000)
    expect(pressed('procedures')).toBe('true')
    expect(pressed(/Kessler GI Center/)).toBe('true')
    expect(screen.getByText('○ manual')).toBeInTheDocument()
    unmount()
    expect(jest.getTimerCount()).toBe(0)
  })

  it('never autoplays when reduced motion is requested', () => {
    window.matchMedia = ((query: string) => ({ matches: query.includes('reduce'), media: query, addEventListener() {}, removeEventListener() {} })) as unknown as typeof window.matchMedia
    start()
    tick(12000)
    expect(pressed('imaging')).toBe('true')
    expect(pressed(/Marlowe Imaging/)).toBe('true')
    expect(screen.getByText('○ manual')).toBeInTheDocument()
  })

  it('stops when reduced motion is turned on later', () => {
    let reduce = false
    const listeners: (() => void)[] = []
    window.matchMedia = ((query: string) => ({ get matches() { return reduce && query.includes('reduce') }, media: query, addEventListener: (_: string, fn: () => void) => listeners.push(fn), removeEventListener() {} })) as unknown as typeof window.matchMedia
    start()
    tick(2800)
    expect(pressed(/Ashby MRI Center/)).toBe('true')
    reduce = true
    act(() => listeners.forEach((fn) => fn()))
    tick(12000)
    expect(pressed(/Ashby MRI Center/)).toBe('true')
    expect(screen.getByText('○ manual')).toBeInTheDocument()
  })
})
