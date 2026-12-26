import { useEffect, useState } from 'react'
import { profile, type Project } from './content'
import { asset, seasonKeys, type Season, type Theme, type Route } from './seasonal'
import { usePreference, oneOf } from './hooks/usePreference'
import { Atmosphere } from './components/Atmosphere'
import { Experience, ExternalLink, Journal, ProjectDialog, Projects, Skills, Workshop } from './components/PortfolioSections'

function App() {
  const [theme, setTheme] = usePreference<Theme>('theme', 'light', oneOf(['light','dark']))
  const [season, setSeason] = usePreference<Season>('season', 'spring', oneOf(seasonKeys))
  const [route, setRoute] = usePreference<Route>('route', 'explorer', oneOf(['explorer','recruiter']))
  const [project, setProject] = useState<Project | null>(null)
  const [copyStatus, setCopyStatus] = useState('')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.dataset.season = season
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', getComputedStyle(document.documentElement).getPropertyValue('--paper').trim())
  }, [theme, season])
  async function copyEmail() {
    try { await navigator.clipboard.writeText(profile.email); setCopyStatus('Email copied.') }
    catch { setCopyStatus(profile.email) }
  }
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="top"><a href="#origin" className="brand" aria-label="byhref home">byhref<span>.</span><small>THE ART OF GROWING</small></a>
      <nav aria-label="Main navigation"><a href="#atlas">Projects</a><a href="#career">Experience</a><a href="#arsenal">Skills</a><a href="#notes">Journal</a><a href="#about">About</a></nav>
      <div className="header-controls"><button aria-label={'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' theme'} title="Switch theme" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? '☀' : '◐'}</button><a href="#contact" className="contact-link">Contact</a></div>
    </header>
    <main id="main" data-route={route}>
      <section id="origin" className="hero wrap"><div className="hero-copy">
        <div className="hero-kicker"><span className="seed-icon" aria-hidden="true">✿</span>{profile.name.toUpperCase()} <span className="slash">/</span> {profile.role.toUpperCase()}</div>
        <h1>Good things<br/>grow with <em>time.</em></h1>
        <p className="intro">I’m Hermansyah, a backend developer based in Jakarta. I build systems that connect people, data and services — one thoughtful release at a time.</p>
        <div className="hero-actions"><a className="primary" href="#atlas" onClick={() => setRoute('explorer')}>Explore my work</a><a className="secondary" href="#quick" onClick={() => setRoute('recruiter')}>Recruiter view</a></div>
        <div className="location"><span aria-hidden="true">◎</span> {profile.location} <span className="slash">/</span> <ExternalLink href={profile.resume}>View résumé</ExternalLink></div>
      </div><Atmosphere season={season} onSeason={setSeason} active={route === 'explorer'}/></section>
      <div className="routebar wrap"><div><strong>Choose your route</strong><p>{route === 'recruiter' ? 'Direct access to experience, work, résumé and contact.' : 'Explore the portfolio at your own pace.'}</p></div><div className="segmented" aria-label="Portfolio route"><button aria-pressed={route === 'explorer'} onClick={() => setRoute('explorer')}>Explorer</button><button aria-pressed={route === 'recruiter'} onClick={() => setRoute('recruiter')}>Recruiter</button></div><a className="text-link" href="#contact">Get in touch</a></div>
      {route === 'recruiter' && <section id="quick" className="wrap recruiter-panel"><h2>Professional overview</h2><p>Backend development, government integrations, ERP/POS, e-commerce and open-source tooling.</p><div className="quicklinks"><a href="#career">Career history</a><a href="#atlas">Selected work</a><a href="#arsenal">Technical stack</a><ExternalLink href={profile.resume}>Résumé</ExternalLink><a href="#contact">Get in touch</a></div></section>}
      <Projects open={setProject}/><Experience/><Skills open={setProject}/><Workshop/><Journal open={setProject}/>
      <section id="about" className="section wrap about"><div className="about-image"><img src={asset('seasons/autumn.webp')} alt="Original autumn pixel countryside" loading="lazy" width={768} height={512}/><div className="about-image-caption">EXPLORATION · CRAFT · GROWTH</div></div><div className="about-copy"><p className="eyebrow">BEYOND THE CODE</p><h2>Curiosity is a compass.</h2><p>I’m Hermansyah, a backend developer based in Jakarta. Beyond engineering, I enjoy games like Dota and Harvest Moon — worlds where strategy, patience and small decisions shape the bigger picture.</p><p>This seasonal landscape is a design metaphor for that intersection: thoughtful systems, exploration, and the joy of building things over time.</p><a className="text-link" href="#contact">Connect with me</a></div></section>
      <section id="contact" className="contact-section"><div className="wrap contact-inner"><div className="title-with-icon"><img alt="" className="section-icon" src={asset('icons/icon-4.webp')} loading="lazy" width={85} height={85}/><p className="eyebrow">THE POSTBOX / CONTACT</p><h2>Let’s build<br/><em>something together.</em></h2><p>For opportunities, engineering conversations and collaborations.</p></div><div className="contact-actions"><a className="primary" href={'mailto:' + profile.email}>{profile.email}</a><button className="secondary" onClick={copyEmail}>Copy email address</button><div className="socials"><ExternalLink href={profile.github}>GitHub</ExternalLink><ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink><ExternalLink href={profile.resume}>Résumé</ExternalLink></div><p className="copy-state" role="status">{copyStatus}</p></div></div></section>
    </main>
    <footer className="wrap"><a href="#origin" className="brand">byhref<span>.</span></a><p>{profile.name} · Portfolio v3.1</p><a href="#origin">Back to home</a></footer>
    <ProjectDialog project={project} close={() => setProject(null)}/>
  </>
}
export default App
