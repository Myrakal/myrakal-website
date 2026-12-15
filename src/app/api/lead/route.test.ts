/**
 * @jest-environment node
 */
import { POST } from '@/app/api/lead/route'

const call = (body: unknown, origin = 'https://www.myrakal.com') =>
  POST(new Request('https://www.myrakal.com/api/lead', {
    method: 'POST',
    headers: { origin, 'content-type': 'application/json', 'x-forwarded-for': '203.0.113.7, 10.0.0.1', 'user-agent': 'Test UA' },
    body: JSON.stringify(body),
  }))

const fetchMock = jest.fn(async () => new Response('{}', { status: 200 }))

beforeEach(() => {
  fetchMock.mockClear()
  global.fetch = fetchMock as unknown as typeof fetch
  process.env.META_CAPI_TOKEN = 'tok'
})

it('sends a generic Lead with only the ad click to the Conversions API', async () => {
  const res = await call({ email: ' Pat@Example.com ', phone: '(312) 555-0100', fbclid: 'abc', fbclidAt: Date.now() - 60_000, eventId: 'e1', procedure: 'Bariatric surgery' })
  expect(res.status).toBe(204)
  const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit]
  expect(url).toBe('https://graph.facebook.com/v26.0/1418708850108880/events')
  const { data, access_token } = JSON.parse(init.body as string)
  expect(access_token).toBe('tok')
  expect(data).toHaveLength(1)
  const [event] = data
  expect(event).toMatchObject({ event_name: 'Lead', event_id: 'e1', action_source: 'website', event_source_url: 'https://www.myrakal.com/' })
  expect(event.user_data).toMatchObject({ client_ip_address: '203.0.113.7', client_user_agent: 'Test UA' })
  expect(Object.keys(event).sort()).toEqual(['action_source', 'event_id', 'event_name', 'event_source_url', 'event_time', 'user_data'])
  expect(Object.keys(event.user_data).sort()).toEqual(['client_ip_address', 'client_user_agent', 'fbc'])
  const [, , at] = event.user_data.fbc.split('.')
  expect(Date.now() - Number(at)).toBeGreaterThanOrEqual(60_000)
  expect(event.user_data.fbc).toMatch(/\.abc$/)
  expect(JSON.stringify(event)).not.toMatch(/bariatric|procedure|custom_data|example\.com|5550100/i)
})

it('does nothing without a token', async () => {
  delete process.env.META_CAPI_TOKEN
  const res = await call({ fbclid: 'abc', fbclidAt: Date.now() })
  expect(res.status).toBe(204)
  expect(fetchMock).not.toHaveBeenCalled()
})

it('sends nothing for visitors who did not come from a recent Meta ad', async () => {
  expect((await call({ email: 'a@b.co' })).status).toBe(204)
  await call({ fbclid: '<script>', fbclidAt: Date.now() })
  await call({ fbclid: 'abc', fbclidAt: Date.now() - 8 * 86_400_000 })
  await call({ fbclid: 'abc' })
  expect(fetchMock).not.toHaveBeenCalled()
})

it('still answers 204 when Meta fails', async () => {
  fetchMock.mockImplementationOnce(async () => { throw new Error('down') })
  expect((await call({ fbclid: 'abc', fbclidAt: Date.now() })).status).toBe(204)
})

it('refuses other sites', async () => {
  expect((await call({ fbclid: 'abc', fbclidAt: Date.now() }, 'https://evil.example')).status).toBe(403)
  expect(fetchMock).not.toHaveBeenCalled()
})

it('handles a null body', async () => {
  expect((await call(null)).status).toBe(204)
  expect(fetchMock).not.toHaveBeenCalled()
})

it('logs when Meta rejects the event', async () => {
  const log = jest.spyOn(console, 'error').mockImplementation(() => {})
  fetchMock.mockImplementationOnce(async () => new Response('bad token', { status: 400 }))
  expect((await call({ fbclid: 'abc', fbclidAt: Date.now() })).status).toBe(204)
  expect(log).toHaveBeenCalledWith('Meta Conversions API', 400, 'bad token')
  log.mockRestore()
})
