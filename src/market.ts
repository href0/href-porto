// One deterministic interleaving. Both buyers see the same snapshot before either write.
export function market(guarded: boolean, step: number) {
  const initial = 1
  let remaining = initial
  let sold = 0
  const orders = ['Bakery', 'Inn'].map((buyer, index) => {
    const observed = step > 0 ? initial : null
    let status = observed === null ? 'Ready' : 'Saw 1 sack'
    if (observed !== null && step >= index + 2) {
      const available = guarded ? remaining : observed
      if (available > 0) {
        remaining = available - 1
        sold++
        status = 'Confirmed'
      } else {
        status = 'Sold out'
      }
    }
    return { buyer, status }
  })
  return { remaining, sold, orders, oversold: sold > initial }
}
