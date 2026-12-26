import { test } from 'node:test'
import assert from 'node:assert/strict'
import { settlement, manifest, patrol, validateSpell } from '../src/scenarios.ts'

test('payment failure holds stock until compensated', () => {
  assert.equal(settlement(false, false).stock, 'Held')
  assert.equal(settlement(false, true).available, 1)
  assert.equal(settlement(true, false).stock, 'Dispatched')
})
test('preflight requires an integer port within range', () => {
  for (const p of ['0', '', '1.5', '65536', 'NaN']) assert.equal(validateSpell(p), false)
  for (const p of ['1', '8080', '65535']) assert.equal(validateSpell(p), true)
})
test('lost acknowledgment and repeat delivery', () => {
  assert.equal(manifest(1, false).pending, true)
  assert.equal(manifest(2, false).shipped, 2)
  assert.equal(manifest(2, false).duplicates, 1)
  assert.equal(manifest(2, true).duplicates, 0)
  assert.equal(manifest(2, true).shipped, 1)
  assert.equal(manifest(2, true).pending, false)
})
test('preserve accumulated work on restart and drain without going negative', () => {
  const before = patrol(2, false).backlog
  assert.equal(before, 10)
  assert.equal(patrol(0, true, before).backlog, before)
  assert.equal(patrol(1, true, before).backlog, 8)
  assert.equal(patrol(6, true, before).backlog, 0)
})
