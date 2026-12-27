import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import { calendarSeason, resolveSeason, actualTime, seasonKeys, seasonIcon, seasonLandscape, seasonSoundtrack, seasonFavicon, syncSeasonFavicon } from '../src/seasonal.ts'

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

function mockFaviconDocument() {
 const links = []
 return {
  documentElement: { dataset: {} },
  links,
  head: { append(link) { links.push(link) } },
  createElement(tag) {
   assert.equal(tag, 'link')
   return { sizes: new Set(), getAttribute(name) { return this[name] ?? null }, setAttribute(name, value) { this[name] = value } }
  },
  getElementById(id) { return links.find(link => link.id === id) ?? null },
 }
}

test('the four seasonal favicons are self-contained outlines and the stable fallback is square PNG',()=>{
 const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
 assert.match(html,/<link id="brand-favicon" rel="icon" href="\/favicon\.png" type="image\/png" sizes="96x96"\s*\/>/)
 const paths=[]
 for (const season of seasonKeys) {
  const path=seasonFavicon(season)
  const svg=readFileSync(new URL('../public'+path,import.meta.url),'utf8')
  assert.match(svg, /viewBox="0 0 64 64"/)
  assert.match(svg, /<path fill="#f7efdb" d="/)
  assert.doesNotMatch(svg, /<text|<image|@font-face|href=|<script/i)
  assert.ok(svg.length<3000)
  paths.push(svg)
 }
 assert.equal(new Set(paths).size,4)
 const logo=readFileSync(new URL('../public/favicon.png',import.meta.url))
 assert.equal(logo.toString('hex',0,8),'89504e470d0a1a0a')
 assert.equal(logo.readUInt32BE(16),96)
 assert.equal(logo.readUInt32BE(20),96)
})

test('one dynamic favicon follows manual changes without replacing stable fallback',()=>{
 const doc=mockFaviconDocument()
 const stable={id:'brand-favicon',href:'/favicon.png'}
 doc.links.push(stable)
 for (const season of seasonKeys) {
  syncSeasonFavicon(season,doc)
  const icon=doc.getElementById('season-favicon')
  assert.equal(icon.href,seasonFavicon(season))
  assert.equal(icon.type,'image/svg+xml')
  assert.ok(icon.sizes.has('any'))
  assert.equal(doc.links.length,2)
  assert.equal(stable.href,'/favicon.png')
 }
})

test('prepaint uses same season logic and respects explicit preference, not legacy default',()=>{
 const html=readFileSync(new URL('../index.html',import.meta.url),'utf8')
 const script=html.match(/<script>([\s\S]*?)<\/script>/)[1]
 for(const month of [1,3,6,9,12]){
  const now=new Date(Date.UTC(2026,month-1,15))
  class FixedDate extends Date { constructor(){super(now)} }
  for(const choice of ['auto',...seasonKeys,'invalid']){
   const doc=mockFaviconDocument()
   const dataset=doc.documentElement.dataset
   const values={'byhref31-season':'"spring"','byhref31-season-choice':JSON.stringify(choice),'byhref31-theme':'"dark"'}
   vm.runInNewContext(script,{Date:FixedDate,Intl,localStorage:{getItem:key=>values[key]??null},document:doc})
   assert.equal(dataset.season,resolveSeason(choice==='invalid'?'auto':choice,now))
   assert.equal(dataset.theme,'dark')
   assert.equal(doc.getElementById('season-favicon').href,seasonFavicon(dataset.season))
  }
  const doc=mockFaviconDocument()
  const dataset=doc.documentElement.dataset
  vm.runInNewContext(script,{Date:FixedDate,Intl,localStorage:{getItem:()=>{throw Error('disabled')}},document:doc})
  assert.equal(dataset.season,calendarSeason(now))
  assert.equal(doc.getElementById('season-favicon').href,seasonFavicon(dataset.season))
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
