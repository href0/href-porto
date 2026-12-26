import { useCallback, useEffect, useRef, useState } from 'react'
import { experience, profile } from './content'
import { GuildCard } from './components/GuildCard'
import { Codex, LoadedSlot, Mail, SaveFiles, Workshop } from './components/Views'
import { slots } from './slots'

const tabs = [['saves', 'Save files'], ['workshop', 'Workshop'], ['codex', 'Codex'], ['mail', 'Mail']] as const
const isView = (v: string) => tabs.some(([id]) => id === v) || /^slot-[1-9]$/.test(v) && Number(v.slice(5)) <= slots.length
const fromHash = () => { const h = location.hash.slice(1); return isView(h) ? h : 'saves' }
const titleFor = (v: string) => (tabs.find(([id]) => id === v)?.[1] ?? `Slot ${v.slice(5)}`)

export default function App() {
  const [view, setView] = useState(fromHash)
  const viewRef = useRef<HTMLDivElement>(null)
  const moved = useRef(false)
  const current = experience.find((e) => e.current) ?? experience[0]

  const go = useCallback((v: string) => {
    moved.current = true
    setView(isView(v) ? v : 'saves')
  }, [])

  useEffect(() => {
    document.title = `${profile.name} · ${titleFor(view)}`
    try { history.replaceState(null, '', `#${view}`) } catch { /* hash routing is optional */ }
    if (!moved.current) return
    const el = viewRef.current
    const target = el?.querySelector<HTMLElement>(view === 'saves' ? '[data-slot]' : 'h2')
    target?.focus({ preventScroll: view === 'saves' })
    if (view.startsWith('slot') && innerWidth < 860) el?.scrollIntoView({ block: 'start' })
  }, [view])

  useEffect(() => {
    const onHash = () => setView(fromHash())
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === 'Escape' && view !== 'saves') { go('saves'); return }
      if (view !== 'saves') return
      if (e.key === 'Enter' && (document.activeElement === document.body || !document.activeElement)) { e.preventDefault(); go('slot-1'); return }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        const list = [...(viewRef.current?.querySelectorAll<HTMLElement>('[data-slot]') ?? [])]
        if (!list.length) return
        const i = list.indexOf(document.activeElement as HTMLElement)
        const n = i < 0 ? 0 : (i + (e.key === 'ArrowDown' ? 1 : -1) + list.length) % list.length
        list[n].focus(); e.preventDefault()
      }
    }
    addEventListener('hashchange', onHash)
    addEventListener('keydown', onKey)
    return () => { removeEventListener('hashchange', onHash); removeEventListener('keydown', onKey) }
  }, [view, go])

  const tab = view.startsWith('slot') ? 'saves' : view
  const onTabKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    const list = [...e.currentTarget.querySelectorAll<HTMLButtonElement>('[role=tab]')]
    const i = list.indexOf(document.activeElement as HTMLButtonElement)
    list[(i + (e.key === 'ArrowRight' ? 1 : -1) + list.length) % list.length]?.focus()
    e.preventDefault()
  }

  return (
    <div className="app">
      <GuildCard onMail={() => go('mail')} guild={current.company} quest={current.project} arms={['Node.js', 'PostgreSQL', 'RabbitMQ', 'Redis']} />
      <main className="screen">
        <div className="tabs" role="tablist" aria-label="Sections" onKeyDown={onTabKey}>
          {tabs.map(([id, label]) => (
            <button key={id} className="tab" role="tab" type="button" aria-selected={tab === id} aria-controls="view" onClick={() => go(id)}>{label}</button>
          ))}
        </div>
        <div className="view fade" id="view" ref={viewRef} key={view} role="tabpanel" aria-live="polite">
          {view === 'saves' && <SaveFiles go={go} />}
          {view.startsWith('slot') && <LoadedSlot index={Number(view.slice(5)) - 1} go={go} />}
          {view === 'workshop' && <Workshop />}
          {view === 'codex' && <Codex />}
          {view === 'mail' && <Mail />}
        </div>
      </main>
      <div className="bar">
        <span><kbd>↑</kbd> <kbd>↓</kbd> choose · <kbd>Enter</kbd> load · <kbd>Esc</kbd> back</span>
        <span>byhref · {profile.location}</span>
      </div>
    </div>
  )
}
