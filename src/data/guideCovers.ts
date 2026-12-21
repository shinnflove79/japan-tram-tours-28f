import { getRailPhoto } from '@/data/railPhotos'
import guidePhotos from '@/data/guidePhotos.json' with { type: 'json' }
import { asSupportedLocale } from '@/utils/localeRouting'

export { guidePhotos }
export type GuidePhoto = (typeof guidePhotos)[number] & { alt: string; caption: string }

const coverRailIds: Partial<Record<string, string>> = {
  'best-sightseeing-trains-in-japan': 'sagano-romantic-train',
  'best-tram-rides-in-japan': 'sapporo-streetcar',
  'plan-a-scenic-tram-day': 'toyohashi-tram',
}

export function getGuideCover(slug: string, locale: string) {
  const guide = guidePhotos.find(photo => photo.entryId === slug)
  if (guide) return { ...guide, ...guide.copy[asSupportedLocale(locale) ?? 'en'] }
  const entryId = coverRailIds[slug]
  return entryId ? getRailPhoto(entryId, locale) : undefined
}
