import { useState } from 'react'
import type { Town } from '../towns'
import { manifest, patrol, validateSpell } from '../scenarios'
import { LastSack } from './LastSack'

function Starwell() {
  const [port, edit] = useState('70000')
  const [checked, check] = useState(false)
  const valid = validateSpell(port)
  return <>
    <form onSubmit={event => {event.preventDefault(); check(true)}}>
      <label>Portal service · PORT
        <input inputMode="numeric" value={port} onChange={event => {edit(event.target.value); check(false)}} />
      </label>
      <div className="play">
        <button>Run preflight</button>
        <button type="button" onClick={() => {edit('8080'); check(false)}}>Use 8080</button>
      </div>
    </form>
    <output>{!checked ? 'Waiting for validation' : valid ? 'Passed · Portal online' : 'Blocked · Invalid PORT'}</output>
    <p>{!checked ? 'The academy starts a portal service on every release. Check its settings before startup.'
      : valid ? 'The release passed the automated check. A valid port number still needs to be free on the host.'
      : 'The startup check stopped this release. Enter a whole number from 1 to 65535 and run it again.'}</p>
  </>
}

function Tidewick() {
  const [attempts, send] = useState(0)
  const [guard, setGuard] = useState(false)
  const result = manifest(attempts, guard)
  return <>
    <small>Shipment TW-07 · {guard ? 'Duplicate check on' : 'Duplicate check off'}</small>
    <div className="stalls"><div>Queue<strong>{result.pending ? 1 : 0} pending</strong></div>
      <div>→</div><div>Dock<strong>{result.shipped} shipped</strong></div></div>
    <output>{attempts === 0 ? 'One delivery request' : result.pending ? 'Acknowledgment lost' : result.duplicates ? 'Duplicate shipment' : 'Repeat ignored'}</output>
    <p>{attempts === 0 ? 'The guild sends one crate to the docks. Deliver the message to the shipping worker.'
      : result.pending ? 'The crate shipped, but the queue never received confirmation. It will send the same request again.'
      : result.duplicates ? 'The dock shipped twice. Replay with a record of processed shipment IDs.'
      : 'The dock recognized TW-07 and acknowledged the retry without sending a second crate.'}</p>
    <div className="play"><button onClick={() => {
      if (attempts < 2) send(attempts + 1)
      else {setGuard(!guard); send(0)}
    }}>{['Deliver', 'Redeliver', guard ? 'Try unguarded' : 'Enable ID check'][attempts]}</button></div>
  </>
}

function Pinebough() {
  const [view, inspect] = useState('')
  const [repaired, repair] = useState(false)
  const [tick, advance] = useState(0)
  const [initial, capture] = useState(6)
  const {backlog, served} = patrol(tick, repaired, initial)
  return <>
    <small>Watchtower · Dispatch queue</small>
    <div className="play">
      <button aria-pressed={view === 'gate'} onClick={() => inspect('gate')}>Gate</button>
      <button aria-pressed={view === 'worker'} onClick={() => inspect('worker')}>Worker</button>
    </div>
    <output>{backlog} waiting · {view === 'gate' ? '2 arrivals/min' : view === 'worker' ? served + ' jobs/min capacity' : 'Alert'}</output>
    <p>{!view ? 'Scouts report late messages. Inspect incoming traffic and worker capacity to locate the bottleneck.'
      : view === 'gate' ? 'Traffic is steady. A healthy gate alone cannot tell you whether messages reach the archers.'
      : !repaired ? 'The worker stopped processing messages. Restart it and watch the backlog.'
      : backlog ? 'The worker can process four messages per minute. Two new ones arrive each minute. Watch the queue drain.'
      : 'The backlog is clear. New messages now keep up with demand.'}</p>
    <div className="play">{view === 'worker' && !repaired &&
      <button onClick={() => {capture(backlog); repair(true); advance(0)}}>Restart worker</button>}
      {backlog > 0 && <button onClick={() => advance(tick + 1)}>+1 minute</button>}</div>
  </>
}

export function Scenario({ town }: { town: Town }) {
  const [run, reset] = useState(0)
  if (town.id === 'crownmarket') return <LastSack town={town}/>
  return <section id="mill" tabIndex={-1}>
    <small>{town.name} · {town.specialty} simulation</small>
    <h2>{town.quest}</h2>
    <div className="ledger" key={run}>
      {town.id === 'starwell' ? <Starwell/> : town.id === 'tidewick' ? <Tidewick/> : <Pinebough/>}
    </div>
    <div className="play"><button onClick={() => reset(run + 1)}>Reset</button></div>
    <a href={'#' + town.project}>{town.link} ↓</a>
  </section>
}
