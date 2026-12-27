import type { WorkerEnv } from './env'

const CHANNEL_SENDERS = {
  hello: { address: 'hello@byhref.dev', label: 'General / Hello' },
  business: { address: 'business@byhref.dev', label: 'Hiring / Business' },
  dev: { address: 'dev@byhref.dev', label: 'Engineering / OSS' },
  herman: { address: 'herman@byhref.dev', label: 'Direct' },
} as const

type ChannelKey = keyof typeof CHANNEL_SENDERS

interface ContactPayload {
  channel?: unknown
  name?: unknown
  replyTo?: unknown
  subject?: unknown
  message?: unknown
  website?: unknown
  turnstileToken?: unknown
}

const EMAIL_RE = /^[A-Za-z0-9.!#$%&'*+/=?^_{}|~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?)+$/
const MAX_BODY_BYTES = 16 * 1024

function json(data: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  })
}



/**
 * The browser contact form sends Origin on POST. Reject requests without it;
 * this is an origin check, not authentication or proof of a human visitor.
 * Only same-origin requests are allowed (preview and production use the same rule).
 */
function isAllowedOrigin(origin: string | null, requestUrl: string): boolean {
  if (!origin) return false
  try {
    const url = new URL(origin)
    return url.origin === new URL(requestUrl).origin
  } catch {
    return false
  }
}

async function verifyTurnstile(token: string, secret: string, ip: string | null): Promise<boolean> {
  const form = new FormData()
  form.append('secret', secret)
  form.append('response', token)
  if (ip) form.append('remoteip', ip)
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: form,
    })
    const data = (await res.json()) as { success?: boolean }
    return data.success === true
  } catch {
    return false
  }
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim()
}

function encodeBase64Utf8(input: string): string {
  const bytes = new TextEncoder().encode(input)
  let binary = ''
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i])
  }
  return btoa(binary)
}

function encodeMimeWord(value: string): string {
  return `=?UTF-8?B?${encodeBase64Utf8(stripHeaderBreaks(value))}?=`
}

function wrapBase64(b64: string, width = 76): string {
  const lines: string[] = []
  for (let i = 0; i < b64.length; i += width) {
    lines.push(b64.slice(i, i + width))
  }
  return lines.join('\r\n')
}

function buildMimeEmail(params: {
  fromAddress: string
  toAddress: string
  replyTo: string
  subject: string
  bodyText: string
}): string {
  const msgId = `<${crypto.randomUUID()}@byhref.dev>`
  const dateHeader = new Date().toUTCString()
  const encodedBody = wrapBase64(encodeBase64Utf8(params.bodyText))

  return [
    `From: ${encodeMimeWord('byhref.dev Postbox')} <${params.fromAddress}>`,
    `To: <${params.toAddress}>`,
    `Reply-To: <${stripHeaderBreaks(params.replyTo)}>`,
    `Subject: ${encodeMimeWord(params.subject)}`,
    `Date: ${dateHeader}`,
    `Message-ID: ${msgId}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
    '',
    encodedBody,
    '',
  ].join('\r\n')
}

export type Dispatch = (from: string, to: string, mime: string) => Promise<void>
export async function handleContact(request: Request, env: WorkerEnv, dispatch?: Dispatch): Promise<Response> {
  if (request.method !== 'POST') {
    return json({ ok: false, error: 'Method not allowed.' }, 405)
  }

  const origin = request.headers.get('Origin')
  if (!isAllowedOrigin(origin, request.url)) {
    return json({ ok: false, error: 'Origin not allowed.' }, 403)
  }

  const clientIp = request.headers.get('CF-Connecting-IP')
  if (env.CONTACT_RATE_LIMITER) {
    let success: boolean
    try { ({ success } = await env.CONTACT_RATE_LIMITER.limit({ key: clientIp ?? 'unknown' })) }
    catch { return json({ ok: false, error: 'The postbox is temporarily unavailable. Please try again later.' }, 503) }
    if (!success) {
      return json(
        { ok: false, error: 'Too many messages in a short time. Please wait a minute and try again.' },
        429,
      )
    }
  }

  const contentLength = Number(request.headers.get('Content-Length') ?? '0')
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return json({ ok: false, error: 'Payload too large.' }, 413)
  }

  let rawText: string
  try {
    if (!request.body) return json({ ok: false, error: 'Missing body.' }, 400)
    const reader = request.body.getReader()
    const chunks: Uint8Array[] = []
    let size = 0
    while (true) {
      const part = await reader.read()
      if (part.done) break
      size += part.value.byteLength
      if (size > MAX_BODY_BYTES) { await reader.cancel(); return json({ ok: false, error: 'Payload too large.' }, 413) }
      chunks.push(part.value)
    }
    const bytes = new Uint8Array(size)
    let offset = 0
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength }
    rawText = new TextDecoder().decode(bytes)
  } catch {
    return json({ ok: false, error: 'Unable to read request body.' }, 400)
  }

  if (new TextEncoder().encode(rawText).length > MAX_BODY_BYTES) {
    return json({ ok: false, error: 'Payload too large.' }, 413)
  }

  let payload: ContactPayload
  try {
    const parsed: unknown = JSON.parse(rawText)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Invalid payload')
    payload = parsed as ContactPayload
  } catch {
    return json({ ok: false, error: 'Invalid JSON body.' }, 400)
  }

  // Honeypot trap: silently accept without sending if filled by automated bots
  if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
    return json({ ok: true, channel: 'hello@byhref.dev' }, 200)
  }

  const turnstileSecret = env.TURNSTILE_SECRET_KEY?.trim()
  if (turnstileSecret) {
    const token = typeof payload.turnstileToken === 'string' ? payload.turnstileToken : ''
    if (!token || !(await verifyTurnstile(token, turnstileSecret, clientIp))) {
      return json({ ok: false, error: 'Please complete the human check and try again.' }, 403)
    }
  }

  const rawChannel = typeof payload.channel === 'string' ? payload.channel.trim().toLowerCase() : 'hello'
  const channelKey: ChannelKey =
    Object.hasOwn(CHANNEL_SENDERS, rawChannel) ? (rawChannel as ChannelKey) : 'hello'
  const channelInfo = CHANNEL_SENDERS[channelKey]

  const name = typeof payload.name === 'string' ? stripHeaderBreaks(payload.name) : ''
  const replyTo = typeof payload.replyTo === 'string' ? stripHeaderBreaks(payload.replyTo) : ''
  const subject = typeof payload.subject === 'string' ? stripHeaderBreaks(payload.subject) : ''
  const message = typeof payload.message === 'string' ? payload.message.trim() : ''

  const fieldErrors: Record<string, string> = {}
  if (name.length < 2 || name.length > 100) {
    fieldErrors.name = 'Enter your name (2–100 characters).'
  }
  if (!EMAIL_RE.test(replyTo) || replyTo.length > 254) {
    fieldErrors.replyTo = 'Enter a valid reply email address.'
  }
  if (subject.length < 3 || subject.length > 140) {
    fieldErrors.subject = 'Enter a subject (3–140 characters).'
  }
  if (message.length < 10 || message.length > 4000) {
    fieldErrors.message = 'Enter a message (10–4000 characters).'
  }

  if (Object.keys(fieldErrors).length > 0) {
    return json({ ok: false, error: 'Please check the highlighted fields.', fieldErrors }, 400)
  }

  const destination = env.CONTACT_DESTINATION_EMAIL?.trim()
  if (!dispatch || !destination || !EMAIL_RE.test(destination)) {
    return json(
      {
        ok: false,
        error:
          'The postbox is not connected in this environment. Your draft is still here; copy the contact address or try again later.',
      },
      503,
    )
  }

  const fullSubject = `[byhref/${channelKey}] ${subject}`
  const bodyText = [
    `New dispatch via byhref.dev Postbox`,
    `----------------------------------------`,
    `Channel  : ${channelInfo.label} (${channelInfo.address})`,
    `From     : ${name} <${replyTo}>`,
    `Subject  : ${subject}`,
    `Sent At  : ${new Date().toISOString()}`,
    `----------------------------------------`,
    '',
    message,
  ].join('\n')

  const rawMime = buildMimeEmail({
    fromAddress: channelInfo.address,
    toAddress: destination,
    replyTo,
    subject: fullSubject,
    bodyText,
  })

  try {
    await dispatch(channelInfo.address, destination, rawMime)
    return json({ ok: true, channel: channelInfo.address }, 200)
  } catch {
    return json(
      {
        ok: false,
        error:
          'Your message could not be delivered right now. Your draft is still here; please try again later.',
      },
      502,
    )
  }
}

