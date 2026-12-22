import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { getRailPhoto, railPhotos } from '@/data/railPhotos'
import { getRailShareImage } from '@/seo/pageMetadata.mjs'
import { getAllTramsWithTranslations } from '@/utils/tramHelper'

const entries = {
  'detective-conan-train': ['jrw-tottori-north', '2025-09-28', 'CC0 1.0'],
  'kitaro-train': ['jrw-sakai-yumigahama', '2007-03-21', 'CC BY-SA 3.0'],
  'hakodate-tram': ['hakodate-car-530', '2019-01-27', 'CC0 1.0'],
  'kagoshima-tram': ['kagoshima-shiyakusho-tracks', '2018-05-04', 'CC BY-SA 4.0'],
  'toden-arakawa': ['toden-8906-arakawa', '2016-04-23', 'CC BY-SA 4.0'],
}
const variants = {
  card: [640, 360, 80_000],
  medium: [960, 540, 130_000],
  detail: [1280, 720, 200_000],
}
const locales = ['en', 'ja', 'zh-TW'] as const

describe('Phase 7-F photographs', () => {
  it('registers only the approved originals and budgeted derivatives', () => {
    const phase7GLastPhoto = railPhotos.findIndex((photo) => photo.entryId === 'okayama-tram')
    expect(phase7GLastPhoto).toBe(40)
    for (const [entry, [id, date, license]] of Object.entries(entries)) {
      const photo = getRailPhoto(entry, 'en')!
      expect([photo.id, photo.captured, photo.licenseName]).toEqual([id, date, license])
      for (const key of Object.keys(variants) as (keyof typeof variants)[]) {
        const [width, height, budget] = variants[key]
        const variant = photo.variants[key]
        expect([variant.width, variant.height]).toEqual([width, height])
        const bytes = readFileSync(join('public', variant.src))
        expect(bytes.subarray(8, 12).toString()).toBe('WEBP')
        expect(bytes.length).toBeLessThanOrEqual(budget)
      }
    }
    expect(getRailPhoto('toden-arakawa', 'en')).toHaveProperty('faceAnonymized', true)
    expect(getRailPhoto('kitaro-train', 'en')).toHaveProperty('showTitleInCredit', true)
  })

  it.each(locales)('keeps the localized sharing illustration and uses matching station copy in %s', (locale) => {
    for (const [id, [, date]] of Object.entries(entries)) {
      const photo = getRailPhoto(id, locale)!
      expect(photo.alt).toBeTruthy()
      expect(photo.caption).toContain(date.slice(0, 4))
      expect(getRailShareImage('/tram/' + id, locale)?.path).toBe(
        '/images/share/rail-illustration-' + locale.toLowerCase() + '-v1.jpg',
      )
    }
    const conan = getAllTramsWithTranslations(locale).find(({ id }) => id === 'detective-conan-train')
    expect(conan?.imageUrl).toBe('/images/trams/rail-illustration.png')
    expect(getRailPhoto('detective-conan-train', locale)?.caption).toMatch(/Tottori Station|鳥取駅|鳥取站/)
    expect(getRailPhoto('kitaro-train', locale)?.caption).toMatch(/Yumigahama|弓ケ浜駅|弓濱站/)
  })
})
