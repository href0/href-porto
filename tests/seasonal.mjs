import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import { calendarSeason, resolveSeason, actualTime, seasonKeys, seasonIcon, seasonLandscape, seasonSoundtrack } from '../src/seasonal.ts'

test('fictional seasons follow all 12 months in Jakarta, including midnight boundary', () => {
 const expected = ['winter','winter','spring','spring','spring','summer','summer','summer','autumn','autumn','autumn','winter']
 for (let m=0;m<12;m++) assert.equal(calendarSeason(new Date(Date.UTC(2026,m,15))),expected[m])
 assert.equal(calendarSeason(new Date('2026-11-30T16:59:59Z')),'autumn')
 assert.equal(calendarSeason(new Date('2026-11-30T17:00:00Z')),'winter')
 const winter = new Date('2026-12-27T00:00:00Z')
 assert.equal(resolveSeason('auto',winter),'winter')
 for(const season of seasonKeys) assert.equal(resolveSeason(season,winter),season)
 assert.equal(actualTime('local',new Date('2026-12-27T00:00:00Z')),'morning')
 assert.equal(actualTime('night',winter),'night')
})

test('all 24 icons, 4 landscapes and 4 original soundtracks resolve to local assets',()=>{
 for(const season of seasonKeys){
  for(const path of [seasonLandscape(season),...Array.from({length:6},(_,i)=>seasonIcon(season,i))]){
   const b=readFileSync(new URL('../public'+path,import.meta.url))
   assert.equal(b.toString('ascii',0,4),'RIFF',path)
   assert.equal(b.toString('ascii',8,12),'WEBP',path)
  }
  assert.ok(readFileSync(new URL('../public'+seasonSoundtrack(season),import.meta.url)).length>0)
 }
})

test('prepaint uses same season logic and respects explicit preference, not legacy default',()=>{
 const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
 const script=html.match(/<script>([\s\S]*?)<\/script>/)[1]
 for(const month of [1,3,6,9,12]){
  const now=new Date(Date.UTC(2026,month-1,15))
  class FixedDate extends Date { constructor(){super(now)} }
  for(const choice of ['auto',...seasonKeys,'invalid']){
   const dataset={}
   const values={'byhref31-season':'"spring"','byhref31-season-choice':JSON.stringify(choice),'byhref31-theme':'"dark"'}
   vm.runInNewContext(script,{Date:FixedDate,Intl,localStorage:{getItem:key=>values[key]??null},document:{documentElement:{dataset}}})
   assert.equal(dataset.season,resolveSeason(choice==='invalid'?'auto':choice,now))
   assert.equal(dataset.theme,'dark')
  }
  const dataset={}
  vm.runInNewContext(script,{Date:FixedDate,Intl,localStorage:{getItem:()=>{throw Error('disabled')}},document:{documentElement:{dataset}}})
  assert.equal(dataset.season,calendarSeason(now))
 }
})

test('every seasonal light/dark palette has readable text and accents on both surfaces',()=>{
 const css=readFileSync(new URL('../src/index.css',import.meta.url),'utf8')
 function luminance(hex){
  const rgb=hex.match(/\w\w/g).map(v=>{const n=parseInt(v,16)/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4})
  return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2]
 }
 const blocks=[...css.matchAll(/html(?:\[data-theme=dark\])?\[data-season=(\w+)\]\s*\{([^}]+)\}/g)].filter(m=>m[2].includes('--season-detail'))
 assert.equal(blocks.length,8)
 for(const [,season,block] of blocks){
  const colors=Object.fromEntries([...block.matchAll(/--([\w-]+):#([0-9a-f]{6})\b/g)].map(([,key,val])=>[key,val]))
  for(const text of ['ink','muted','accent','season-detail'])for(const surface of ['paper','panel']){
   const a=luminance(colors[text]), b=luminance(colors[surface])
   assert.ok((Math.max(a,b)+.05)/(Math.min(a,b)+.05)>=4.5,season+' '+text+' / '+surface)
  }
 }
})
