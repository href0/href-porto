import { experience } from './content'
import { slotLooks } from './presentation'

// One save slot per experience record, newest first, as ordered in content.ts.
export const slots = experience.map((e) => {
  const look = slotLooks.find((l) => l.company === e.company)
  if (!look) throw new Error(`No look for ${e.company}`)
  return { ...e, ...look }
})
