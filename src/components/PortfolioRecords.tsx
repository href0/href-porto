import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react'
import { experience, projects } from '../content'

function Technologies({ tags }: { tags: string[] }) {
  return <ul className="tech-list" aria-label="Technologies">{tags.map(t => <li key={t}>{t}</li>)}</ul>
}

export function ProjectRecords() {
  return <div className="project-list">
    {(['Internal Architecture', 'Public Open Source'] as const).map(category => <div key={category} className="project-group">
      <h3 className="record-group-title">{category === 'Internal Architecture' ? 'Professional case studies' : 'Open source'}</h3>
      {projects.filter(p => p.category === category).map(item => <details key={item.id} id={item.id} tabIndex={-1}>
        <summary><span><small>{item.scope}</small><span className="project-name">{item.name}</span><span className="record-excerpt">{item.description}</span></span><Plus size={22} aria-hidden="true"/></summary>
        <div className="project-detail">
          <h4>Problem</h4><p>{item.problemBefore}</p>
          <h4>Engineering decisions</h4>
          <dl className="decision-list">{item.decisions.map(d => <div key={d.title}><dt>{d.title}</dt><dd>{d.detail}</dd></div>)}</dl>
          <h4>My contributions</h4><ul className="contribution-list">{item.contributions.map(c => <li key={c}>{c}</li>)}</ul>
          <h4>Stack</h4><Technologies tags={item.stack}/>
          <div className="links">{item.links?.map(l => <a key={l.url} href={l.url}>{l.label}<ArrowUpRight size={15} aria-hidden="true"/></a>)}<a href={'#'+item.id}>Permalink</a></div>
        </div>
      </details>)}
    </div>)}
  </div>
}

export function CareerRecords() {
  return <ol className="career-log">
    {experience.map(item => <li className="career-log-item" key={item.id} id={item.id} tabIndex={-1}>
      <div className="save-index" aria-hidden="true">{String(experience.length - item.slotNumber + 1).padStart(2,'0')}</div>
      <div className="career-record">
        <div className="record-meta"><small>{item.period}</small>{item.current && <span>Current role</span>}</div>
        <h3>{item.role}</h3><b>{item.company}</b><p>{item.project}</p>
        <details className="career-detail">
          <summary><span>Contributions &amp; tech stack</span><Plus size={18} aria-hidden="true"/></summary>
          <ul className="contribution-list">{item.highlights.map(h => <li key={h.text}>{h.text}</li>)}</ul>
          <h4>{item.flowTitle}</h4>
          <p className="flow-note">Conceptual workflow, not a production topology.</p>
          <ol className="career-flow" aria-label={item.flowTitle}>{item.flow.map((column,i) => <li key={i} className={column.key ? 'flow-key' : ''}><span>{column.nodes.join(' / ')}</span>{i < item.flow.length-1 && <ArrowRight size={15} aria-hidden="true"/>}</li>)}</ol>
          <Technologies tags={item.tech}/>
        </details>
      </div>
    </li>)}
  </ol>
}
