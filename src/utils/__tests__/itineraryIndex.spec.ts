import { expect, it } from 'vitest'
import { hakoneRailTrip } from '@/data/railTrip'
import enoden from '@/data/enodenRailTrip.json'
import { routeTimes } from '@/data/saganoTrip'
import { tripDuration } from '@/data/tripDuration'
import { enodenTripRoute, getRailTripForRail, hakoneTripRoute, saganoTripRoute } from '@/data/railTripRoute.mjs'
import { buildLocalizedPath, getPageMetadata } from '@/seo/pageMetadata.mjs'

it('keeps lightweight itinerary times consistent with the current editorial facts', () => {
  expect(hakoneTripRoute.durationHours).toEqual(hakoneRailTrip.durationHours.direct)
  expect(enodenTripRoute.durationHours).toEqual([tripDuration(enoden, 'direct').typicalHours])
  expect(saganoTripRoute.durationHours).toEqual([routeTimes.B.typicalHours])
  expect(getRailTripForRail('sagano-romantic-train')).toBe(saganoTripRoute)
  expect(getRailTripForRail('okayama-tram')).toBeUndefined()
})

it.each(['en', 'ja', 'zh-TW'] as const)('builds localized collection and article breadcrumbs for %s', locale => {
  const hub = 'https://japanluxtrain.com' + buildLocalizedPath('/travel-guides', locale)
  const metadata = getPageMetadata('/travel-guides', locale)
  expect(metadata).toMatchObject({ canonical: hub, indexable: true })
  expect(metadata?.alternates).toHaveLength(4)
  const [collection, hubBreadcrumb] = JSON.parse(metadata?.structuredData ?? '{}')['@graph']
  expect(collection).toMatchObject({ '@type': 'CollectionPage', url: hub })
  expect(hubBreadcrumb.itemListElement.map(({ item }: {item: string}) => item)).toEqual([
    new URL(buildLocalizedPath('/', locale), hub).href, hub,
  ])
  const trip = getPageMetadata(saganoTripRoute.path, locale)
  const [article, breadcrumb] = JSON.parse(trip?.structuredData ?? '{}')['@graph']
  expect(article).toMatchObject({ '@type': 'Article', mainEntityOfPage: trip?.canonical })
  expect(breadcrumb.itemListElement[1].item).toBe(hub)
  expect(breadcrumb.itemListElement[2].item).toBe(trip?.canonical)
})
