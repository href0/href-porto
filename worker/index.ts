import { EmailMessage } from 'cloudflare:email'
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

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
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

const ALLOWED_HOSTS = new Set(['byhref.dev', 'www.byhref.dev', 'localhost', '127.0.0.1'])

/**
 * Browsers always send Origin on a cross-site or same-site POST from fetch(),
 * so a missing Origin means a script or bot, not the contact form: reject it.
 * Same-origin requests (any preview URL serving this Worker) are allowed, plus
 * the production domain and local dev.
 */
function isAllowedOrigin(origin: string | null, requestUrl: string): boolean {
  if (!origin) return false
  try {
    const url = new URL(origin)
    if (url.origin === new URL(requestUrl).origin) return true
    return ALLOWED_HOSTS.has(url.hostname)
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
    `From: ${encodeMimeWord('byhref.dev Shipping Bin')} <${params.fromAddress}>`,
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

async function handleContact(request: Request, env: WorkerEnv): Promise<Response> {
  if (request.method !== 'POST') {
    return json({ ok: false, error: 'Method not allowed.' }, 405)
  }

  const origin = request.headers.get('Origin')
  if (!isAllowedOrigin(origin, request.url)) {
    return json({ ok: false, error: 'Origin not allowed.' }, 403)
  }

  const clientIp = request.headers.get('CF-Connecting-IP')
  if (env.CONTACT_RATE_LIMITER) {
    const { success } = await env.CONTACT_RATE_LIMITER.limit({ key: clientIp ?? 'unknown' })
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
    rawText = await request.text()
  } catch {
    return json({ ok: false, error: 'Unable to read request body.' }, 400)
  }

  if (rawText.length > MAX_BODY_BYTES) {
    return json({ ok: false, error: 'Payload too large.' }, 413)
  }

  let payload: ContactPayload
  try {
    payload = JSON.parse(rawText) as ContactPayload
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
    rawChannel in CHANNEL_SENDERS ? (rawChannel as ChannelKey) : 'hello'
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
  if (!env.SEND_EMAIL || !destination || !EMAIL_RE.test(destination)) {
    return json(
      {
        ok: false,
        error:
          'Direct email dispatch is not configured yet in this environment. Copy the @byhref.dev address or message via WhatsApp instead.',
      },
      503,
    )
  }

  const fullSubject = `[byhref/${channelKey}] ${subject}`
  const bodyText = [
    `New dispatch via byhref.dev Shipping Bin`,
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
    const emailMessage = new EmailMessage(channelInfo.address, destination, rawMime)
    await env.SEND_EMAIL.send(emailMessage)
    return json({ ok: true, channel: channelInfo.address }, 200)
  } catch {
    return json(
      {
        ok: false,
        error:
          'Unable to dispatch email right now. Please copy the @byhref.dev address or reach out via WhatsApp.',
      },
      502,
    )
  }
}

export default {
  async fetch(request: Request, env: WorkerEnv): Promise<Response> {
    const url = new URL(request.url)
    if (url.pathname === '/api/contact') {
      return handleContact(request, env)
    }
    return env.ASSETS.fetch(request)
  },
}
