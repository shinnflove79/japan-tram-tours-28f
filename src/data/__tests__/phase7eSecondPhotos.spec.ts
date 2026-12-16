import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { getRailPhoto, railPhotos } from '@/data/railPhotos'
import { getRailShareImage } from '@/seo/pageMetadata.mjs'

const vehicles = [
  'izukyu-saphir-odoriko', 'jr-odoriko', 'jr-kusatsu-shima', 'hiroshima-electric',
  'kotoden', 'kumamoto-tram', 'toyama-chiho',
]
const scenery = [
  'izukyu-resort21', 'hello-kitty-haruka', 'berumonta-train',
  'jr-east-holiday-express', 'eizan-rail', 'sl-yamaguchi',
]
const shareHolds = [
  'izukyu-resort21', 'hello-kitty-haruka', 'berumonta-train', 'hiroshima-electric',
  'eizan-rail',
]
const locales = ['en', 'ja', 'zh-TW'] as const
const variants = {
  card: { width: 640, height: 360, budget: 80_000 },
  medium: { width: 960, height: 540, budget: 130_000 },
  detail: { width: 1280, height: 720, budget: 200_000 },
}

describe('Phase 7-E second photo batch', () => {
  it('registers all 13 approved photos with three budgeted WebP variants', () => {
    expect(railPhotos).toHaveLength(35)
    expect(new Set(railPhotos.map(photo => photo.entryId)).size).toBe(35)
    for (const id of [...vehicles, ...scenery]) {
      const photo = getRailPhoto(id, 'en')!
      expect(photo.author).toBeTruthy()
      expect(photo.source).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/)
      for (const kind of Object.keys(variants) as (keyof typeof variants)[]) {
        const { budget, ...dimensions } = variants[kind]
        const { src, ...actual } = photo.variants[kind]
        expect(actual).toEqual(dimensions)
        const bytes = readFileSync(join('public', src))
        expect(bytes.subarray(8, 12).toString()).toBe('WEBP')
        expect(bytes.length).toBeLessThanOrEqual(budget)
      }
    }
    for (const id of ['hakodate-tram', 'kagoshima-tram', 'kitaro-train', 'toden-arakawa', 'okayama-tram', 'detective-conan-train']) {
      expect(getRailPhoto(id, 'en')).toBeUndefined()
    }
  })

  it.each(locales)('keeps approved sharing and scene captions distinct in %s', (locale) => {
    for (const id of [...vehicles, ...scenery]) {
      const photo = getRailPhoto(id, locale)!
      expect(photo.alt).toBeTruthy()
      expect(photo.caption).toBeTruthy()
      const share = getRailShareImage('/tram/' + id, locale)
      if (id === 'izukyu-resort21') {
        expect(share).toBeUndefined()
      } else if (shareHolds.includes(id)) {
        expect(share?.path).toContain('rail-illustration-')
      } else {
        expect(share?.path).toContain('/' + photo.id + '-')
        expect(share?.alt).toContain(photo.author)
        expect(share?.alt).toContain(photo.caption)
      }
    }
    expect(getRailPhoto('hello-kitty-haruka', locale)?.caption).toMatch(/Nankai|南海電車/)
    expect(getRailPhoto('toyama-chiho', locale)?.caption).toContain('2006')
  })
})
