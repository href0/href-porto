export function validateSpell(port: string) {
  const value = Number(port)
  return /^\d+$/.test(port) && value >= 1 && value <= 65535
}

export function manifest(attempts: number, deduplicate: boolean) {
  const shipped = deduplicate ? Math.min(1, attempts) : attempts
  return { shipped, pending: attempts < 2, duplicates: Math.max(0, shipped - 1) }
}

// Each tick adds two jobs. A stalled worker must be diagnosed before recovery.
export function patrol(tick: number, repaired: boolean, initial = 6) {
  const backlog = Math.max(0, initial + tick * (repaired ? -2 : 2))
  return { backlog, served: repaired ? 4 : 0 }
}

export function settlement(paid: boolean, release: boolean) {
  return {
    invoice: paid ? 'Paid' : 'Declined',
    stock: paid ? 'Dispatched' : release ? 'Released' : 'Held',
    available: !paid && release ? 1 : 0,
  }
}
