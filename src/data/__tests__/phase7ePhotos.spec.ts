import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { getRailPhoto, railPhotos } from '@/data/railPhotos'
import { getRailShareImage } from '@/seo/pageMetadata.mjs'

const locales = ['en', 'ja', 'zh-TW'] as const
const selected = [
  'twilight-express-mizukaze', 'west-express-ginga', 'jr-azusa-kaiji-fuji',
  'jr-hitachi-tokiwa', 'jr-nikko-kinugawa', 'jr-sazanami-wakashio',
  'sagano-romantic-train', 'tateyama-kurobe', 'kochi-tram', 'sapporo-streetcar',
]
const shareHolds = [
  'west-express-ginga', 'jr-nikko-kinugawa', 'sagano-romantic-train', 'sapporo-streetcar',
]
const dimensions = { card: [640, 360], medium: [960, 540], detail: [1280, 720] }
const budgets = { card: 80_000, medium: 130_000, detail: 200_000 }

describe('Phase 7-E first photo release', () => {
  it('adds ten unique photo mappings with the responsive WebP sizes and budgets', () => {
    expect(railPhotos.filter(photo => selected.includes(photo.entryId))).toHaveLength(10)
    expect(new Set(railPhotos.map((photo) => photo.entryId)).size).toBe(railPhotos.length)
    expect(getRailPhoto('sagano-romantic-train', 'en')?.authorUrl).toBe('https://commons.wikimedia.org/wiki/Special:PermanentLink/1213923561')
    for (const id of selected) {
      const photo = getRailPhoto(id, 'en')!
      expect(photo.author).toBeTruthy()
      expect(photo.source).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/)
      expect(photo.licenseUrl).toMatch(/^https:\/\//)
      for (const kind of Object.keys(dimensions) as (keyof typeof dimensions)[]) {
        const resource = photo.variants[kind]
        expect([resource.width, resource.height]).toEqual(dimensions[kind])
        const bytes = readFileSync(join('public', resource.src))
        expect(bytes.subarray(0, 4).toString()).toBe('RIFF')
        expect(bytes.subarray(8, 12).toString()).toBe('WEBP')
        expect(bytes.length).toBeLessThanOrEqual(budgets[kind])
      }
    }
  })

  it.each(locales)('identifies the Wakashio and Tateyama ropeway accurately in %s', (locale) => {
    const wakashio = getRailPhoto('jr-sazanami-wakashio', locale)!
    expect(wakashio.id).toBe('wakashio-e257-kasai')
    expect(wakashio.captured).toBe('2011-09-11')
    expect(wakashio.licenseName).toBe('Public domain')
    expect(wakashio.caption).toMatch(/Wakashio|わかしお|若潮/)
    expect(wakashio.caption).not.toMatch(/Shiosai|しおさい|潮騷/)
    const ropeway = getRailPhoto('tateyama-kurobe', locale)!
    expect(ropeway.caption).toMatch(/Ropeway|ロープウェイ|空中纜車/)
    expect(ropeway.caption).not.toMatch(/trolleybus|トロリーバス|無軌電車/)
  })

  it.each(locales)('keeps separate website and sharing decisions in %s', (locale) => {
    for (const id of selected) {
      const photo = getRailPhoto(id, locale)!
      const share = getRailShareImage(`/tram/${id}`, locale)!
      if (shareHolds.includes(id)) {
        expect(share.path).toContain('rail-illustration-')
      } else {
        expect(share.path).toContain(`/${photo.id}-`)
        expect(share.alt).toContain(photo.caption)
        expect(share.alt).toContain(photo.author)
      }
    }
  })
})
