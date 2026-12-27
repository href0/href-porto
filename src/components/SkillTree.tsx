import { useState } from 'react'
import { ArrowRight, Code2, Database, Network, Layers, Settings } from 'lucide-react'
import { STACK_GROUPS, stackItems, projects, experience, matchesTech } from '../content'
import type { StackGroupId } from '../content'

const icons = { languages: Code2, runtimes: Network, data: Database, orm: Layers, infra: Settings }
export function SkillTree() {
  const [group, setGroup] = useState<StackGroupId>('languages')
  const [selected, select] = useState('TypeScript')
  const skills = stackItems.filter(s => s.group === group)
  const skill = skills.find(s => s.name === selected) ?? skills[0]
  const work = projects.filter(p => matchesTech(skill.name, p.stack))
  const roles = experience.filter(e => matchesTech(skill.name, e.tech))
  function chooseGroup(id: StackGroupId) {
    setGroup(id)
    select(stackItems.find(s => s.group === id)!.name)
  }
  function chooseSkill(name: string) {
    const target = stackItems.find(s => s.name === name)
    if (target) {setGroup(target.group);select(target.name)}
  }
  return <div className="skill-tree">
    <div className="skill-root"><Network size={19} aria-hidden="true"/> Backend engineering</div>
    <div className="skill-branches expanded" role="group" aria-label="Skill domains">
      {STACK_GROUPS.map(g => {
        const Icon = icons[g.id]
        return <button key={g.id} aria-pressed={group === g.id} onClick={() => chooseGroup(g.id)}><Icon size={21} aria-hidden="true"/><span>{g.label}</span></button>
      })}
    </div>
    <div className="skill-selectors" role="group" aria-label="Technologies">
      {skills.map(s => <button key={s.name} aria-pressed={s.name === skill.name} onClick={() => select(s.name)}>{s.name}</button>)}
    </div>
    <div className="skill-reading" aria-live="polite">
      <h3>{skill.name}</h3>
      <p>{skill.lore}</p>
      <h4>Works with</h4>
      <ul className="tech-list synergy-list">{skill.synergies.map(t => <li key={t}>{stackItems.some(s => s.name === t) ? <button onClick={() => chooseSkill(t)}>{t} <ArrowRight size={13} aria-hidden="true"/></button> : t}</li>)}</ul>
      {(work.length > 0 || roles.length > 0) && <div className="skill-evidence">
        <h4>Related work</h4>
        {work.map(p => <a key={p.id} className="action-link" href={'#'+p.id}>{p.name}<ArrowRight size={16} aria-hidden="true"/></a>)}
        {roles.map(r => <a key={r.id} className="action-link" href={'#'+r.id}>{r.shortOrg} — {r.role}<ArrowRight size={16} aria-hidden="true"/></a>)}
      </div>}
    </div>
    <details className="all-skills"><summary>View complete technology index</summary>{STACK_GROUPS.map(g => <div key={g.id}><h4>{g.label}</h4><ul className="tech-list">{stackItems.filter(s => s.group === g.id).map(s => <li key={s.name}><button onClick={() => chooseSkill(s.name)}>{s.name}</button></li>)}</ul></div>)}</details>
  </div>
}
