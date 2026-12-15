import { createHash } from 'node:crypto'

const PIXEL_ID = '1762058382220984'
const sha = (v: string) => createHash('sha256').update(v).digest('hex')
const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

export async function POST(req: Request) {
  const token = process.env.META_CAPI_TOKEN
  if (!token) return new Response(null, { status: 204 })
  const body = await req.json().catch(() => ({}))
  const email = str(body.email).toLowerCase()
  const phone = str(body.phone).replace(/\D/g, '')
  const fbclid = str(body.fbclid)
  const user_data = {
    ...(email && { em: [sha(email)] }),
    ...(phone && { ph: [sha(phone.length === 10 ? `1${phone}` : phone)] }),
    ...(fbclid && { fbc: `fb.1.${Date.now()}.${fbclid}` }),
    client_ip_address: (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || undefined,
    client_user_agent: req.headers.get('user-agent') ?? undefined,
  }
  const event = {
    event_name: 'Lead',
    event_time: Math.floor(Date.now() / 1000),
    event_id: str(body.eventId) || undefined,
    action_source: 'website',
    event_source_url: 'https://www.myrakal.com/',
    user_data,
  }
  try {
    await fetch(`https://graph.facebook.com/v21.0/${PIXEL_ID}/events?access_token=${token}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: [event] }),
    })
  } catch {}
  return new Response(null, { status: 204 })
}
