import { getRailPhoto } from '@/data/railPhotos'

const coverRailIds: Partial<Record<string, string>> = {
  'best-sightseeing-trains-in-japan': 'sagano-romantic-train',
}

export function getGuideCover(slug: string, locale: string) {
  const railId = coverRailIds[slug]
  return railId ? getRailPhoto(railId, locale) : undefined
}
