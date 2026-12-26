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

function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return true
  try {
    const url = new URL(origin)
    if (url.hostname === 'byhref.dev' || url.hostname === 'www.byhref.dev') return true
    if (url.hostname.endsWith('.workers.dev')) return true
    if (url.hostname === 'localhost' || url.hostname === '127.0.0.1') return true
    return false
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
  if (!isAllowedOrigin(origin)) {
    return json({ ok: false, error: 'Origin not allowed.' }, 403)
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
