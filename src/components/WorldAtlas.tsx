import { useState } from 'react'
import { ArrowDownRight, ArrowRight, MapPin, Moon, Pause, Play, Sun } from 'lucide-react'
import { locations, seasons } from '../world'
import type { Lighting, Season } from '../world'

type Props = { season: Season; setSeason: (s: Season) => void; lighting: Lighting; setLighting: (l: Lighting) => void; motion: boolean; toggleMotion: () => void }
const particles = Array.from({ length: 18 }, (_, i) => ({ left: (i * 41 + 9) % 99, delay: -((i * 2.31) % 13), duration: 9 + i % 6, top: (i * 19) % 65 }))

export function WorldAtlas({ season, setSeason, lighting, setLighting, motion, toggleMotion }: Props) {
  const [selected, select] = useState(0)
  const place = locations[selected]
  const atmosphere = seasons.find(s => s.id === season)!
  return <section id="atlas" className="atlas" tabIndex={-1} aria-labelledby="atlas-title">
    <div className="atlas-bar">
      <div className="atlas-name"><MapPin size={17} aria-hidden="true"/><h2 id="atlas-title">The village atlas</h2></div>
      <div className="world-controls">
        <div className="seasons" role="group" aria-label="Season">
          {seasons.map(s => <button key={s.id} aria-pressed={season === s.id} onClick={() => setSeason(s.id)}><span aria-hidden="true">{s.symbol}</span>{s.name}</button>)}
        </div>
        <div className="sky-controls" role="group" aria-label="Atmosphere">
          <button aria-pressed={lighting === 'night'} onClick={() => setLighting(lighting === 'day' ? 'night' : 'day')} title="Toggle day or night" aria-label={lighting === 'day' ? 'Switch to night' : 'Switch to day'}>{lighting === 'day' ? <Sun size={18}/> : <Moon size={18}/>}</button>
          <button onClick={toggleMotion} aria-pressed={!motion} aria-label={motion ? 'Pause ambient animation' : 'Resume ambient animation'} title={motion ? 'Pause animation' : 'Resume animation'}>{motion ? <Pause size={17}/> : <Play size={17}/>}</button>
        </div>
      </div>
    </div>
    <div className="world" data-lighting={lighting} data-motion={motion ? 'on' : 'off'}>
      <img className="world-image" src="/village.webp" alt="An illustrated village with rice terraces, a central granary, a market and a watermill; underground pipes connect the working systems." width="1536" height="1024" fetchPriority="high"/>
      <img className="surface-image" src="/village.webp" alt="" aria-hidden="true" width="1536" height="1024"/>
      <div className="weather" aria-hidden="true">
        {particles.map((p,i) => <i key={i} style={{ left: p.left + '%', top: p.top + '%', animationDelay: p.delay + 's', animationDuration: p.duration + 's' }}/>)}
      </div>
      <div className="night-lights" aria-hidden="true"/>
      <div className="scene-meta"><span>{atmosphere.symbol} {atmosphere.name} / {lighting}</span><span>{atmosphere.mood}</span></div>
      {locations.map((l,i) => <button key={l.id} style={{ left: l.x + '%', top: l.y + '%' }} className="hotspot" aria-label={l.title + ': ' + l.topic} aria-pressed={selected === i} onClick={() => select(i)}><span className="hotspot-dot">{i+1}</span><span className="hotspot-label">{l.title}</span></button>)}
      <div className="ground-label" aria-hidden="true">SURFACE <span/> BELOW</div>
    </div>
    <div className="atlas-console">
      <div className="atlas-index" role="group" aria-label="Atlas locations">
        {locations.map((l,i) => <button key={l.id} aria-pressed={selected === i} onClick={() => select(i)}><span className="index-num">0{i+1}</span>{l.title}<ArrowDownRight size={15} aria-hidden="true"/></button>)}
      </div>
      <div className="atlas-reading" aria-live="polite" key={place.id}>
        <div><small>{place.topic}</small><h3>{place.title}</h3><p>{place.description}</p></div>
        <a className="action-link" href={'#' + place.target}>{place.action}<ArrowRight size={18} aria-hidden="true"/></a>
      </div>
    </div>
  </section>
}
