/** @jest-environment node */
import config from '../../next.config'
import { GET, POST } from '@/app/offline/route'

const beforeFiles = async (env: string) => {
  jest.replaceProperty(process, 'env', { ...process.env, NODE_ENV: env } as NodeJS.ProcessEnv)
  const rules = await config.rewrites?.()
  return Array.isArray(rules) ? rules : (rules?.beforeFiles ?? [])
}

describe('site offline', () => {
  afterEach(() => jest.restoreAllMocks())

  it('rewrites every request to the plain 404 in production', async () => {
    expect(await beforeFiles('production')).toEqual([{ source: '/:path*', destination: '/offline' }])
  })

  it('leaves the site viewable in development', async () => {
    expect(await beforeFiles('development')).toEqual([])
  })

  it.each([GET, POST])('answers with a plain white 404 that carries no Myrakal branding', async (handler) => {
    const res = handler()
    const html = await res.text()
    expect(res.status).toBe(404)
    expect(res.headers.get('content-type')).toBe('text/html; charset=utf-8')
    expect(html).toContain('This page could not be found.')
    expect(html).toContain('background:#fff')
    expect(html).not.toMatch(/myrakal|<script|<link/i)
  })
})
