const PIXEL_ID = '1418708850108880'
const HOSTS = ['myrakal.com', 'www.myrakal.com', ...(process.env.NODE_ENV === 'production' ? [] : ['localhost'])]
const DAY = 86_400_000
const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')
const done = (status = 204) => new Response(null, { status })

function host(url: string | null) {
  try {
    return url ? new URL(url).hostname : ''
  } catch {
    return ''
  }
}

export async function POST(req: Request) {
  if (!HOSTS.includes(host(req.headers.get('origin')))) return done(403)
  const token = process.env.META_CAPI_TOKEN
  if (!token) return done()
  const raw = await req.json().catch(() => null)
  const body = raw && typeof raw === 'object' ? raw : {}
  const fbclid = /^[\w-]{1,500}$/.test(str(body.fbclid)) ? str(body.fbclid) : ''
  if (!fbclid) return done()
  const clickedAt = Number(body.fbclidAt)
  if (!(clickedAt > Date.now() - 7 * DAY && clickedAt <= Date.now())) return done()
  const eventId = /^[\w-]{1,64}$/.test(str(body.eventId)) ? str(body.eventId) : undefined
  const user_data = {
    fbc: `fb.1.${clickedAt}.${fbclid}`,
    client_ip_address: (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || undefined,
    client_user_agent: req.headers.get('user-agent') ?? undefined,
  }
  const event = { event_name: 'Lead', event_time: Math.floor(Date.now() / 1000), event_id: eventId, action_source: 'website', event_source_url: 'https://www.myrakal.com/', user_data }
  try {
    const res = await fetch(`https://graph.facebook.com/v26.0/${PIXEL_ID}/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: [event], access_token: token }),
      signal: AbortSignal.timeout(4000),
    })
    if (!res.ok) console.error('Meta Conversions API', res.status, await res.text())
  } catch (e) {
    console.error('Meta Conversions API', e)
  }
  return done()
}
