import { useEffect, useState } from 'react'
import { ArrowDown, ArrowUpRight, Download, Plus, Shield } from 'lucide-react'
import { PixelAvatar, SeasonPixelIcon } from './components/PixelSprites'
import { SeasonDiorama } from './components/SeasonDiorama'
import { chambers, chapters, projects, seasons, type SeasonId } from './content'
import profile from './profile.json'

const cv = '/cv-hermansyah-efendi.pdf'
const email = 'mailto:' + profile.email

function initialSeason(): SeasonId {
  try {
    const saved = localStorage.getItem('field-season')
    if (saved) return seasons.find(s => s === saved) ?? 'spring'
  } catch { /* Storage is optional. */ }
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'winter' : 'spring'
}

function followLink() {
  const params = new URLSearchParams(location.search)
  const id = location.hash.slice(1) || params.get('quest') || params.get('job') || params.get('tab')
  if (!id) return
  const target = document.getElementById(id) ?? document.getElementById('quests')
  if (target instanceof HTMLDetailsElement) target.open = true
  target?.scrollIntoView()
  target?.focus({ preventScroll: true })
}

function Village({ season }: { season: SeasonId }) {
  const [selected, select] = useState<(typeof chambers)[number]>(chambers[0])
  const [surge, setSurge] = useState(false)
  const [paused, setPaused] = useState(false)
  const [id, , title, normal, drill, project] = selected
  const related = projects.find(item => item.id === project)!
  return (
    <div className={paused ? 'world paused' : 'world'}>
      <div className="legend">
        <span>Village map / {season}</span>
        <button onClick={() => setPaused(!paused)}>{paused ? 'Resume' : 'Pause'} motion</button>
      </div>
      <SeasonDiorama season={season} activeChapter="status" selectedUndergroundId={id}
        siegeMode={surge} onSelectChapter={chapter => { location.hash = chapter }}
        onInspectUnderground={key => select(chambers.find(row => row[0] === key)!)}
        onToggleSiege={() => setSurge(!surge)} />
      <div className="controls">
        {chambers.map(row => <button key={row[0]} aria-pressed={id === row[0]}
          onClick={() => select(row)}>{row[1]}</button>)}
        <button aria-pressed={surge} onClick={() => setSurge(!surge)}>
          <Shield size={15}/> Siege drill
        </button>
      </div>
      <div className="story" aria-live="polite">
        <b>{title}</b> <small>{surge ? 'Surge' : 'Normal'} · Simulation</small>
        <p>{surge ? drill : normal}</p>
        <a href={"#" + project} onClick={() => { if (location.hash === "#" + project) followLink() }}>{related.title}<ArrowUpRight size={15} aria-hidden="true"/></a>
      </div>
    </div>
  )
}

export default function App() {
  const [season, setSeason] = useState(initialSeason)
  useEffect(() => {
    document.documentElement.dataset.season = season
    try { localStorage.setItem('field-season', season) } catch { /* Private browsing */ }
  }, [season])
  useEffect(() => {
    followLink()
    window.addEventListener('hashchange', followLink)
    return () => window.removeEventListener('hashchange', followLink)
  }, [])
  return (
    <>
      <a className="skip" href="#quests">Skip to projects</a>
      <header>
        <a href="#status" className="brand"><PixelAvatar season={season} className="w-10"/>byhref</a>
        <nav aria-label="Portfolio">
          {Object.entries(chapters).slice(1).map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}
        </nav>
        <div className="seasons" role="group" aria-label="Season">
          {seasons.map(s => <button key={s} title={s} aria-label={s} aria-pressed={s === season}
            onClick={() => setSeason(s)}><SeasonPixelIcon season={s} className="w-5"/></button>)}
        </div>
      </header>
      <main>
        <section className="hero" id="status" tabIndex={-1}>
          <div>
            <small>Field notes &nbsp; / &nbsp; Jakarta, ID</small>
            <h1>Hermansyah <br/>Efendi<span>.</span></h1>
            <h2>{profile.role}</h2>
            <p>{profile.intro}</p>
            <div className="actions">
              <a className="primary" href="#quests">View projects <ArrowDown size={17}/></a>
              <a href={cv} download>Download CV <Download size={16}/></a>
            </div>
          </div>
          <Village season={season}/>
        </section>
        <section id="quests" className="spread" tabIndex={-1}>
          <div><small>01 / Quest board</small><h2>Selected projects</h2>
            <p>Open a project to see what I built and the trade-offs behind it.</p></div>
          <div>
            {projects.map(item => <details key={item.id} id={item.id} tabIndex={-1}>
              <summary><span><small>{item.tag}</small>{item.title}</span><Plus size={22}/></summary>
              <p>{item.problem}</p><p>{item.work}</p>
              <blockquote>{item.note}</blockquote>
              <div className="links">
                {item.repo && <a href={'https://github.com/href0/' + item.repo}>Source code<ArrowUpRight size={15} aria-hidden="true"/></a>}
                {item.id === 'envx' && <a href="https://www.npmjs.com/package/@href00/envx">npm<ArrowUpRight size={15} aria-hidden="true"/></a>}
                <a href={'#' + item.id}>Permalink</a>
              </div>
            </details>)}
          </div>
        </section>
        <section id="jobs" className="spread" tabIndex={-1}>
          <div><small>02 / Job tree</small><h2>Experience</h2>
            <p>I started in hospital IT support. I still think about the person waiting on the other side of a slow screen.</p></div>
          <ol>{profile.jobs.map(([id, dates, role, company, detail]) =>
            <li key={id} id={id} tabIndex={-1}><small>{dates}</small><h3>{role}</h3><b>{company}</b><p>{detail}</p></li>)}</ol>
        </section>
        <section id="rucksack" className="spread" tabIndex={-1}>
          <div><small>03 / Rucksack</small><h2>Skills</h2></div>
          <div>{profile.skills.map(([group, tools]) => <div className="skill" key={group}><b>{group}</b><p>{tools}</p></div>)}</div>
        </section>
        <section id="shipping" className="spread" tabIndex={-1}>
          <div><small>04 / Contact</small><h2>Get in touch</h2></div>
          <div><p>Working on a backend problem or hiring for your team? Tell me what you’re building and where you need help.</p>
            <a className="mail" href={email}>{profile.email} <ArrowUpRight/></a>
            <div className="links"><a href="https://github.com/href0">GitHub<ArrowUpRight size={15} aria-hidden="true"/></a>
              <a href="https://www.linkedin.com/in/href0">LinkedIn<ArrowUpRight size={15} aria-hidden="true"/></a><a href={cv}>Read CV</a></div>
          </div>
        </section>
      </main>
      <footer><span>Off duty, I play position five in Dota 2. I like keeping the team in the fight.</span><a href="#status">Back to top</a></footer>
    </>
  )
}
