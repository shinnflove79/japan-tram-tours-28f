import { expect, it } from 'vitest'
import { buyingEkiben, ekibenCulture } from '@/data/cultureRoutes.mjs'
import { getCulturePhoto, getCulturePhotoChanges } from '@/data/culturePhotos'
import { getPageMetadata } from '@/seo/pageMetadata.mjs'

it.each(['en', 'ja', 'zh-TW'] as const)('keeps ekiben image placement and share credits aligned in %s', (locale) => {
  const theme = getCulturePhoto(ekibenCulture.path, locale, 'card')
  const article = getCulturePhoto(buyingEkiben.path, locale)
  expect(theme?.id).toBe('culture-ekiben-iwate-beef')
  expect(article?.id).toBe('culture-ekiben-tokaido-shinkansen')
  expect(getCulturePhoto(buyingEkiben.path, locale, 'card')).toBeUndefined()
  for (const [path, photo] of [[ekibenCulture.path, theme], [buyingEkiben.path, article]] as const) {
    expect(photo?.licenseName).toBe('CC BY-SA 4.0')
    expect(photo?.author).toBe('くろふね')
    expect(getCulturePhotoChanges(path, locale)).toContain('CC BY-SA 4.0')
    expect(Object.values(photo!.variants).map(({ width, height }) => [width, height])).toEqual([[640, 360], [960, 540], [1280, 720]])
    expect(getPageMetadata(path, locale)?.shareImage).toEqual({
      path: `/images/share/${photo!.id}-${locale.toLowerCase()}-v1.jpg`,
      alt: `${photo!.caption} · くろふね · CC BY-SA 4.0`,
    })
  }
})
