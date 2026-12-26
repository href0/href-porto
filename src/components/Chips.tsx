export function Chips({ items }: { items: string[] }) {
  return <div className="chips">{items.map((t) => <span key={t}>{t}</span>)}</div>
}

export function ExtLink({ href, children, className = 'b' }: { href: string; children: React.ReactNode; className?: string }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}
