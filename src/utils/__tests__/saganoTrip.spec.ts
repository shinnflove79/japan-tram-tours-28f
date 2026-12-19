import { describe, expect, it } from 'vitest'
import { adultTransport, facts, farePeriodOn, routeTimes, tokyoDate } from '@/data/saganoTrip'
import { saganoTripRoute } from '@/data/railTripRoute.mjs'
import { getPageMetadata } from '@/seo/pageMetadata.mjs'

describe('Sagano trip', () => {
  it('keeps the routes connected and treats the short route as an exit before the Arashiyama walk', () => {
    const main = facts.steps.filter(step => step.group === 'main')
    const direct = facts.steps.filter(step => step.group === 'direct')
    const boat = facts.steps.filter(step => step.group === 'boat')
    const short = direct.slice(0, direct.findIndex(step => step.id === facts.shortExit) + 1)
    for (const route of [[...main, ...short], [...main, ...direct], [...main, ...boat]]) {
      expect(route[0].from).toBe(facts.start)
      expect(route.at(-1)?.to).toBe(facts.end)
      route.slice(1).forEach((step, index) => expect(step.from).toBe(route[index].to))
    }
    expect(boat.some(step => step.from === 'umahori')).toBe(false)
    expect(routeTimes).toEqual({
      A: { minutes: [73, 115], typicalHours: 1.5, planningHours: 2 },
      B: { minutes: [185, 310], typicalHours: 4, planningHours: 5.5 },
      C: { minutes: [270, 435], typicalHours: 6, planningHours: 7.5 },
    })
  })

  it('separates winter closure and announced fares using Tokyo dates', () => {
    expect(tokyoDate(new Date('2026-12-29T14:59:59Z'))).toBe('2026-12-29')
    expect(tokyoDate(new Date('2026-12-29T15:00:00Z'))).toBe('2026-12-30')
    expect(['2026-12-29', '2026-12-30', '2027-02-28', '2027-03-01'].map(farePeriodOn))
      .toEqual(['legacy', 'closed', 'closed', 'planned'])
    expect(facts.opening).toMatchObject({
      firstBooking: '2027-02-01', firstBookingTime: '10:00', advanceDays: 30, firstTrain: 3, firstDeparture: '10:02',
    })
    expect(adultTransport(facts.periods.legacy.adult)).toEqual({ A: 1080, B: 1080, C: 7380 })
    expect(adultTransport(facts.periods.planned.adult + facts.periods.planned.seatAdult))
      .toEqual({ A: 1700, B: 1700, C: 8000 })
    expect(facts.components.garden).toBe(500)
  })

  it.each(['en', 'ja', 'zh-TW'] as const)('has complete step, station and evidence labels in %s', locale => {
    for (const step of facts.steps) {
      expect(step.text[locale]).toBeTruthy()
      expect(facts.places[step.from as keyof typeof facts.places][locale]).toBeTruthy()
      expect(facts.places[step.to as keyof typeof facts.places][locale]).toBeTruthy()
    }
    for (const source of Object.values(facts.sources)) {
      expect(source.label[locale]).toBeTruthy()
      expect(source.url).toMatch(/^https:\/\//)
    }
    expect(getPageMetadata(saganoTripRoute.path, locale)?.title).toContain(saganoTripRoute.copy[locale].title)
  })
})
