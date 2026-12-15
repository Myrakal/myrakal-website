import { readUtm, saveUtm } from '@/lib/utm'

beforeEach(() => sessionStorage.clear())

describe('utm', () => {
  it('saves UTM tags from the query string and reads them back', () => {
    saveUtm('?utm_source=google&utm_campaign=implants&q=x')
    expect(readUtm()).toEqual({ utm_source: 'google', utm_campaign: 'implants' })
  })

  it('keeps earlier tags when a later page has none', () => {
    saveUtm('?utm_source=meta')
    saveUtm('')
    expect(readUtm()).toEqual({ utm_source: 'meta' })
  })
})
