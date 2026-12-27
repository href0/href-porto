import { useEffect, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Download, Moon, Sun } from 'lucide-react'
import { LastSack } from './components/LastSack'
import { WorldAtlas } from './components/WorldAtlas'
import { SkillTree } from './components/SkillTree'
import { ProjectRecords, CareerRecords } from './components/PortfolioRecords'
import { chapters, profile, intro, experience, offDutyGames, passives, CONTACT_CHANNELS } from './content'
import { localSeason, readPreference, savePreference, seasons } from './world'
import type { Lighting, Season, Theme } from './world'

const cv = profile.resume
const email = 'mailto:' + profile.email

function followLink() {
  const params = new URLSearchParams(location.search)
  const rawId = location.hash.slice(1) || params.get('quest') || params.get('job') || params.get('tab')
  const id = rawId === 'lnest' ? 'platform-framework' : rawId
  if (!id) return
  const target = document.getElementById(id) ?? document.getElementById('quests')
  if (target instanceof HTMLDetailsElement) target.open = true
  if (target?.classList.contains('career-log-item')) target.querySelector('details')?.setAttribute('open', '')
  target?.scrollIntoView()
  target?.focus({ preventScroll: true })
}

export default function App() {
  const [season, setSeason] = useState<Season>(() => readPreference('season', seasons.map(s => s.id), localSeason(Number(new Intl.DateTimeFormat('en', { timeZone: 'Asia/Jakarta', month: 'numeric' }).format(new Date())))))
  const [theme, setTheme] = useState<Theme>(() => readPreference('theme', ['light', 'dark'], window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'))
  const [lighting, setLighting] = useState<Lighting>(() => readPreference('lighting', ['day', 'night'], 'day'))
  const [motion, setMotion] = useState(() => readPreference('motion', ['on', 'off'], 'on') === 'on')
  useEffect(() => {
    document.documentElement.dataset.season = season
    document.documentElement.dataset.theme = theme
    document.documentElement.dataset.motion = motion ? 'on' : 'off'
    savePreference('season', season)
    savePreference('theme', theme)
    savePreference('lighting', lighting)
    savePreference('motion', motion ? 'on' : 'off')
  }, [season, theme, lighting, motion])
  useEffect(() => {
    followLink()
    window.addEventListener('hashchange', followLink)
    return () => window.removeEventListener('hashchange', followLink)
  }, [])
  return (
    <>
      <a className="skip" href="#quests">Skip to projects</a>
      <header className="site-header" id="status" tabIndex={-1}>
        <a href="#status" className="brand"><img width="30" height="30" src="/favicon.svg" alt=""/>byhref<span>.</span></a>
        <nav aria-label="Portfolio">
          {Object.entries(chapters).slice(1).map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <button className="theme-toggle" aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? <Sun size={20}/> : <Moon size={20}/>}</button>
          <a className="cv" href={cv} download>CV <Download size={16}/></a>
        </div>
      </header>
      <main>
        <section className="surface" aria-labelledby="hero-title">
          <div className="intro-spread">
            <div className="identity">
              <small className="eyebrow">{profile.name} / {profile.role}</small>
              <h1 id="hero-title">The systems <em>beneath.</em></h1>
              <p>{intro}</p>
              <div className="hero-actions">
                <a className="solid-action" href="#quests">View projects <ArrowDownRight size={19}/></a>
                <a className="action-link" href="#atlas">Explore the homestead <ArrowDownRight size={19}/></a>
              </div>
            </div>
            <aside className="identity-card" aria-label="Engineer profile">
              <div className="identity-card-top"><span className="identity-mark" aria-hidden="true">h<span>/</span></span><div><small>Engineer profile</small><h2>{profile.name}</h2><p>{profile.role}</p></div></div>
              <div className="identity-card-body"><span>Currently working at</span><strong>{experience.find(e => e.current)?.company}</strong><span>{profile.location} · {profile.timezone}</span></div>
              <div className="identity-card-links"><a href={cv} download>Download CV <Download size={16}/></a><a href={profile.github}>GitHub <ArrowUpRight size={15}/></a></div>
            </aside>
          </div>
          <WorldAtlas season={season} setSeason={setSeason} lighting={lighting} setLighting={setLighting} motion={motion} toggleMotion={() => setMotion(v => !v)}/>
        </section>
        <LastSack/>
        <div className="journal">
          <section id="quests" className="spread" tabIndex={-1}>
            <div className="section-heading"><small>Project records</small><h2>Work above<br/>and below.</h2><p>From warehouse transfers to payment APIs, these are the systems I’ve worked on.</p></div>
            <ProjectRecords/>
          </section>
          <section id="jobs" className="spread" tabIndex={-1}>
            <div className="section-heading"><small>Career log</small><h2>Experience</h2><p>I started in hospital IT support. I still think about the person waiting on the other side of a slow screen.</p><a className="action-link" href={cv} download>Download full CV <Download size={16}/></a></div>
            <CareerRecords/>
          </section>
          <section id="rucksack" className="spread" tabIndex={-1}>
            <div className="section-heading"><small>Engineering toolkit</small><h2>Skills &amp;<br/>connections.</h2><p>Explore each domain to see the tools and related work.</p></div>
            <SkillTree/>
          </section>
          <section id="about" className="spread" tabIndex={-1}>
            <div className="section-heading"><small>About</small><h2>The person<br/>behind it.</h2><p>Systems are built by people, for people.</p></div>
            <div className="about-record">
              <div className="education-record"><small>Education</small><h3>{profile.education.degree}</h3><p>{profile.education.school} · {profile.education.period}</p></div>
              <h3>How I work</h3>
              <div className="principles">{passives.map(p => <div key={p.title}><h4>{p.title}</h4><p>{p.detail}</p></div>)}</div>
              <h3>Off duty</h3>
              <div className="off-duty">{offDutyGames.map(g => <div key={g.title}><small>{g.role}</small><h4>{g.title}</h4><p>{g.lesson}</p></div>)}</div>
            </div>
          </section>
          <section id="shipping" className="spread" tabIndex={-1}>
            <div className="section-heading"><small>Contact</small><h2>Let’s get to work.</h2></div>
            <div><p>Working on a backend problem or hiring for your team? Tell me what you’re building and where you need help.</p>
              <a className="mail" href={email}>{profile.email} <ArrowUpRight/></a>
              <div className="contact-directory">{CONTACT_CHANNELS.filter(c => c.id !== 'hello').map(c => <div key={c.id}><small>{c.label} · {c.purpose}</small><a href={'mailto:'+c.address}>{c.address}<ArrowUpRight size={15} aria-hidden="true"/></a></div>)}</div>
              <div className="links"><a href={profile.github}>GitHub<ArrowUpRight size={15} aria-hidden="true"/></a><a href={profile.linkedin}>LinkedIn<ArrowUpRight size={15} aria-hidden="true"/></a><a href={cv}>Read CV</a></div>
            </div>
          </section>
        </div>
      </main>
      <footer><span>Off duty, I play position five in Dota 2. I like keeping the team in the fight.</span><a href="#status">Back to top ↑</a></footer>
    </>
  )
}
