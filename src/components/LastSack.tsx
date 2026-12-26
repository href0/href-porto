import type { Town } from '../towns'
import { useState } from 'react'
import { ArrowRight, RotateCcw, Wheat } from 'lucide-react'
import { settlement } from '../scenarios'
import { market } from '../market'

function Checkout() {
  const [payment, pay] = useState<'declined' | 'paid' | 'released'>('declined')
  const result = settlement(payment === 'paid', payment === 'released')
  return <div className="ledger">
    <small>Order coordinator · Bakery</small>
    <output>Payment {result.invoice} · Stock {result.stock} · {result.available} available</output>
    <p>{payment === 'declined' ? 'The bakery reserved the sack, but payment failed. Retry payment or undo the reservation.'
      : payment === 'paid' ? 'Payment succeeded. The coordinator dispatched the reserved sack once.'
      : 'The coordinator compensated for the failed payment by releasing the reservation. The inn can now order.'}</p>
    {payment === 'declined' && <div className="play">
      <button onClick={() => pay('released')}>Release stock</button>
      <button onClick={() => pay('paid')}>Retry payment</button>
    </div>}
  </div>
}

export function LastSack({ town }: { town: Extract<Town, {id: 'crownmarket'}> }) {
  const [step, setStep] = useState(0)
  const [guarded, setGuarded] = useState(false)
  const { orders, remaining, sold, oversold } = market(guarded, step)
  const next = ['Check stock', 'Sell to bakery', 'Process inn order', guarded ? 'Try the original' : 'Try the fix']
  const log = [
    town.dispatch,
    'Both shops see one sack. Neither has reserved it yet.',
    'The bakery takes the sack. The inn still has the old count.',
    oversold
      ? 'Two receipts, one sack. The inn wrote back its old count minus one. The ledger says zero, hiding the extra sale.'
      : 'The inn gets a sold-out reply. Checking stock and reserving it in one operation prevents a second sale.',
  ]
  function advance() {
    if (step === 3) {
      setGuarded(!guarded)
      setStep(1)
    } else setStep(step + 1)
  }
  return (
    <section id="mill" tabIndex={-1}>
      <small>{town.name} · Inventory simulation</small>
      <h2>The Last Sack</h2>
      <div className="ledger" aria-live="polite" aria-atomic="true">
        <small>{guarded ? 'Guarded reservation' : 'Separate read and write'} · {step}/3</small>
        <div className="stalls">
          <div>{orders[0].buyer}<strong>{orders[0].status}</strong></div>
          <div><Wheat size={28} aria-hidden="true"/>{remaining} left</div>
          <div>{orders[1].buyer}<strong>{orders[1].status}</strong></div>
        </div>
        <b>{sold} confirmed / 1 available at opening</b>
        <p>{log[step]}</p>
      </div>
      {guarded && step === 3 && <Checkout/>}
      <div className="play">
        <button onClick={advance}>{next[step]} <ArrowRight size={17}/></button>
        <button onClick={() => {setStep(0); setGuarded(false)}}><RotateCcw size={16}/> Reset</button>
      </div>
      <a href="#erp">My work on inventory systems ↓</a>
    </section>
  )
}
