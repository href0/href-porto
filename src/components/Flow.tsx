import { Fragment } from 'react'
import type { FlowColumn } from '../presentation'

export function Flow({ columns }: { columns: FlowColumn[] }) {
  return (
    <div className="flow">
      {columns.map((c, i) => (
        <Fragment key={i}>
          {i > 0 && <div className="lk" aria-hidden="true" />}
          <div className="col">
            {c.nodes.map((n, j) => <div key={j} className={c.key ? 'node k' : 'node'}>{n}</div>)}
          </div>
        </Fragment>
      ))}
    </div>
  )
}
