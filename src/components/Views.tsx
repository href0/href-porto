import { useState } from 'react'
import { profile, projects, stack } from '../content'
import { playTime, periodEnd } from '../presentation'
import { slots } from '../slots'
import { Chips, ExtLink } from './Chips'
import { Flow } from './Flow'
import { PixelIcon } from './Pixel'

type Go = (view: string) => void

export function SaveFiles({ go }: { go: Go }) {
  return (
    <>
      <h2>Select a save file</h2>
      <p className="lead">Five saves, one for each job since 2019. The top one is still being played.</p>
      <ul className="slots">
        {slots.map((s, i) => (
          <li key={s.company}>
            <button className={s.current ? 'slot now' : 'slot'} type="button" data-slot onClick={() => go(`slot-${i + 1}`)}>
              <PixelIcon name={s.icon} />
              <span>
                <span className="t">Slot {i + 1} · {s.short}</span>
                <span className="s">{s.role} · {s.project}</span>
              </span>
              <span className="r" title="Time in this role">
                <b>{s.current ? 'Continue ▶' : periodEnd(s.period)}</b>Play {playTime(s.period)}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}

export function LoadedSlot({ index, go }: { index: number; go: Go }) {
  const s = slots[index]
  return (
    <div className="loaded">
      <div className="top">
        <PixelIcon name={s.icon} />
        <div>
          <h2 tabIndex={-1}>Slot {index + 1} loaded</h2>
          <div className="meta">{s.role} · {s.company}</div>
        </div>
      </div>
      <div className="facts">
        <div><small>Period</small><b>{s.period}</b></div>
        <div><small>Location</small><b>{s.project}</b></div>
        <div><small>Play time (in role)</small><b>{playTime(s.period)}</b></div>
      </div>
      <h3>What I built</h3>
      <ul>{s.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
      <h3>{s.flowTitle}</h3>
      <Flow columns={s.flow} />
      <p className="note">Conceptual flow, not production topology.</p>
      <h3>Stack</h3>
      <Chips items={s.tech} />
      <button className="b backbtn" type="button" onClick={() => go('saves')}>◀ Back to save files</button>
    </div>
  )
}

export function Workshop() {
  const builds = projects.filter((p) => p.category === 'Open source')
  return (
    <>
      <h2 tabIndex={-1}>Workshop</h2>
      <p className="lead">Open source tools I made and published.</p>
      {builds.map((b) => (
        <div className="build" key={b.id}>
          <h3>{b.name}</h3>
          <p>{b.description}</p>
          <ul>{b.contributions.map((c) => <li key={c}>{c}</li>)}</ul>
          <Chips items={b.stack} />
          <div className="btns" style={{ marginTop: 12 }}>
            {b.links?.map((l) => <ExtLink key={l.url} href={l.url}>{l.label}</ExtLink>)}
          </div>
        </div>
      ))}
      <h3>Full stack list</h3>
      {stack.map((g) => <p key={g.label} className="stackrow"><b>{g.label}:</b> {g.items.join(', ')}</p>)}
    </>
  )
}

export function Codex() {
  return (
    <>
      <h2 tabIndex={-1}>Codex of systems</h2>
      <p className="lead">Most of my work is internal, so here is how the data moves, without the private parts.</p>
      {slots.slice(0, 4).map((s) => (
        <div key={s.company}>
          <h3>{s.flowTitle}</h3>
          <p className="note">{s.short} · {s.project}</p>
          <Flow columns={s.flow} />
        </div>
      ))}
      <p className="note" style={{ marginTop: 14 }}>Conceptual flows, not production topology.</p>
    </>
  )
}

export function Mail() {
  const [msg, setMsg] = useState('')
  const rows: [string, string, string][] = [
    ['Email', profile.email, `mailto:${profile.email}`],
    ['GitHub', 'github.com/href0', profile.github],
    ['LinkedIn', 'linkedin.com/in/href0', profile.linkedin],
    ['Résumé', 'PDF on OneDrive', profile.resume],
  ]
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setMsg(`Copied: ${profile.email}`) }
    catch { setMsg(`Copy is blocked here. The address is ${profile.email}`) }
  }
  return (
    <div className="mail">
      <h2 tabIndex={-1}>Mail</h2>
      <p className="lead">For roles, collaboration or a question about a system.</p>
      {rows.map(([a, b, u]) => (
        <a key={a} className="row" href={u} target="_blank" rel="noopener noreferrer"><b>{a}</b><span>{b}</span></a>
      ))}
      <p style={{ marginTop: 16 }}><button className="b" type="button" onClick={copy}>Copy email address</button></p>
      <p className="note" role="status">{msg}</p>
    </div>
  )
}
