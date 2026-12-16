import { readFbclid, readUtm, saveUtm } from '@/lib/utm'

beforeEach(() => (sessionStorage.clear(), localStorage.clear()))

describe('utm', () => {
  it('saves UTM tags from the query string and reads them back', () => {
    saveUtm('?utm_source=google&utm_campaign=implants&q=x')
    expect(readUtm()).toEqual({ utm_source: 'google', utm_campaign: 'implants' })
  })

  it('saves the Meta ad click id without sending it with UTM tags', () => {
    saveUtm('?fbclid=clk1&utm_source=meta')
    expect(readUtm()).toEqual({ utm_source: 'meta' })
    expect(readFbclid()).toEqual({ fbclid: 'clk1', fbclidAt: expect.any(Number) })
  })

  it('keeps the Google ad click id with the lead so conversions can be imported by hand', () => {
    saveUtm('?gclid=g1&gbraid=b1&utm_source=google')
    expect(readUtm()).toEqual({ utm_source: 'google', gclid: 'g1', gbraid: 'b1' })
  })

  it('forgets a Meta ad click after 7 days', () => {
    localStorage.setItem('fbclid', 'old')
    localStorage.setItem('fbclid_at', String(Date.now() - 8 * 86_400_000))
    expect(readFbclid()).toEqual({ fbclid: '', fbclidAt: 0 })
  })

  it('keeps earlier tags when a later page has none', () => {
    saveUtm('?utm_source=meta')
    saveUtm('')
    expect(readUtm()).toEqual({ utm_source: 'meta' })
  })
})
