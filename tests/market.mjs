import { test } from 'node:test'
import assert from 'node:assert/strict'
import { market } from '../src/market.ts'

test('both clients see the same stock, then the bakery buys first', () => {
  for (const guarded of [true, false]) {
    assert.equal(market(guarded, 0).remaining, 1)
    assert.deepEqual(market(guarded, 1).orders.map(o => o.status), ['Saw 1 sack', 'Saw 1 sack'])
    assert.equal(market(guarded, 2).sold, 1)
    assert.equal(market(guarded, 2).remaining, 0)
  }
})
test('a stale write hides overselling, a guarded reservation refuses the second order', () => {
  assert.equal(market(false, 3).sold, 2)
  assert.equal(market(false, 3).oversold, true)
  assert.equal(market(true, 3).orders[1].status, 'Sold out')
  assert.equal(market(true, 3).sold, 1)
  assert.equal(market(true, 3).oversold, false)
})
