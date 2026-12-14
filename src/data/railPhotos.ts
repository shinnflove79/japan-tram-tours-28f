import imageCreditsCopy from './imageCreditsCopy.json' with { type: 'json' }
import railPhotos from './railPhotos.json' with { type: 'json' }
import { asSupportedLocale } from '@/utils/localeRouting'

export { imageCreditsCopy, railPhotos }

export function getRailPhoto(entryId: string, locale: string) {
  const asset = railPhotos.find((photo) => photo.entryId === entryId)
  return asset && { ...asset, ...asset.copy[asSupportedLocale(locale) ?? 'en'] }
}

export type RailPhoto = NonNullable<ReturnType<typeof getRailPhoto>>
