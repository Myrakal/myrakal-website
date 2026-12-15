import { readUtm, saveUtm } from '@/lib/utm'

beforeEach(() => sessionStorage.clear())

describe('utm', () => {
  it('saves UTM tags from the query string and reads them back', () => {
    saveUtm('?utm_source=google&utm_campaign=implants&q=x')
    expect(readUtm()).toEqual({ utm_source: 'google', utm_campaign: 'implants' })
  })

  it('saves the Meta ad click id without sending it with UTM tags', () => {
    saveUtm('?fbclid=clk1&utm_source=meta')
    expect(readUtm()).toEqual({ utm_source: 'meta' })
    expect(sessionStorage.getItem('fbclid')).toBe('clk1')
  })

  it('keeps earlier tags when a later page has none', () => {
    saveUtm('?utm_source=meta')
    saveUtm('')
    expect(readUtm()).toEqual({ utm_source: 'meta' })
  })
})
