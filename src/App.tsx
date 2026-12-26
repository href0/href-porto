import { initialTown, towns, type Town } from './towns'
import { useEffect, useState, type CSSProperties } from 'react'
import { ArrowDown, ArrowUpRight, Download, Plus } from 'lucide-react'
import { Scenario } from './components/Scenario'
import { chapters, projects } from './content'
import profile from './profile.json'

const cv = '/cv-hermansyah-efendi.pdf'
const email = 'mailto:' + profile.email

function followLink() {
  const params = new URLSearchParams(location.search)
  const id = location.hash.slice(1) || params.get('quest') || params.get('job') || params.get('tab')
  if (!id) return
  const target = document.getElementById(id) ?? document.getElementById('quests')
  if (target instanceof HTMLDetailsElement) target.open = true
  target?.scrollIntoView()
  target?.focus({ preventScroll: true })
}

export default function App() {
  const [town, setTown] = useState<Town>(initialTown)
  function travel(destination: Town) {
    setTown(destination)
    try { localStorage.setItem('byhref-town', destination.id) } catch { /* Storage is optional. */ }
  }

  useEffect(() => {
    followLink()
    window.addEventListener('hashchange', followLink)
    return () => window.removeEventListener('hashchange', followLink)
  }, [])
  return (
    <>
      <a className="skip" href="#quests">Skip to projects</a>
      <main>
        <section className="surface" style={{ '--sky': town.sky } as CSSProperties} id="status" tabIndex={-1}>
          <header>
            <a href="#status" className="brand"><img width="28" height="28" src="/favicon.svg" alt=""/>byhref</a>
            <nav aria-label="Portfolio">
              {Object.entries(chapters).slice(1).map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}
            </nav>
            <a className="cv" href={cv} download>Download CV <Download size={15}/></a>
          </header>
          <div className="identity">
            <small>Jakarta, Indonesia</small>
            <h1>{profile.name}</h1>
            <p>{profile.role}</p>
          </div>
          <div className="land">
            <img src={'/' + town.id + '.webp'} fetchPriority="high" alt={town.scene}/>
            <a className="marker" href="#mill" aria-label={town.marker + '. Play ' + town.quest + ' in ' + town.name}><span>{town.marker}</span></a>
          </div>
          <div className="waypoint">
            <a className="descend" href="#mill">Play {town.quest} <ArrowDown size={16}/></a>
            <div className="destination" aria-live="polite">{town.name} · {town.specialty}</div>
            <div className="routes" role="group" aria-label="Travel to another town">
              {towns.map(destination => (
                <button key={destination.id} title={destination.title + " · " + destination.specialty} aria-pressed={town.id === destination.id}
                  onClick={() => travel(destination)}>
                  <destination.icon size={17} aria-hidden="true"/>{destination.name}
                </button>
              ))}
            </div>
          </div>
        </section>
        <Scenario key={town.id} town={town}/>
        <div className="journal">
        <section id="quests" className="spread" tabIndex={-1}>
          <div><small>01 / Quest board</small><h2>Selected projects</h2>
            <p>From warehouse transfers to payment APIs, these are the systems I’ve worked on.</p></div>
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
        </div>
      </main>
      <footer><span>Off duty, I play position five in Dota 2. I like keeping the team in the fight.</span><a href="#status">Back to top</a></footer>
    </>
  )
}
