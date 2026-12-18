import config from '../../next.config'

const beforeFiles = async (env: string) => {
  jest.replaceProperty(process, 'env', { ...process.env, NODE_ENV: env } as NodeJS.ProcessEnv)
  const rules = await config.rewrites?.()
  return Array.isArray(rules) ? rules : (rules?.beforeFiles ?? [])
}

describe('site offline', () => {
  afterEach(() => jest.restoreAllMocks())

  it('rewrites every page to a path that does not exist in production', async () => {
    const [rule] = await beforeFiles('production')
    expect(rule.destination).toBe('/_offline')
    expect(rule.source).toBe('/:path((?!_next/static|fonts/|favicon\\.svg).*)*')
  })

  it('leaves the site viewable in development', async () => {
    expect(await beforeFiles('development')).toEqual([])
  })
})
