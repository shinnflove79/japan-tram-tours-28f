import { describe, expect, it } from 'vitest'
import { hakoneRailTrip as trip, hakoneRailFares } from '@/data/railTrip'
import route from '@/data/railTripRoute.mjs'
import { getPageMetadata } from '@/seo/pageMetadata.mjs'

describe('Hakone day itinerary', () => {
  it.each(['direct', 'gora'])('forms a continuous round trip via the %s branch', (branch) => {
    const main = trip.steps.filter((step) => step.group === 'main')
    const returning = trip.steps.filter((step) => step.group === branch)
    const steps = [...main, ...returning]
    expect(main.at(-1)).toMatchObject({ id: 'walk-back', mode: 'walk', from: 'museum', to: 'forest' })
    expect(steps[0]?.from).toBe('yumoto')
    expect(steps.at(-1)?.to).toBe('yumoto')
    for (const [index, step] of steps.slice(1).entries()) expect(step.from).toBe(steps[index].to)
    expect(returning.map((step) => step.to)).toEqual(branch === 'gora' ? ['gora', 'gora', 'yumoto'] : ['yumoto'])
  })

  it('labels the optional Gora meal as lunch in all three languages', () => {
    expect(trip.steps.find(({ id }) => id === 'gora-lunch')?.mode).toBe('meal')
    expect([trip.copy.en.modes.meal, trip.copy.ja.modes.meal, trip.copy['zh-TW'].modes.meal])
      .toEqual(['Lunch', '昼食', '午餐'])
  })

  it('derives the checked train totals and keeps the museum admission separate', () => {
    expect(trip.fares).toEqual({ baseEachWay: 460, goraExtra: 160, goraBack: 460, museumOnsite: 2000, museumOnline: 1800 })
    expect(hakoneRailFares).toEqual({ direct: 920, viaGora: 1080 })
    expect(trip.museum).toEqual({ opens: '09:00', closes: '17:00', lastEntry: '16:30' })
    expect(trip.fallback.walkMinutes).toBe(6)
  })

  it.each(['en', 'ja', 'zh-TW'] as const)('has usable localized facts and candidate SEO for %s', (locale) => {
    for (const step of trip.steps) expect(step.text[locale]).not.toBe('')
    expect(trip.copy[locale].backup).toContain('{walk}')
    const metadata = getPageMetadata(route.path, locale)
    expect(metadata?.indexable).toBe(true)
    expect(metadata?.canonical).toMatch(/hakone-tozan-one-day$/)
    expect(metadata?.alternates.map(({ language }) => language)).toEqual(['en', 'ja', 'zh-Hant', 'x-default'])
    expect(metadata?.shareImage).toBeDefined()
    const [article, breadcrumb] = JSON.parse(metadata?.structuredData ?? '{}')['@graph']
    expect(article).toMatchObject({ '@type': 'Article', inLanguage: locale, headline: route.copy[locale].title })
    expect(breadcrumb).toMatchObject({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { position: 1 },
        { position: 2, item: 'https://japanluxtrain.com' + (locale === 'en' ? '' : locale === 'ja' ? '/ja' : '/zh-tw') + '/travel-guides' },
        { position: 3, name: route.copy[locale].title },
      ],
    })
  })
})
