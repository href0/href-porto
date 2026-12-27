import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Download, Moon, Sun } from 'lucide-react'
import { profile, experience, projects } from './content'
import { calendarSeason, seasonIcon, seasonKeys, seasons, type Season, type SeasonChoice, type Theme } from './seasonal'
import { SeasonContext } from './seasonContext'
import { useSeason } from './hooks/useSeason'
import { usePreference, oneOf } from './hooks/usePreference'
import { Atmosphere } from './components/Atmosphere'
import { About, Experience, ExternalLink, Journal, Projects, Recruiter, Skills } from './components/PortfolioSections'
import { Contact } from './components/Contact'
import { hrefFor, parseRoute, type Page } from './routes'

const navigation: {page:Page;label:string}[] = [
  {page:'projects',label:'Projects'},{page:'experience',label:'Experience'},{page:'skills',label:'Skills'},{page:'journal',label:'Journal'},{page:'about',label:'About'},
]
const mobileTabs: {page:Page;label:string;icon:number}[] = [
  {page:'projects',label:'Projects',icon:5},
  {page:'experience',label:'Experience',icon:1},
  {page:'skills',label:'Skills',icon:2},
  {page:'journal',label:'Journal',icon:3},
  {page:'about',label:'About',icon:0},
  {page:'contact',label:'Contact',icon:4},
]
function Home({season,choice,setSeason}:{season:Season;choice:SeasonChoice;setSeason:(s:SeasonChoice)=>void}) {
  return <>
    <section className="hero wrap"><div className="hero-copy">
      <div className="hero-kicker"><span className="seed-icon" aria-hidden="true">{seasons[season].symbol}</span>{profile.name.toUpperCase()} <span className="slash">/</span> {profile.role.toUpperCase()}</div>
      <h1 className="page-title" tabIndex={-1}>Good things<br/>grow with <em>time.</em></h1>
      <p className="intro">I’m Hermansyah, a backend engineer based in Jakarta. I build reliable APIs, data flows and integrations — one thoughtful release at a time.</p>
      <div className="hero-actions"><a className="primary" href={hrefFor('projects')}>Explore my work <ArrowRight size={17}/></a><a className="secondary" href={hrefFor('recruiter')}>Recruiter view</a></div>
      <div className="location">{profile.location} <span className="slash">/</span> <a href={profile.resume} download>Download CV <Download size={15} aria-hidden="true"/></a></div>
    </div><Atmosphere season={season} choice={choice} onSeason={setSeason} active/></section>
    <div className="wrap home-overview">
      <div className="home-current"><p className="eyebrow">CURRENTLY TENDING</p><h2>{experience[0].role}</h2><p><strong>{experience[0].company}</strong></p><p>{experience[0].project}</p><a className="text-link" href={hrefFor('experience','mof')}>My experience →</a></div>
      <div className="home-work"><div className="home-work-heading"><h2>Selected work</h2><a href={hrefFor('projects')} className="text-link">All projects →</a></div>{projects.slice(0,3).map(p=><a key={p.id} href={hrefFor('projects',p.id)} className="summary-row"><div><strong>{p.name}</strong><span>{p.scope}</span></div><ArrowRight size={18}/></a>)}</div>
    </div>
    <div className="wrap home-closing"><p>Good systems, like gardens, grow with care.</p><a href={hrefFor('contact')} className="text-link">Let’s get in touch →</a></div>
  </>
}
function App() {
  const [theme,setTheme]=usePreference<Theme>('theme','light',oneOf(['light','dark']))
  const {season,choice,select:setSeason}=useSeason()
  const [route,setRoute]=useState(()=>parseRoute(location.hash,location.search))
  const [hasNavigated,setHasNavigated]=useState(false)
  const main=useRef<HTMLElement>(null)
  const priorRoute=useRef(route)
  useEffect(()=>{
    const update=()=>{setHasNavigated(true);setRoute(parseRoute(location.hash,location.search))}
    window.addEventListener('hashchange',update)
    return ()=>window.removeEventListener('hashchange',update)
  },[])
  useEffect(()=>{
    document.documentElement.dataset.theme=theme
    document.documentElement.dataset.season=season
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content',getComputedStyle(document.documentElement).getPropertyValue('--paper').trim())
  },[theme,season])
  useEffect(()=>{
    const label=navigation.find(n=>n.page===route.page)?.label??(route.page==='contact'?'Contact':route.page==='recruiter'?'Professional overview':'The Art of Growing')
    document.title=label+' — byhref · Hermansyah Efendi'
    const previous=priorRoute.current
    priorRoute.current=route
    if(previous.page===route.page && (previous.item===route.item || route.page==='experience'))return
    window.scrollTo({top:0,behavior:'instant'})
    main.current?.querySelector<HTMLElement>('.page-title')?.focus({preventScroll:true})
  },[route])
  let content
  switch(route.page){
    case 'projects': content=<Projects key={route.item??'all'} item={route.item}/>;break
    case 'experience': content=<Experience item={route.item}/>;break
    case 'skills': content=<Skills/>;break
    case 'journal': content=<Journal/>;break
    case 'about': content=<About/>;break
    case 'contact': content=<Contact/>;break
    case 'recruiter': content=<Recruiter/>;break
    default: content=<Home season={season} choice={choice} setSeason={setSeason}/>
  }
  return <SeasonContext.Provider value={season}>
    <a className="skip" href="#main" onClick={e=>{e.preventDefault();main.current?.focus()}}>Skip to content</a>
    <header className="top"><a href={hrefFor('home')} className="brand" aria-label="byhref home" aria-current={route.page==='home'?'page':undefined}>byhref<span>.</span><small>THE ART OF GROWING</small></a>
      <nav aria-label="Main navigation">{navigation.map(n=><a key={n.page} href={hrefFor(n.page)} aria-current={route.page===n.page?'page':undefined}>{n.label}</a>)}</nav>
      <div className="header-controls"><label className="header-season"><span className="header-season-symbol" aria-hidden="true">{seasons[season].symbol}</span><select aria-label="Portfolio season" value={choice} onChange={e=>setSeason(e.target.value as SeasonChoice)}><option value="auto">Auto · {seasons[calendarSeason()].title}</option>{seasonKeys.map(s=><option key={s} value={s}>{seasons[s].title}</option>)}</select></label><button aria-label={'Switch to '+(theme==='dark'?'light':'dark')+' theme'} title="Switch theme" onClick={()=>setTheme(theme==='dark'?'light':'dark')}>{theme==='dark'?<Sun size={20}/>:<Moon size={20}/>}</button><a href={hrefFor('contact')} className="contact-link" aria-current={route.page==='contact'?'page':undefined}>Contact</a></div>
    </header>
    <main id="main" tabIndex={-1} ref={main}><div className={hasNavigated?'page-enter':'page-shell'} key={route.page}>{content}</div></main>
    <footer className="wrap"><a href={hrefFor('home')} className="brand">byhref<span>.</span></a><p>{profile.name} · The Art of Growing</p><div className="footer-links"><ExternalLink href={profile.github}>GitHub</ExternalLink><ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink><a href={profile.resume} download>CV</a></div></footer>
    <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
      {mobileTabs.map(tab=>{
        const active=route.page===tab.page
        return <a key={tab.page} href={hrefFor(tab.page)} className="mobile-bottom-item" aria-current={active?'page':undefined}>
          <span className="mobile-bottom-icon" aria-hidden="true"><img src={seasonIcon(season,tab.icon)} alt="" width={24} height={24} decoding="async"/></span>
          <span className="mobile-bottom-label">{tab.label}</span>
        </a>
      })}
    </nav>
  </SeasonContext.Provider>
}
export default App
