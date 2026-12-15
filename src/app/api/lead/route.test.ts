/**
 * @jest-environment node
 */
import { createHash } from 'node:crypto'
import { POST } from '@/app/api/lead/route'

const sha = (v: string) => createHash('sha256').update(v).digest('hex')
const call = (body: object) =>
  POST(new Request('https://www.myrakal.com/api/lead', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-forwarded-for': '203.0.113.7, 10.0.0.1', 'user-agent': 'Test UA' },
    body: JSON.stringify(body),
  }))

const fetchMock = jest.fn(async () => new Response('{}', { status: 200 }))

beforeEach(() => {
  fetchMock.mockClear()
  global.fetch = fetchMock as unknown as typeof fetch
  process.env.META_CAPI_TOKEN = 'tok'
})

it('sends a generic hashed Lead to the Conversions API', async () => {
  const res = await call({ email: ' Pat@Example.com ', phone: '(312) 555-0100', fbclid: 'abc', eventId: 'e1', procedure: 'Bariatric surgery' })
  expect(res.status).toBe(204)
  const [url, init] = fetchMock.mock.calls[0] as unknown as [string, RequestInit]
  expect(url).toBe('https://graph.facebook.com/v21.0/1762058382220984/events?access_token=tok')
  const { data } = JSON.parse(init.body as string)
  expect(data).toHaveLength(1)
  const [event] = data
  expect(event).toMatchObject({ event_name: 'Lead', event_id: 'e1', action_source: 'website', event_source_url: 'https://www.myrakal.com/' })
  expect(event.user_data).toMatchObject({ em: [sha('pat@example.com')], ph: [sha('13125550100')], client_ip_address: '203.0.113.7', client_user_agent: 'Test UA' })
  expect(event.user_data.fbc).toMatch(/^fb\.1\.\d+\.abc$/)
  expect(JSON.stringify(event)).not.toMatch(/bariatric|procedure|custom_data/i)
})

it('does nothing without a token', async () => {
  delete process.env.META_CAPI_TOKEN
  const res = await call({ email: 'a@b.co' })
  expect(res.status).toBe(204)
  expect(fetchMock).not.toHaveBeenCalled()
})

it('still answers 204 when Meta fails', async () => {
  fetchMock.mockImplementationOnce(async () => { throw new Error('down') })
  expect((await call({ email: 'a@b.co' })).status).toBe(204)
})
