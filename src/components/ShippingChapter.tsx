import { useState, type FormEvent } from 'react'
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  MessageCircle,
  ScrollText,
  Send,
} from 'lucide-react'
import {
  CONTACT_CHANNELS,
  offDutyGames,
  profile,
  type ContactChannelId,
} from '../content'
import { ChapterPixelIcon } from './PixelSprites'
import { TurnstileBox } from './TurnstileBox'
import { TURNSTILE_SITE_KEY } from '../lib/turnstile'

type ShippingChapterProps = {
  copyStatus: string
  onCopyEmail: () => void
  onDispatchSuccess?: () => void
}

type FieldErrors = Partial<Record<'name' | 'replyTo' | 'subject' | 'message', string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function ShippingChapter({
  copyStatus,
  onCopyEmail,
  onDispatchSuccess,
}: ShippingChapterProps) {
  const [channel, setChannel] = useState<ContactChannelId>('hello')
  const [name, setName] = useState('')
  const [replyTo, setReplyTo] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('') // Honeypot field
  const [errors, setErrors] = useState<FieldErrors>({})
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')
  const [channelCopied, setChannelCopied] = useState('')
  const [turnstileToken, setTurnstileToken] = useState('')
  const [turnstileReset, setTurnstileReset] = useState(0)

  const activeChannel =
    CONTACT_CHANNELS.find((item) => item.id === channel) ?? CONTACT_CHANNELS[0]

  function validate(): FieldErrors {
    const next: FieldErrors = {}
    if (name.trim().length < 2) next.name = 'Please enter your name (at least 2 characters).'
    if (!EMAIL_RE.test(replyTo.trim())) next.replyTo = 'Please enter a valid email address so I can reply.'
    if (subject.trim().length < 3) next.subject = 'Please enter a short subject (at least 3 characters).'
    if (message.trim().length < 10) next.message = 'Please write at least 10 characters in your message.'
    return next
  }

  async function copySelectedAddress() {
    try {
      await navigator.clipboard.writeText(activeChannel.address)
      setChannelCopied(`${activeChannel.address} copied.`)
      window.setTimeout(() => setChannelCopied(''), 3000)
    } catch {
      onCopyEmail()
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setSubmitState('error')
      setFeedback('Please fix the highlighted fields before sending.')
      return
    }
    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setSubmitState('error')
      setFeedback('Please complete the quick human check above the send button.')
      return
    }

    setSubmitState('submitting')
    setFeedback('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          channel,
          name: name.trim(),
          replyTo: replyTo.trim(),
          subject: subject.trim(),
          message: message.trim(),
          website,
          turnstileToken,
        }),
      })

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean
        channel?: string
        error?: string
        fieldErrors?: FieldErrors
      } | null

      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors) setErrors(data.fieldErrors)
        setTurnstileReset((n) => n + 1)
        setSubmitState('error')
        setFeedback(
          data?.error ??
            `Unable to send right now. You can copy ${activeChannel.address} or reach out via WhatsApp.`,
        )
        return
      }

      setSubmitState('success')
      setFeedback(`Shipped to ${data.channel ?? activeChannel.address}. Thanks for writing.`)
      setTurnstileReset((n) => n + 1)
      setName('')
      setReplyTo('')
      setSubject('')
      setMessage('')
      setErrors({})
      onDispatchSuccess?.()
    } catch {
      setSubmitState('error')
      setFeedback(
        `Network unavailable for direct dispatch. Copy ${activeChannel.address} or send a WhatsApp message instead.`,
      )
    }
  }

  return (
    <div className="space-y-6">
      {/* Chapter Header */}
      <div className="border-b-2 border-rule pb-4">
        <p className="font-pixel text-xs uppercase text-accent">
          CHAPTER V · SHIPPING BIN &amp; TAVERN
        </p>
        <h2 className="mt-1.5 text-2xl font-bold text-ink">
          Leave it in the shipping bin. It goes straight to my inbox.
        </h2>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-secondary">
          Choose the mailbox that fits, write a few lines, and it lands in my inbox without
          opening your mail app. WhatsApp works too if that is easier.
        </p>
      </div>

      {/* Main Direct Dispatch Form + Mailbox Selector */}
      <div className="rpg-slot p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-rule pb-4">
          <div className="flex items-center gap-3">
            <div className="rounded-pixel border-2 border-rule-strong bg-surface p-2">
              <ChapterPixelIcon chapter="shipping" className="h-8 w-8" />
            </div>
            <div>
              <p className="font-pixel text-xs uppercase text-accent2">DIRECT DISPATCH FORM</p>
              <p className="mt-0.5 text-sm font-semibold text-ink">
                Routing to <span className="font-mono text-accent">{activeChannel.address}</span>
              </p>
              <p className="text-xs text-muted">{activeChannel.purpose}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={copySelectedAddress}
            className="rpg-btn inline-flex min-h-[38px] items-center gap-1.5 bg-surface px-3 font-mono text-xs font-semibold text-ink hover:border-accent hover:text-accent"
          >
            {channelCopied ? (
              <Check size={14} aria-hidden="true" className="text-status" />
            ) : (
              <Copy size={14} aria-hidden="true" />
            )}
            <span>{channelCopied ? 'Copied' : `Copy ${activeChannel.address}`}</span>
          </button>
        </div>

        {/* Channel / Mailbox Picker */}
        <div className="mt-4">
          <p className="font-mono text-xs font-medium text-muted">Select mailbox topic:</p>
          <div
            role="group"
            aria-label="Choose recipient mailbox"
            className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4"
          >
            {CONTACT_CHANNELS.map((item) => {
              const active = item.id === channel
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setChannel(item.id)}
                  className={`flex min-h-[48px] flex-col items-start justify-center rounded-pixel border-2 px-3 py-1.5 text-left transition-colors ${
                    active
                      ? 'border-accent bg-accent-solid text-accent-ink'
                      : 'border-rule bg-surface text-ink hover:border-accent'
                  }`}
                >
                  <span className="font-pixel text-xs">{item.label}</span>
                  <span
                    className={`truncate font-mono text-xs ${
                      active ? 'opacity-90' : 'text-muted'
                    }`}
                  >
                    {item.address.split('@')[0]}@
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Accessible Form */}
        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          {/* Anti-spam honeypot */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label htmlFor="contact-website">Leave blank</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(event) => setWebsite(event.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="block font-mono text-xs font-semibold text-ink">
                Name <span className="text-accent2">*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(event) => {
                  setName(event.target.value)
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
                }}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                placeholder="Your name"
                className="mt-1.5 h-11 w-full rounded-pixel border-2 border-rule-strong bg-surface px-3 text-base text-ink placeholder:text-muted focus-visible:border-accent"
              />
              {errors.name && (
                <p id="contact-name-error" className="mt-1 font-mono text-xs text-accent2">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-email" className="block font-mono text-xs font-semibold text-ink">
                Your Email (for reply) <span className="text-accent2">*</span>
              </label>
              <input
                id="contact-email"
                name="replyTo"
                type="email"
                required
                autoComplete="email"
                value={replyTo}
                onChange={(event) => {
                  setReplyTo(event.target.value)
                  if (errors.replyTo) setErrors((prev) => ({ ...prev, replyTo: undefined }))
                }}
                aria-invalid={Boolean(errors.replyTo)}
                aria-describedby={errors.replyTo ? 'contact-email-error' : undefined}
                placeholder="you@company.com"
                className="mt-1.5 h-11 w-full rounded-pixel border-2 border-rule-strong bg-surface px-3 text-base text-ink placeholder:text-muted focus-visible:border-accent"
              />
              {errors.replyTo && (
                <p id="contact-email-error" className="mt-1 font-mono text-xs text-accent2">
                  {errors.replyTo}
                </p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className="block font-mono text-xs font-semibold text-ink">
              Subject / Title <span className="text-accent2">*</span>
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              required
              value={subject}
              onChange={(event) => {
                setSubject(event.target.value)
                if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }))
              }}
              aria-invalid={Boolean(errors.subject)}
              aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
              placeholder="Backend opportunity, system integration, or hello..."
              className="mt-1.5 h-11 w-full rounded-pixel border-2 border-rule-strong bg-surface px-3 text-base text-ink placeholder:text-muted focus-visible:border-accent"
            />
            {errors.subject && (
              <p id="contact-subject-error" className="mt-1 font-mono text-xs text-accent2">
                {errors.subject}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-message" className="block font-mono text-xs font-semibold text-ink">
              Message <span className="text-accent2">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              required
              rows={4}
              value={message}
              onChange={(event) => {
                setMessage(event.target.value)
                if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }))
              }}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              placeholder="Share the context, scope, or question you have in mind..."
              className="mt-1.5 w-full rounded-pixel border-2 border-rule-strong bg-surface p-3 text-base text-ink placeholder:text-muted focus-visible:border-accent"
            />
            {errors.message && (
              <p id="contact-message-error" className="mt-1 font-mono text-xs text-accent2">
                {errors.message}
              </p>
            )}
          </div>

          <TurnstileBox onToken={setTurnstileToken} resetKey={turnstileReset} />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="submit"
              disabled={submitState === 'submitting'}
              className="rpg-btn-primary inline-flex min-h-[46px] items-center justify-center gap-2 px-5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitState === 'submitting' ? (
                <>
                  <Loader2 size={16} aria-hidden="true" className="animate-spin" />
                  <span>Dispatching...</span>
                </>
              ) : (
                <>
                  <Send size={15} aria-hidden="true" />
                  <span>Send to {activeChannel.address}</span>
                </>
              )}
            </button>

            <span className="font-mono text-xs text-muted">
              {profile.location} · {profile.timezone}
            </span>
          </div>

          {(feedback || copyStatus || channelCopied) && (
            <div
              role={submitState === 'error' ? 'alert' : 'status'}
              aria-live="polite"
              className={`flex flex-wrap items-center justify-between gap-2 rounded-pixel border px-3 py-2 font-mono text-xs ${
                submitState === 'error'
                  ? 'border-accent2/50 bg-accent2/10 text-accent2'
                  : 'border-status/50 bg-status/10 text-status'
              }`}
            >
              <span>{feedback || channelCopied || copyStatus}</span>
              {submitState === 'success' && (
                <svg
                  viewBox="0 0 64 22"
                  aria-hidden="true"
                  shapeRendering="crispEdges"
                  className="pixel-crisp h-6 w-[70px] overflow-visible"
                >
                  {/* Crate leaves the bin and is carried off */}
                  <g className="ship-crate">
                    <rect x="6" y="6" width="8" height="7" fill="#B45309" />
                    <rect x="6" y="9" width="8" height="1" fill="#78350F" />
                  </g>
                  {/* Wooden shipping bin */}
                  <rect x="2" y="12" width="18" height="9" fill="#92400E" />
                  <rect x="3" y="13" width="16" height="2" fill="#B45309" />
                  <rect x="9" y="16" width="4" height="2" fill="#FDE047" />
                  {/* Lid swings shut */}
                  <rect className="ship-lid" x="2" y="10" width="18" height="2" fill="#78350F" />
                </svg>
              )}
              {submitState === 'success' && (
                <span className="animate-stamp inline-flex items-center gap-1 rounded-pixel border-2 border-status bg-surface px-2 py-0.5 font-pixel text-[11px] uppercase text-status">
                  <Check size={12} aria-hidden="true" />
                  SEALED &amp; DISPATCHED
                </span>
              )}
            </div>
          )}
        </form>
      </div>

      {/* Direct Channels & Documents Strip */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <a
          href={profile.whatsapp}
          target="_blank"
          rel="noreferrer"
          className="rpg-btn flex min-h-[52px] items-center justify-between bg-surface px-3.5 text-xs font-semibold text-ink hover:border-accent hover:text-accent"
        >
          <span className="inline-flex items-center gap-2">
            <MessageCircle size={15} aria-hidden="true" className="shrink-0 text-status" />
            <span>WhatsApp</span>
          </span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>

        <a
          href={profile.resume}
          target="_blank"
          rel="noreferrer"
          className="rpg-btn flex min-h-[52px] items-center justify-between bg-surface px-3.5 text-xs font-semibold text-ink hover:border-accent hover:text-accent"
        >
          <span className="inline-flex items-center gap-2">
            <ScrollText size={15} aria-hidden="true" className="shrink-0 text-accent" />
            <span>CV (PDF)</span>
          </span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>

        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className="rpg-btn flex min-h-[52px] items-center justify-between bg-surface px-3.5 text-xs font-semibold text-ink hover:border-accent hover:text-accent"
        >
          <span className="inline-flex items-center gap-2">
            <Github size={15} aria-hidden="true" className="shrink-0 text-accent" />
            <span>GitHub</span>
          </span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>

        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          className="rpg-btn flex min-h-[52px] items-center justify-between bg-surface px-3.5 text-xs font-semibold text-ink hover:border-accent hover:text-accent"
        >
          <span className="inline-flex items-center gap-2">
            <Linkedin size={15} aria-hidden="true" className="shrink-0 text-accent" />
            <span>LinkedIn</span>
          </span>
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>

      {/* Off-Duty Gaming Notes */}
      <div className="border-t-2 border-rule pt-5">
        <p className="font-pixel text-xs uppercase text-muted">
          OFF-DUTY TAVERN · WHY THIS ALMANAC FEELS THIS WAY
        </p>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {offDutyGames.map((game) => (
            <article key={game.title} className="rpg-slot p-4">
              <p className="font-mono text-xs text-accent2">{game.role}</p>
              <h3 className="mt-1 text-sm font-bold text-ink">{game.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-secondary">{game.lesson}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
