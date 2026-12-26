import { useEffect } from 'react'
import { ArrowDown, ArrowUpRight, Download, Plus } from 'lucide-react'
import { LastSack } from './components/LastSack'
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
  useEffect(() => {
    followLink()
    window.addEventListener('hashchange', followLink)
    return () => window.removeEventListener('hashchange', followLink)
  }, [])
  return (
    <>
      <a className="skip" href="#quests">Skip to projects</a>
      <main>
        <section className="surface" id="status" tabIndex={-1}>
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
            <img src="/village.webp" fetchPriority="high" alt="Rice terraces and a village granary above a lantern-lit network of pipes and pulleys."/>
            <a className="marker" href="#mill" aria-label="Play The Last Sack at the granary"><span>1 sack left</span></a>
            <a className="descend" href="#mill">Play The Last Sack <ArrowDown size={16}/></a>
          </div>
        </section>
        <LastSack/>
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
