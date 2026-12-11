import { describe, expect, it } from 'vitest'
import {
  getAllTransportGuidesWithTranslations,
  getAllTramsWithTranslations,
  getTransportGuideWithTranslations,
  getTramWithTranslations,
} from '@/utils/tramHelper'

describe('Tokushima transport guide', () => {
  it.each([
    ['en', 'Tokushima Transport Guide', 'Minami-Okisu', 'Higashi-Okisu'],
    ['ja', '徳島の交通ガイド', '南沖洲', '東沖洲'],
    ['zh-TW', '德島交通指南', '南沖洲', '東沖洲'],
  ])('keeps the two ferry connections distinct in %s', (locale, title, south, east) => {
    const guide = getTransportGuideWithTranslations('tokushima-tram', locale)

    expect(guide).toMatchObject({
      kind: 'transport_guide',
      region: 'Shikoku',
      imageUrl: '/images/trams/tokushima-transport-illustration.png',
    })
    expect(guide?.name).toContain(title)
    expect(guide?.imageNotice).toBeTruthy()
    expect(guide?.sections[2]?.text).toContain(south)
    expect(guide?.sections[2]?.links[0]?.url).toBe('https://nankai-ferry.co.jp/tokushima/')
    expect(guide?.sections[3]?.text).toContain(east)
    expect(guide?.sections[3]?.links[0]?.url).toBe('https://www.otf.jp/terminal/newtokushima/')
    expect(guide).not.toHaveProperty('bookingType')
    expect(guide).not.toHaveProperty('yearEstablished')
    expect(guide).not.toHaveProperty('company')
    expect(getTramWithTranslations('tokushima-tram', locale)).toBeUndefined()
    expect(getAllTramsWithTranslations(locale).map(({ id }) => id)).not.toContain('tokushima-tram')
    expect(getAllTransportGuidesWithTranslations(locale).map(({ id }) => id)).toEqual(['tokushima-tram'])
    expect(getTramWithTranslations('sakurajima-railway', locale)).toBeDefined()
  })
})
