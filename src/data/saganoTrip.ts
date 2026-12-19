import facts from './saganoRailTrip.json'
import { tripDuration, tripMinutes } from './tripDuration'

export { facts }

const short = facts.steps.slice(0, facts.steps.findIndex(step => step.id === facts.shortExit) + 1)
const shortTrip = { ...facts, steps: short }
export const routeTimes = {
  A: { minutes: tripMinutes(shortTrip, 'direct'), ...tripDuration(shortTrip, 'direct') },
  B: { minutes: tripMinutes(facts, 'direct'), ...tripDuration(facts, 'direct') },
  C: { minutes: tripMinutes(facts, 'boat'), ...tripDuration(facts, 'boat') },
}

export function tokyoDate(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en', {
    timeZone: 'Asia/Tokyo', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(date)
  const get = (type: string) => parts.find(part => part.type === type)?.value
  return `${get('year')}-${get('month')}-${get('day')}`
}

export function farePeriodOn(date: string) {
  const { legacy, closed, planned } = facts.periods
  if (date >= legacy.starts && date <= legacy.ends) return 'legacy'
  if (date >= closed.starts && date <= closed.ends) return 'closed'
  if (date >= planned.starts) return 'planned'
  return 'unverified'
}

export function adultTransport(railFare: number) {
  const { jr, bus, boat } = facts.components
  return { A: railFare + jr, B: railFare + jr, C: railFare + bus + boat }
}
