import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseRoute, hrefFor } from '../src/routes.ts'
import { projects, experience, stackItems, STACK_GROUPS, profile, CONTACT_CHANNELS, offDutyGames } from '../src/content.ts'
test('Almanac content retains every project, role, technical group, education and contact channel',()=>{
 assert.equal(projects.length,7);assert.equal(experience.length,5);assert.equal(STACK_GROUPS.length,5);assert.equal(stackItems.length,30)
 assert.equal(CONTACT_CHANNELS.length,4);assert.equal(offDutyGames.length,4);assert.ok(profile.education.degree)
 assert.ok(projects.every(p=>p.problemBefore&&p.decisions.length&&p.contributions.length&&p.stack.length))
 assert.ok(experience.every(e=>e.period&&e.highlights.length&&e.flow.length))
})
test('every case and role has a shareable page, old links and query routes work',()=>{
 for(const p of projects)assert.deepEqual(parseRoute(hrefFor('projects',p.id)),{page:'projects',item:p.id})
 for(const e of experience)assert.deepEqual(parseRoute(hrefFor('experience',e.id)),{page:'experience',item:e.id})
 assert.deepEqual(parseRoute('#atlas'),{page:'projects'})
 assert.deepEqual(parseRoute('#workshop'),{page:'projects',item:'open-source'})
 assert.deepEqual(parseRoute('','?quest=lnest'),{page:'projects',item:'platform-framework'})
 assert.deepEqual(parseRoute('','?job=nashta'),{page:'experience',item:'nashta'})
 assert.deepEqual(parseRoute('','?tab=shipping'),{page:'contact'})
 assert.deepEqual(parseRoute('#/projects/open-source'),{page:'projects',item:'open-source'})
 assert.deepEqual(parseRoute('#/contact'),{page:'contact'})
 assert.deepEqual(parseRoute('#invalid'),{page:'home'})
 assert.deepEqual(parseRoute('#constructor'),{page:'home'})
})

test('off-duty preferences match the owner’s confirmed order and Dota role',()=>{
 assert.deepEqual(offDutyGames.map(g=>g.title),['Dota 2','Ragnarok Online','Harvest Moon: Back to Nature','Stronghold Crusader'])
 assert.match(offDutyGames[0].role,/Position 1 Carry/)
 assert.match(offDutyGames[0].role,/Turbo/)
 assert.deepEqual(offDutyGames[0].favoriteHeroes,['Drow Ranger (Traxex)','Jakiro','Juggernaut'])
 assert.match(profile.rpgClass,/Pos-1 Carry/)
})
