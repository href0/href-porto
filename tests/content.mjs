import { test } from 'node:test'
import assert from 'node:assert/strict'
import { profile, projects, experience, stackItems, STACK_GROUPS, matchesTech, offDutyGames, CONTACT_CHANNELS } from '../src/content.ts'
import { locations } from '../src/world.ts'
test('Almanac project and career IDs are unique, complete and preserve atlas targets', () => {
  assert.equal(projects.length, 7)
  assert.equal(experience.length, 5)
  assert.equal(new Set(projects.map(p => p.id)).size, 7)
  assert.equal(new Set(experience.map(e => e.id)).size, 5)
  for (const p of projects) assert.ok(p.description && p.problemBefore && p.contributions.length && p.decisions.length && p.stack.length)
  for (const e of experience) assert.ok(e.company && e.period && e.highlights.length && e.tech.length && e.flow.length)
  assert.equal(experience.filter(e => e.current).length, 1)
  for (const l of locations) assert.ok(l.target === 'mill' || projects.some(p => p.id === l.target))
})
test('complete skill catalog, education, hobbies and contact channels', () => {
  assert.equal(STACK_GROUPS.length, 5)
  assert.equal(stackItems.length, 30)
  assert.equal(new Set(stackItems.map(s => s.name)).size, stackItems.length)
  assert.ok(stackItems.every(s => STACK_GROUPS.some(g => g.id === s.group)))
  assert.ok(profile.education.degree)
  assert.equal(offDutyGames.length, 4)
  assert.equal(CONTACT_CHANNELS.length, 4)
  assert.ok(matchesTech('Redis / DragonFly', ['Redis']))
  assert.ok(matchesTech('Express.js', ['Express']))
})
