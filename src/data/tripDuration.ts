import type { TripData } from './railTripView'

type DurationFacts = Pick<TripData, 'steps' | 'connectionBufferMinutes'>

export function tripMinutes(trip: DurationFacts, branch: string): [number, number] {
  const steps = trip.steps.filter(({ group }) => group === 'main' || group === branch)
  return steps.reduce<[number, number]>(([min, max], { minutes }) => [min + minutes[0], max + minutes[1]],
    [trip.connectionBufferMinutes[0], trip.connectionBufferMinutes[1]])
}

export function tripDuration(trip: DurationFacts, branch: string) {
  const [min, max] = tripMinutes(trip, branch)
  return { typicalHours: Math.round((min + max) / 60) / 2, planningHours: Math.ceil(max / 30) / 2 }
}
