import { useState } from 'react'
import { ArrowRight, Database, Network, Truck } from 'lucide-react'
import profile from '../profile.json'

const branches = [
  { icon: Network, project: 'commerce', title: 'Shared checkout API', description: 'Contracts and services connect the surface to the underlying business rules.' },
  { icon: Database, project: 'erp', title: 'Inventory across stores', description: 'Data models, consistency and storage make the state of the system traceable.' },
  { icon: Truck, project: 'insw-ecosystem', title: 'Billing and logistics', description: 'Integrations and delivery keep updates moving across system boundaries.' },
]

export function SkillTree() {
  const [active, setActive] = useState(0)
  const branch = branches[active]
  return <div className="skill-tree">
    <div className="skill-root"><Network size={19} aria-hidden="true"/> Backend engineering</div>
    <div className="skill-branches" role="group" aria-label="Skill domains">
      {profile.skills.map(([group],i) => {
        const Icon = branches[i].icon
        return <button key={group} aria-pressed={active === i} onClick={() => setActive(i)}><Icon size={23}/><span>{group}</span></button>
      })}
    </div>
    <div className="skill-reading" aria-live="polite">
      <h3>{profile.skills[active][0]}</h3>
      <p>{branch.description}</p>
      <ul className="tech-list">{profile.skills[active][1].split(', ').map(t => <li key={t}>{t}</li>)}</ul>
      <a className="action-link" href={'#' + branch.project}>{branch.title}<ArrowRight size={16}/></a>
    </div>
    <details className="all-skills"><summary>View all skills</summary>{profile.skills.map(([group, tools]) => <p key={group}><b>{group}:</b> {tools}</p>)}</details>
  </div>
}
