import { describe, expect, it } from 'vitest'
import enoden from '@/data/enodenRailTrip.json'
import hakone from '@/data/hakoneRailTrip.json'
import { tripDuration, tripMinutes } from '@/data/tripDuration'

describe('Published itinerary durations', () => {
  it.each([['direct', [303, 439], 6, 7.5], ['coast', [342, 501], 7, 8.5]] as const)(
    'covers all Enoden %s steps and waiting time', (branch, minutes, typicalHours, planningHours) => {
      expect(tripMinutes(enoden, branch)).toEqual(minutes)
      expect(tripDuration(enoden, branch)).toEqual({ typicalHours, planningHours })
      expect(planningHours * 60).toBeGreaterThanOrEqual(minutes[1])
    },
  )

  it.each([['direct', [214, 294]], ['gora', [267, 357]]] as const)(
    'keeps the Hakone %s estimate within a half-hour of the modeled upper bound', (branch, minutes) => {
      expect(tripMinutes(hakone, branch)).toEqual(minutes)
      const topMinutes = hakone.durationHours[branch][1] * 60
      expect(topMinutes).toBeGreaterThanOrEqual(minutes[1])
      expect(topMinutes - minutes[1]).toBeLessThan(30)
    },
  )
})
