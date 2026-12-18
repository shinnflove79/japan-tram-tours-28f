import { describe, expect, it } from 'vitest'
import trip from '@/data/enodenRailTrip.json'
import { enodenTripFares, enodenVisitCosts } from '@/data/enodenTripFares'
import { enodenTripRoute, getRailTripRoute } from '@/data/railTripRoute.mjs'
import { getPageMetadata } from '@/seo/pageMetadata.mjs'

describe('Enoden day itinerary', () => {
  it.each([['direct', 'fujisawa'], ['coast', 'kamakura']])('is continuous via %s', (branch, destination) => {
    const main = trip.steps.filter(({ group }) => group === 'main')
    const steps = [...main, ...trip.steps.filter(({ group }) => group === branch)]
    expect(steps[0].from).toBe('kamakura')
    expect(main.at(-1)?.to).toBe('enoshima')
    for (const [index, step] of steps.slice(1).entries()) expect(step.from).toBe(steps[index].to)
    expect(steps.at(-1)?.to).toBe(destination)
  })

  it('compares verified ordinary fare totals and the same-day pass', () => {
    expect(enodenTripFares.direct).toEqual([200, 260, 220])
    expect(enodenTripFares.extension).toEqual([200, 260, 220, 260])
    expect(trip.fares.dayPass).toBe(800)
    expect(enodenVisitCosts).toEqual({ direct: 1380, extension: 1500 })
    expect(trip.hours.haseWinter).toEqual(['08:00', '17:00', '16:30'])
    expect(trip.hours.buddhaSummer).toEqual(['08:00', '17:30', '17:15'])
  })

  it.each(['en', 'ja', 'zh-TW'] as const)('localizes the same route and its SEO in %s', (locale) => {
    expect(getRailTripRoute(enodenTripRoute.path)?.railId).toBe('enoden')
    for (const step of trip.steps) expect(step.text[locale]).not.toBe('')
    const seo = getPageMetadata(enodenTripRoute.path, locale)
    expect(seo?.indexable).toBe(true)
    expect(seo?.canonical).toMatch(/insights\/enoden-one-day$/)
    expect(seo?.shareImage).toBeDefined()
    expect(seo?.alternates).toHaveLength(4)
    const [article, breadcrumb] = JSON.parse(seo?.structuredData ?? '{}')['@graph']
    expect(article).toMatchObject({ '@type': 'Article', inLanguage: locale })
    expect(breadcrumb.itemListElement[1].item).toBe(seo?.canonical)
  })
})
