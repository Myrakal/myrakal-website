import config from '../../next.config'

describe('site offline', () => {
  it('rewrites every page to a path that does not exist', async () => {
    const rules = await config.rewrites?.()
    const [rule] = Array.isArray(rules) ? rules : (rules?.beforeFiles ?? [])
    expect(rule.destination).toBe('/_offline')
    expect(rule.source).toBe('/:path((?!_next/static|fonts/|favicon\\.svg).*)*')
  })
})
