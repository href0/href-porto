import { useEffect, useRef, useState } from 'react'
import { actualTime, seasonLandscape, seasonSoundtrack, seasonKeys, seasons, timeLabels, weatherLabels, type Season, type SeasonChoice, type Time, type Weather } from '../seasonal'
import { oneOf, usePreference } from '../hooks/usePreference'
import { ParticleCanvas } from './ParticleCanvas'

export function Atmosphere({ season, choice, onSeason, active }: { season: Season; choice: SeasonChoice; onSeason: (choice: SeasonChoice) => void; active: boolean }) {
  const [settings, setSettings] = useState(false)
  const [time, setTime] = usePreference<Time>('time', 'local', oneOf(['morning', 'day', 'evening', 'night', 'local']))
  const [clock, setClock] = useState(() => actualTime(time))
  const [weather, setWeather] = usePreference<Weather>('weather', 'seasonal', oneOf(['seasonal', 'clear', 'rain', 'snow']))
  const [motion, setMotion] = usePreference('motion', !window.matchMedia('(prefers-reduced-motion: reduce)').matches, (v): v is boolean => typeof v === 'boolean')
  const [volume, setVolume] = usePreference('volume', 35, (v): v is number => typeof v === 'number' && v >= 0 && v <= 100)
  const [playing, setPlaying] = useState(false)
  const [status, setStatus] = useState('')
  const audio = useRef<HTMLAudioElement>(null)
  const info = seasons[season]
  const currentTime = time === 'local' ? clock : time
  useEffect(() => {
    if (time !== 'local') return
    const timer = window.setInterval(() => setClock(actualTime('local')), 60_000)
    return () => window.clearInterval(timer)
  }, [time])
  useEffect(() => {
    const el = audio.current
    if (!el) return
    el.volume = volume / 100
  }, [volume])
  useEffect(() => {
    const el = audio.current
    if (!el) return
    if (!active || !playing) { el.pause(); return }
    el.play().catch(() => {
      setPlaying(false)
      setStatus('Track unavailable or playback blocked.')
    })
  }, [season, active, playing])
  function toggleAudio() {
    const el = audio.current
    if (!el) return
    if (playing) { el.pause(); setPlaying(false); return }
    setStatus('')
    el.play().then(() => setPlaying(true)).catch(() => setStatus('Track unavailable or playback blocked.'))
  }
  // Keep component mounted for preferences, but reset playback on route change.
  useEffect(() => {
    if (!active) setPlaying(false)
  }, [active])
  return <div className="scene-frame" hidden={!active} data-time={currentTime}>
    <div className="scene" aria-label="Seasonal pixel landscape">
      <img key={season} className="season-image" src={seasonLandscape(season)} alt={info.title + ' pixel art countryside with a cottage, river, orchard and distant mountains'} width={768} height={512} fetchPriority="high" />
      <div className="light-overlay" />
      <ParticleCanvas season={season} weather={weather} time={currentTime} active={motion && active && !window.matchMedia('(prefers-reduced-motion: reduce)').matches} />
      <div className="season-card"><span className="season-symbol" aria-hidden="true">{info.symbol}</span><div><strong>{info.title}</strong><small>{info.motto} · {choice === 'auto' ? 'Auto' : 'Manual'}</small></div></div>
      <span className="scene-time">{timeLabels[currentTime]}</span>
    </div>
    <div className="scene-toolbar">
      <div className="season-tabs" role="group" aria-label="Season"><button type="button" aria-pressed={choice === 'auto'} onClick={() => onSeason('auto')}>Auto</button>{seasonKeys.map(key => <button key={key} type="button" aria-pressed={choice === key} data-current={season === key ? 'true' : undefined} onClick={() => onSeason(key)}><span aria-hidden="true">{seasons[key].symbol}</span>{seasons[key].title}</button>)}</div>
      <button type="button" className="icon-button" aria-label="Atmosphere settings" aria-expanded={settings} aria-controls="atmosphere-settings" onClick={() => setSettings(!settings)}>☷</button>
    </div>
    <div className="atmosphere" id="atmosphere-settings" hidden={!settings}>
      <div className="atmosphere-group">
        <span className="atmosphere-label" id="season-time-label">Time of day</span>
        <div className="atmosphere-pills" role="group" aria-labelledby="season-time-label">
          {Object.entries(timeLabels).map(([v, label]) => (
            <button
              key={v}
              type="button"
              aria-pressed={time === v}
              onClick={() => {
                const next = v as Time
                setClock(actualTime(next))
                setTime(next)
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="atmosphere-group">
        <span className="atmosphere-label" id="season-weather-label">Weather</span>
        <div className="atmosphere-pills" role="group" aria-labelledby="season-weather-label">
          {Object.entries(weatherLabels).map(([v, label]) => (
            <button
              key={v}
              type="button"
              aria-pressed={weather === v}
              onClick={() => setWeather(v as Weather)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="atmosphere-group"><label htmlFor="season-volume">Music volume</label><input id="season-volume" type="range" min={0} max={100} value={volume} onChange={e => setVolume(Number(e.target.value))}/></div>
      <button className="small-button" type="button" aria-pressed={motion} onClick={() => setMotion(!motion)}>Animation {motion ? 'on' : 'off'}</button>
    </div>
    <div className="scene-caption">
      <div><span>{info.track}</span><small>Original seasonal soundtrack</small></div>
      <button className="audio-button" type="button" aria-pressed={playing} onClick={toggleAudio}><span aria-hidden="true">{playing ? 'Ⅱ' : '▶'}</span>{playing ? 'Pause music' : 'Play music'}</button>
      <audio ref={audio} src={seasonSoundtrack(season)} preload="none" loop />
      <span className="audio-status" role="status">{status}</span>
    </div>
  </div>
}
