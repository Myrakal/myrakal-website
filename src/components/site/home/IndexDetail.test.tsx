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

  it('lists five live feed lines for the category', () => {
    render(<HomeIndexPreview />)
    const feed = screen.getByRole('list', { name: 'Live feed' })
    expect(within(feed).getAllByRole('listitem')).toHaveLength(5)
    expect(within(feed).getAllByRole('listitem')[0]).toHaveTextContent('09:14 [quote] marlowe imaging confirmed $450 all-in')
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
  beforeEach(() => jest.useFakeTimers())
  afterEach(() => {
    jest.useRealTimers()
    window.matchMedia = original
  })

  it('walks the first three providers, moves to the next category and stops after a click', () => {
    const { unmount } = render(<HomeIndexPreview />)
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
    render(<HomeIndexPreview />)
    tick(12000)
    expect(pressed('imaging')).toBe('true')
    expect(pressed(/Marlowe Imaging/)).toBe('true')
    expect(screen.getByText('○ manual')).toBeInTheDocument()
  })
})
