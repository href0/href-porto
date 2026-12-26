import { useState } from 'react'
import { profile } from '../content'
import { offDuty } from '../presentation'
import { ExtLink } from './Chips'

type Props = { onMail: () => void; guild: string; quest: string; arms: string[] }

export function GuildCard({ onMail, guild, quest, arms }: Props) {
  const [back, setBack] = useState(false)
  return (
    <aside className="cardwrap" aria-label="Guild member card">
      <div className="card">
        {back ? (
          <>
            <div className="tag">Guild member card · back</div>
            <h1>Off the guild</h1>
            <div className="back">
              <p>Outside work I play:</p>
              <ul>{offDuty.map((g) => <li key={g}>{g}</li>)}</ul>
              <p>This page borrows the feel of those games: a member card and a save screen. Nothing here is taken from them.</p>
            </div>
          </>
        ) : (
          <>
            <div className="tag">Guild member card · byhref</div>
            <h1>{profile.name}</h1>
            <dl>
              <dt>Class</dt><dd>{profile.role}</dd>
              <dt>Guild</dt><dd>{guild}</dd>
              <dt className="opt">Quest</dt><dd className="opt">{quest}</dd>
              <dt>Base</dt><dd>{profile.location}</dd>
              <dt className="opt">Since</dt><dd className="opt">2019</dd>
              <dt>Arms</dt><dd>{arms.join(' · ')}</dd>
            </dl>
            <div className="btns">
              <ExtLink href={profile.resume} className="b main">Résumé</ExtLink>
              <button className="b" type="button" onClick={onMail}>Mail</button>
              <ExtLink href={profile.github}>GitHub</ExtLink>
              <ExtLink href={profile.linkedin}>LinkedIn</ExtLink>
            </div>
          </>
        )}
        <button className="turn" type="button" onClick={() => setBack(!back)}>
          {back ? 'Turn the card back' : 'Turn the card over'}
        </button>
      </div>
    </aside>
  )
}
