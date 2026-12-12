import { describe, expect, it } from 'vitest'
import { getAllTramsWithTranslations } from '@/utils/tramHelper'

const affectedIds = [
  'berumonta-train',
  'eizan-rail',
  'hakodate-tram',
  'hello-kitty-haruka',
  'hiroshima-electric',
  'jr-azusa-kaiji-fuji',
  'jr-hitachi-tokiwa',
  'jr-nikko-kinugawa',
  'jr-sazanami-wakashio',
  'kagoshima-tram',
  'kitaro-train',
  'kochi-tram',
  'kotoden',
  'kumamoto-tram',
  'okayama-tram',
  'sagano-romantic-train',
  'sapporo-streetcar',
  'sl-yamaguchi',
  'tateyama-kurobe',
  'toden-arakawa',
  'toyama-chiho',
  'twilight-express-mizukaze',
  'west-express-ginga',
]

describe('illustrations for reviewed railway images', () => {
  it.each([
    ['en', 'Generic train illustration · not a photo of this train'],
    ['ja', '列車のイメージ図（実車の写真ではありません）'],
    ['zh-TW', '通用列車示意圖，並非實車照片'],
  ])('maps only the approved trains in %s and retains their sharing images', (locale, notice) => {
    const illustrated = getAllTramsWithTranslations(locale).filter((tram) => tram.illustration)
    expect(illustrated.map((tram) => tram.id).sort()).toEqual(affectedIds)
    for (const tram of illustrated) {
      expect(tram.illustration).toEqual({ src: '/images/trams/rail-illustration.png', notice })
      expect(tram.imageUrl).toBe(`/images/trams/${tram.id}.jpg`)
    }
  })
})
