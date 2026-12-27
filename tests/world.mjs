import { test } from 'node:test'
import assert from 'node:assert/strict'
import { localSeason, locations, seasons, readPreference, savePreference } from '../src/world.ts'

test('the seasonal calendar covers every month and wraps the year', () => {
  assert.deepEqual(Array.from({ length: 12 }, (_, i) => localSeason(i + 1)), [
    'winter','winter','spring','spring','spring','summer','summer','summer','autumn','autumn','autumn','winter',
  ])
  assert.equal(new Set(seasons.map(s => s.id)).size, 4)
})
test('atlas coordinates stay in the illustration and locations have unique targets', () => {
  assert.equal(new Set(locations.map(l => l.id)).size, 4)
  assert.equal(new Set(locations.map(l => l.target)).size, 4)
  for (const l of locations) {
    assert.ok(l.x > 0 && l.x < 100 && l.y > 0 && l.y < 100)
    assert.ok(l.description && l.action)
  }
})
test('stored preference validation and storage failures', () => {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
  const map = new Map()
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: {
    getItem: key => map.get(key) ?? null, setItem: (key, val) => map.set(key, val),
  } })
  try {
    assert.equal(readPreference('season', ['spring','winter'], 'winter'), 'winter')
    savePreference('season', 'spring')
    assert.equal(readPreference('season', ['spring','winter'], 'winter'), 'spring')
    savePreference('season', 'invalid')
    assert.equal(readPreference('season', ['spring','winter'], 'winter'), 'winter')
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, get() { throw new Error('blocked') } })
    assert.equal(readPreference('season', ['spring','winter'], 'winter'), 'winter')
    assert.doesNotThrow(() => savePreference('season','spring'))
  } finally {
    if (original) Object.defineProperty(globalThis, 'localStorage', original)
    else delete globalThis.localStorage
  }
})
