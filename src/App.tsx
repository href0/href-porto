import { useEffect, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Braces, Check, ChevronDown, Circle, Code2, Copy, Database, Github, Layers3, Linkedin, Mail, MapPin, Menu, Moon, Network, Package, Server, Sun, Terminal, X } from 'lucide-react'
import { experience, profile, projects, stack, type Project } from './content'

const sections = [['work', 'Work'], ['experience', 'Experience'], ['stack', 'Stack'], ['about', 'About']] as const
const filters = ['All', 'Enterprise', 'Open source'] as const
type Filter = typeof filters[number]

function External({ url, children, className = '' }: { url: string; children: React.ReactNode; className?: string }) {
  return <a className={className} href={url} target="_blank" rel="noreferrer">{children}<ArrowUpRight size={15} aria-hidden="true" /></a>
}

function Diagram() {
  return <div className="architecture" role="img" aria-label="Conceptual backend architecture: client requests pass through an API layer, then services communicate with a message queue and database.">
    <div className="diagram-head"><span><Network size={15} /> SYSTEM DESIGN</span><span>CONCEPTUAL VIEW</span></div>
    <div className="diagram-grid">
      <div className="diagram-node source-node"><Terminal size={18} /><div><strong>Client requests</strong><small>Web · Mobile · Integrations</small></div></div>
      <div className="connector"><span>HTTP</span></div>
      <div className="diagram-node api-node"><Braces size={21} /><div><strong>API layer</strong><small>Node.js / Bun</small></div><span className="node-light" /></div>
      <div className="connector"><span>ROUTING</span></div>
      <div className="diagram-node service-node"><Layers3 size={19} /><div><strong>Business services</strong><small>Validation · Domain logic</small></div></div>
      <div className="branch-lines"><i/><i/><i/></div>
      <div className="diagram-bottom">
        <div className="diagram-node small-node"><Database size={18} /><strong>PostgreSQL</strong><small>Storage</small></div>
        <div className="diagram-node small-node"><Package size={18} /><strong>RabbitMQ</strong><small>Messages</small></div>
        <div className="diagram-node small-node"><Server size={18} /><strong>Redis</strong><small>Cache</small></div>
      </div>
    </div>
    <div className="diagram-foot"><span><span className="node-light"/> Request to persistence</span></div>
  </div>
}

function ProjectVisual({ project }: { project: Project }) {
  if (project.visual === 'system') return <div className="project-art art-system" aria-hidden="true">
    <div className="art-top"><Network size={18}/> INTEGRATION / INSW</div>
    <div className="system-map"><div className="system-edge"><span>TRANSPORT</span><span>TRADE</span><span>HEALTH</span></div><div className="map-rail"/><div className="map-core"><Network size={24}/><b>INSW</b><small>Integration layer</small></div><div className="map-rail"/><div className="system-edge right-edge"><span>REVENUE</span><span>LOGISTICS</span><span>AGENCIES</span></div></div>
  </div>
  if (project.visual === 'package') return <div className="project-art art-code" aria-hidden="true"><div className="art-top"><Terminal size={16}/> ENVIRONMENT CONFIG</div><div className="code-window"><div><i/><i/><i/><span>terminal</span></div><code><span className="code-dim">$</span> npm install @href00/envx<br/><br/><span className="code-dim"># type-safe configuration</span><br/><span className="code-accent">.env</span> <ArrowRight size={13}/> validation <ArrowRight size={13}/> app</code></div></div>
  if (project.visual === 'starter') return <div className="project-art art-starter" aria-hidden="true"><div className="art-top"><Code2 size={17}/> API STARTER</div><div className="starter-flow">{['Bun', 'Hono', 'Drizzle'].map((x,i)=><div key={x} className="starter-step"><b>{x}</b><small>{['Runtime','HTTP','ORM'][i]}</small></div>)}</div><div className="api-line"><span>OPENAPI</span><span>JWT</span><span>POSTGRESQL</span></div></div>
  if (project.visual === 'inventory') return <div className="project-art art-inventory" aria-hidden="true"><div className="art-top"><Package size={17}/> INVENTORY & SALES</div><div className="inventory-grid">{['Products','Warehouses','Stock','Sales'].map(x=><div key={x}><Package size={13}/><b>{x}</b></div>)}</div></div>
  return <div className="project-art art-commerce" aria-hidden="true"><div className="art-top"><Server size={17}/> COMMERCE SERVICES</div><div className="commerce-rows">{['/products', '/orders', '/payments', '/users'].map(x=><div key={x}><Circle size={9}/><code>{x}</code><span>API</span></div>)}</div></div>
}

function ProjectCard({ project }: { project: Project }) {
  return <article className={'project-card project-'+project.id}>
    <ProjectVisual project={project}/>
    <div className="project-body">
      <p className="eyebrow">{project.category}</p>
      <h3>{project.name}</h3>
      <p className="project-description">{project.description}</p>
      <ul className="tags" aria-label="Technologies">{project.stack.map(x=><li key={x}>{x}</li>)}</ul>
      <details className="project-details"><summary>Technical contribution <ChevronDown size={16}/></summary><ul>{project.contributions.map(x=><li key={x}>{x}</li>)}</ul></details>
      {project.links && <div className="project-links">{project.links.map(l=><External key={l.label} url={l.url}>{l.label}</External>)}</div>}
    </div>
  </article>
}

export default function App() {
  const [filter, setFilter] = useState<Filter>('All')
  const [theme, setTheme] = useState<'dark' | 'light'>(() => localStorage.getItem('href-theme') === 'light' ? 'light' : 'dark')
  const [menu, setMenu] = useState(false)
  const [copyMessage, setCopyMessage] = useState('')
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('href-theme', theme)
  }, [theme])
  useEffect(() => {
    if (!copyMessage) return
    const timer = window.setTimeout(() => setCopyMessage(''), 3000)
    return () => window.clearTimeout(timer)
  }, [copyMessage])
  async function copyEmail() {
    try { await navigator.clipboard.writeText(profile.email); setCopyMessage('Email copied') }
    catch { setCopyMessage('Could not copy. Select the email address instead.') }
  }
  const visible = projects.filter(p => filter === 'All' || p.category === filter)

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <div className="shell nav-shell">
        <a className="wordmark" href="#home" aria-label="href, home"><span className="brand-icon"><Code2 size={19}/></span>href<span className="brand-period">.</span></a>
        <nav className={menu ? 'nav-links is-open' : 'nav-links'} aria-label="Main navigation">
          {sections.map(([id,label])=><a key={id} href={'#'+id} onClick={()=>setMenu(false)}>{label}</a>)}
          <a className="mobile-contact" href="#contact" onClick={()=>setMenu(false)}>Contact</a>
        </nav>
        <div className="nav-actions">
          <button className="icon-button theme-toggle" type="button" onClick={()=>setTheme(t=>t==='dark'?'light':'dark')} aria-label={theme==='dark'?'Switch to light theme':'Switch to dark theme'}>{theme==='dark'?<Sun size={18}/>:<Moon size={18}/>}</button>
          <a className="nav-contact" href="#contact">Let's talk <ArrowUpRight size={15}/></a>
          <button className="icon-button mobile-menu" type="button" aria-label={menu?'Close navigation':'Open navigation'} aria-expanded={menu} onClick={()=>setMenu(v=>!v)}>{menu?<X size={23}/>:<Menu size={23}/>}</button>
        </div>
      </div>
    </header>
    <main id="main">
      <section className="shell hero" id="home">
        <div className="hero-content">
          <div className="identity"><span className="identity-line"/>{profile.name}<span className="identity-divider">/</span><span>Backend Developer</span></div>
          <h1>Building the<br className="desktop-break"/> systems behind<br className="desktop-break"/> <em>what works.</em></h1>
          <p className="hero-summary">I design reliable APIs, data flows and integrations — from government platforms and enterprise systems to open-source developer tools.</p>
          <div className="hero-actions"><a className="button primary" href="#work">Explore my work <ArrowDown size={17}/></a><External className="button secondary" url={profile.resume}>View résumé</External></div>
          <div className="hero-social"><span><MapPin size={15}/> {profile.location}</span><External url={profile.github}><Github size={16}/> GitHub</External><External url={profile.linkedin}><Linkedin size={16}/> LinkedIn</External></div>
        </div>
        <Diagram/>
      </section>
      <div className="shell proof-strip">
        <div><span className="proof-value">2020—</span><span>Building backend systems</span></div>
        <div><span className="proof-value">INSW</span><span>Cross-ministry integration</span></div>
        <div><span className="proof-value">2</span><span>Featured open-source tools</span></div>
      </div>
      <section className="shell section" id="work">
        <div className="section-head"><div><p className="eyebrow">Selected work</p><h2>Systems, not just code.</h2></div><p>Production systems and developer tools built around real engineering problems.</p></div>
        <div className="work-toolbar"><div className="filter-group" aria-label="Filter projects">{filters.map(f=><button type="button" key={f} aria-pressed={filter===f} className={filter===f?'filter active':'filter'} onClick={()=>setFilter(f)}>{f}</button>)}</div><span className="result-count" aria-live="polite">{visible.length} projects</span></div>
        <div className={'projects-grid '+(filter==='All'?'all-projects':'')}>{visible.map(p=><ProjectCard key={p.id} project={p}/>)}</div>
        <External className="text-link all-repos" url={profile.github}>More on GitHub</External>
      </section>
      <section className="shell section" id="experience">
        <div className="section-head"><div><p className="eyebrow">Career history</p><h2>From IT to infrastructure.</h2></div><p>Working across government services, enterprise applications and commerce.</p></div>
        <div className="career-list">{experience.map((job,i)=><details className="career-item" key={job.company} open={i===0||undefined}>
          <summary><span className="career-date">{job.period}</span><div className="career-title"><h3>{job.role}</h3><p>{job.company}</p></div>{job.current&&<span className="current-label"><span className="node-light"/> Current</span>}<ChevronDown className="career-chevron" size={20}/></summary>
          <div className="career-body"><h4>{job.project}</h4><ul>{job.highlights.map(x=><li key={x}>{x}</li>)}</ul><ul className="tags">{job.tech.map(x=><li key={x}>{x}</li>)}</ul></div>
        </details>)}</div>
      </section>
      <section className="shell section" id="stack">
        <div className="section-head"><div><p className="eyebrow">Toolbox</p><h2>Pragmatic by design.</h2></div><p>Tools I use to build, integrate and maintain backend systems.</p></div>
        <div className="stack-list">{stack.map(group=><div className="stack-row" key={group.label}><h3>{group.label}</h3><ul>{group.items.map(x=><li key={x}>{x}</li>)}</ul></div>)}</div>
        <div className="learning-note"><Terminal size={19}/><div><strong>Exploring modern TypeScript backends.</strong><p>Bun, Hono and Drizzle ORM.</p></div><External url="https://github.com/href0/bun-hono-drizzle-starter">Starter project</External></div>
      </section>
      <section className="shell section about-section" id="about">
        <div><p className="eyebrow">About me</p><h2>Reliable software starts with thoughtful engineering.</h2></div>
        <div className="about-copy"><p>I'm Hermansyah Efendi, a backend developer based in Jakarta, Indonesia. I work with APIs, message queues, SQL and NoSQL databases, and integrations across services.</p><p>My experience spans enterprise resource planning, e-commerce, and the Indonesia National Single Window ecosystem. I care about maintainability, data integrity and database performance — and enjoy building tools that make development easier.</p><External className="text-link" url={profile.resume}>Read my résumé</External></div>
      </section>
      <section className="shell contact-section" id="contact"><div className="contact-box"><div><p className="eyebrow">Get in touch</p><h2>Let's build something<br className="desktop-break"/> that works.</h2><p>Have a project, an engineering challenge or an opportunity to discuss?</p></div><div className="contact-actions"><a className="button primary" href={'mailto:'+profile.email}><Mail size={18}/> Email me <ArrowUpRight size={16}/></a><div className="email-copy"><a href={'mailto:'+profile.email}>{profile.email}</a><button type="button" aria-label="Copy email address" className="icon-button" onClick={copyEmail}>{copyMessage==='Email copied'?<Check size={18}/>:<Copy size={18}/>}</button></div><span className="copy-status" role="status">{copyMessage}</span></div></div></section>
    </main>
    <footer className="shell footer"><div>© {new Date().getFullYear()} {profile.name}</div><div><External url={profile.github}>GitHub</External><External url={profile.linkedin}>LinkedIn</External><a href="#home">Back to top ↑</a></div></footer>
  </>
}
