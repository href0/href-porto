import { useState } from 'react'
import { ArrowRight, Check, RotateCcw, Wheat, X } from 'lucide-react'
import { market } from '../market'

export function LastSack() {
  const [step, setStep] = useState(0)
  const [guarded, setGuarded] = useState(false)
  const { orders, remaining, sold, oversold } = market(guarded, step)
  const next = ['Check stock', 'Sell to bakery', 'Process inn order', guarded ? 'Try the original' : 'Try the fix']
  const log = [
    'Two orders arrive together. Each shop wants the last sack of rice.',
    'Both shops see one sack. Neither has reserved it yet.',
    'The bakery takes the sack. The inn still has the old count.',
    oversold
      ? 'Two receipts, one sack. The inn wrote back its old count minus one. The ledger says zero, hiding the extra sale.'
      : 'The inn gets a sold-out reply. Checking stock and reserving it in one operation prevents a second sale.',
  ]
  function advance() {
    if (step === 3) { setGuarded(!guarded); setStep(0) }
    else setStep(step + 1)
  }
  return <section id="mill" className="mill" tabIndex={-1}>
    <div className="mill-inner">
      <div className="mill-intro">
        <small>Under the granary / Interactive simulation</small>
        <h2>The Last Sack</h2>
        <p>One sack of rice. Two orders. Can the system keep its promise?</p>
        <img className="cellar-art" src="/art-of-growing/cellar.webp" alt="Opening scene: a quiet wooden root cellar with one sack, a ledger and simple copper pipes." width="960" height="640" loading="lazy"/>
        <p className="simulation-note">A simplified browser model of a race condition, not a live database or a production architecture.</p>
        <a href="#erp" className="action-link">My work on inventory systems <ArrowRight size={17}/></a>
      </div>
      <div className="mill-console">
        <div className="console-header"><span>{guarded ? 'Guarded reservation' : 'Separate read and write'}</span><span>Step {step} / 3</span></div>
        <div className="ledger">
          <div className="stalls">
            {orders.map((order,i) => <div className={'stall stall-'+i} key={order.buyer}><b>{order.buyer}</b><strong>{order.status}</strong></div>)}
            <div className="stock"><Wheat size={28} aria-hidden="true"/><b>{remaining}</b><span>available</span></div>
          </div>
          <div className="flow-pipes" aria-hidden="true">
            <div className={'pipe ' + (step >= 1 ? 'pipe-active' : '')}><i key={'l'+step}/></div>
            <div className={'pipe ' + (step >= 1 ? 'pipe-active' : '') + (step === 3 && guarded ? ' blocked' : '')}><i key={'r'+step}/></div>
          </div>
          <div className="ledger-result" aria-live="polite" aria-atomic="true">
            <strong className={step === 3 ? oversold ? 'failure' : 'success' : ''}>{step === 3 && (oversold ? <X size={18}/> : <Check size={18}/>)}{sold} confirmed / 1 available at opening</strong>
            <p>{log[step]}</p>
          </div>
        </div>
        <div className="play"><button className="primary-play" onClick={advance}>{next[step]} <ArrowRight size={18}/></button><button onClick={() => {setStep(0); setGuarded(false)}}><RotateCcw size={16}/> Reset</button></div>
        <div className="step-track" aria-hidden="true">{[0,1,2,3].map(i => <span key={i} className={step >= i ? 'complete' : ''}/>)}</div>
      </div>
    </div>
  </section>
}
