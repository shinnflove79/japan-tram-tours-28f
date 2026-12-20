import { getRailPhoto } from '@/data/railPhotos'

const coverRailIds: Partial<Record<string, { railId: string; featuredOnly?: boolean }>> = {
  'best-sightseeing-trains-in-japan': { railId: 'sagano-romantic-train' },
  'plan-a-scenic-tram-day': { railId: 'toyohashi-tram', featuredOnly: true },
}

export function getGuideCover(slug: string, locale: string, featured = false) {
  const cover = coverRailIds[slug]
  if (!cover || (cover.featuredOnly && !featured)) return undefined
  return getRailPhoto(cover.railId, locale)
}
