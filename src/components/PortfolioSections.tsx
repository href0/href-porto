import { useEffect, useRef, useState, type ReactNode } from 'react'
import { experience, projects, stack, type Project } from '../content'
import { asset } from '../seasonal'

const icon = (n: number) => asset('icons/icon-' + n + '.webp')
export function SectionHeading({ eyebrow, title, description, illustration }: { eyebrow: string; title: string; description: string; illustration: number }) {
  return <div className="section-head"><div className="title-with-icon"><img alt="" loading="lazy" className="section-icon" src={icon(illustration)} width={76} height={76}/><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div><p>{description}</p></div>
}
export const Tags = ({ items }: { items: string[] }) => <div className="tags">{items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
const Contributions = ({ items }: { items: string[] }) => <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
const ProjectLinks = ({ project }: { project: Project }) => project.links ? <div className="project-links">{project.links.map(link => <a key={link.url} className="text-link" href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>)}</div> : null
type OpenProject = (project: Project) => void
function Diagram() {
  return <div className="project-diagram" aria-label="Conceptual INSW system diagram"><div className="diagram-inner"><div className="diagram-row"><div className="diagram-box">Ministries</div><div className="diagram-box">Public services</div></div><div className="diagram-box diagram-core">INSW / NODE.JS + EXPRESS</div><div className="diagram-row">{['PostgreSQL', 'RabbitMQ', 'Redis'].map(t => <div className="diagram-box" key={t}>{t}</div>)}</div></div><div className="diagram-caption">Conceptual relationship map · based on documented stack</div></div>
}
function ProjectCard({ project, open }: { project: Project; open: OpenProject }) {
  return <article className="project-card"><p className="eyebrow">{project.category}</p><h3>{project.name}</h3><p>{project.description}</p><Contributions items={project.contributions}/><Tags items={project.stack}/><button className="small-button" onClick={() => open(project)}>Project details</button></article>
}
export function Projects({ open }: { open: OpenProject }) {
  const [filter, setFilter] = useState<'All' | Project['category']>('All')
  const filtered = projects.filter(p => filter === 'All' || p.category === filter)
  const featured = filtered.find(p => p.id === 'insw')
  return <section id="atlas" className="wrap section"><SectionHeading eyebrow="THE GARDEN / SELECTED WORK" title="Built with care." description="A selection of real systems, enterprise integrations and open-source tools." illustration={5}/>
    <div className="filter" aria-label="Filter projects">{(['All','Enterprise','Open source'] as const).map(f => <button key={f} aria-pressed={filter === f} onClick={() => setFilter(f)}>{f === 'All' ? 'All work' : f}</button>)}</div>
    {featured && <article className="project-feature"><Diagram/><div className="project-content"><p className="eyebrow">FEATURED / ENTERPRISE</p><h3>{featured.name}</h3><p>{featured.description}</p><strong>Technical contributions</strong><Contributions items={featured.contributions}/><Tags items={featured.stack}/><button className="small-button" onClick={() => open(featured)}>Project record</button></div></article>}
    <div className="project-grid">{filtered.filter(p => p !== featured).map(p => <ProjectCard key={p.id} project={p} open={open}/>)}</div>
  </section>
}
export function Experience() {
  const [index, setIndex] = useState(0)
  const item = experience[index]
  return <section id="career" className="section wrap"><SectionHeading eyebrow="THE JOURNEY / EXPERIENCE" title="Growing through experience." description="From healthcare software support to government integration systems. Select a milestone to examine the work." illustration={1}/><div className="journey"><div className="timeline" aria-label="Career timeline">{experience.map((e, i) => <button key={e.company} className="milestone" aria-pressed={index === i} onClick={() => setIndex(i)}><span>{e.period}{e.current && ' · CURRENT'}</span><strong>{e.company}</strong><small>{e.role}</small></button>)}</div><div className="experience-detail" aria-live="polite"><p className="eyebrow">{item.period}</p><h3>{item.role}</h3><strong>{item.company}</strong><p>{item.project}</p><Contributions items={item.highlights}/><Tags items={item.tech}/></div></div></section>
}
const skillNodes = [{ name: 'Backend', x: 50, y: 14 }, { name: 'Languages', x: 21, y: 42 }, { name: 'Runtime & frameworks', x: 50, y: 42 }, { name: 'Data & messaging', x: 79, y: 42 }, { name: 'ORM & query builders', x: 33, y: 76 }, { name: 'Infrastructure & tools', x: 67, y: 76 }]
const edges = [[0,1], [0,2], [0,3], [2,4], [2,5], [3,4]]
function TreeLines() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const draw = () => {
      const box = canvas.getBoundingClientRect()
      const dpr = Math.min(devicePixelRatio || 1, 2)
      canvas.width = box.width * dpr; canvas.height = box.height * dpr
      const ctx = canvas.getContext('2d')
      if (!ctx) return
      ctx.scale(dpr, dpr); ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()
      ctx.lineWidth = 1.6; ctx.setLineDash([5,4])
      for (const [a,b] of edges) {
        ctx.beginPath(); ctx.moveTo(skillNodes[a].x / 100 * box.width, skillNodes[a].y / 100 * box.height); ctx.lineTo(skillNodes[b].x / 100 * box.width, skillNodes[b].y / 100 * box.height); ctx.stroke()
      }
    }
    const observer = new ResizeObserver(draw); observer.observe(canvas)
    const themeObserver = new MutationObserver(draw); themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme','data-season'] })
    draw()
    return () => { observer.disconnect(); themeObserver.disconnect() }
  }, [])
  return <canvas ref={ref} aria-hidden="true"/>
}
export function Skills({ open }: { open: OpenProject }) {
  const [selected, setSelected] = useState(0)
  const group = selected ? stack[selected - 1] : null
  const normalize = (t: string) => t.toLowerCase().replace('.js', '')
  const linked = group ? projects.filter(p => p.stack.some(t => group.items.some(q => normalize(q) === normalize(t)))) : []
  return <section id="arsenal" className="section wrap"><SectionHeading eyebrow="THE SKILL TREE / TECHNICAL STACK" title="Deep roots. New branches." description="A living index of technologies from my portfolio, grouped by their role in the system, not by arbitrary skill levels." illustration={2}/><div className="skill-layout"><div className="tree"><TreeLines/>{skillNodes.map((node, i) => <button className="skill-node" aria-pressed={i === selected} key={node.name} style={{left: node.x + '%', top: node.y + '%'}} onClick={() => setSelected(i)}>{node.name}</button>)}</div><div className="skill-info" aria-live="polite">{group ? <><p className="eyebrow">TECHNOLOGY GROUP</p><h3>{group.label}</h3><Tags items={group.items}/>{linked.length > 0 && <><p><strong>Project connections</strong></p>{linked.map(p => <button className="small-button" key={p.id} onClick={() => open(p)}>{p.name}</button>)}</>}</> : <><p className="eyebrow">ROOT / SYSTEM ENGINEERING</p><h3>Backend development</h3><p>Explore the five technology groups listed in the current portfolio. Select a branch to see its tools and relevant project evidence.</p></>}</div></div></section>
}
export function Workshop() {
  return <section id="workshop" className="wrap section"><SectionHeading eyebrow="THE WORKSHOP / OPEN SOURCE" title="Small tools. Strong foundations." description="Exploring developer experience through reusable building blocks." illustration={0}/><div className="workshop-grid">{projects.filter(p => p.category === 'Open source').map((p,i) => <article className="workshop-card" key={p.id}><div className="symbol" aria-hidden="true">{i === 0 ? '{ env }' : '[ API ]'}</div><h3>{p.name}</h3><p>{p.description}</p><Contributions items={p.contributions}/><Tags items={p.stack}/><ProjectLinks project={p}/></article>)}</div></section>
}
const notes = [
  ['Data & performance','Query optimization in government systems','Portfolio evidence: identifying slow queries in TemBoard, improving indexing usage and decomposing queries to reduce unnecessary computations.', 'insw'],
  ['Integration','Asynchronous inter-ministry exchange','Portfolio evidence: employing RabbitMQ for asynchronous data exchange and Redis as a caching layer across ministry integrations.', 'insw'],
  ['Developer tooling','Type-safe configuration and API scaffolding','Portfolio evidence: environment validation in envx and reusable API capabilities in the Bun Hono Drizzle starter.', 'starter'],
]
export function Journal({ open }: { open: OpenProject }) {
  return <section id="notes" className="wrap section"><SectionHeading eyebrow="FIELD NOTES / JOURNAL" title="Notes from the field." description="Engineering themes drawn from actual contributions, presented as a preview of a future journal." illustration={3}/><div className="notes-list">{notes.map(([category,title,desc,id]) => <details className="note" key={title}><summary><span className="eyebrow">{category}</span><h3>{title}</h3></summary><p>{desc} <button className="small-button" onClick={() => { const p = projects.find(p => p.id === id); if (p) open(p) }}>Related project</button></p></details>)}</div></section>
}
export function ProjectDialog({ project, close }: { project: Project | null; close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (project && !el.open) el.showModal()
    if (!project && el.open) el.close()
  }, [project])
  return <dialog ref={ref} aria-labelledby="project-dialog-title" onClose={close} onClick={e => { if (e.target === e.currentTarget) close() }}><div className="dialog-head"><p className="eyebrow">PROJECT RECORD</p><button onClick={close} aria-label="Close detail" autoFocus>×</button></div>{project && <div><h2 id="project-dialog-title">{project.name}</h2><p className="eyebrow">{project.category}</p><p>{project.description}</p><h3>Contributions</h3><Contributions items={project.contributions}/><Tags items={project.stack}/><ProjectLinks project={project}/></div>}</dialog>
}
export function ExternalLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}</a>
}
