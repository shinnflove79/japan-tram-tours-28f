import { getPageMetadata } from '@/seo/pageMetadata.mjs'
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
    expect(getAllTransportGuidesWithTranslations(locale).map(({ id }) => id)).toEqual([
      'jr-east-holiday-express', 'sakurajima-railway', 'tokushima-tram',
    ])
    expect(getTramWithTranslations('kagoshima-tram', locale)).toBeDefined()
  })
})

describe('Sakurajima transport guide', () => {
  it.each([
    ['en', 'Getting to Sakurajima', 'Suizokukan-guchi', 'Sakurajima Port', 'Yunohira Observatory'],
    ['ja', '桜島への行き方', '水族館口', '桜島港', '湯之平展望所'],
    ['zh-TW', '櫻島交通指南', '水族館口', '櫻島港', '湯之平展望所'],
  ])('preserves the city tram, ferry and island bus sequence in %s', (locale, title, stop, port, observatory) => {
    const guide = getTransportGuideWithTranslations('sakurajima-railway', locale)

    expect(guide).toMatchObject({
      kind: 'transport_guide',
      region: 'Kyushu',
      imageUrl: '/images/trams/sakurajima-transport-illustration.png',
      relatedTram: { id: 'kagoshima-tram' },
    })
    expect(guide?.name).toContain(title)
    expect(guide?.sections).toHaveLength(3)
    expect(guide?.sections[0]?.text).toContain(stop)
    expect(guide?.sections[1]?.text).toContain(port)
    expect(guide?.sections[2]?.text).toContain(observatory)
    expect(guide?.sections[2]?.links[0]?.url).toBe(
      'https://www.city.kagoshima.lg.jp/sakurajima-ferry/kanko/airandobyu.html',
    )
    expect(getTramWithTranslations('sakurajima-railway', locale)).toBeUndefined()
    expect(getAllTramsWithTranslations(locale).map(({ id }) => id)).not.toContain('sakurajima-railway')
  })
})

describe('JR East catalog disposition', () => {
  it.each([
    ['en', 'Ome and Okutama Weekend Rail Guide', 'en', ''],
    ['ja', '青梅・奥多摩の週末鉄道ガイド', 'ja', '/ja'],
    ['zh-TW', '青梅與奧多摩週末鐵路交通指南', 'zh-Hant', '/zh-tw'],
  ] as const)('removes View Train and describes the weekend guide in %s', (locale, title, language, prefix) => {
    const retired = 'jr-east-view-train'
    const id = 'jr-east-holiday-express'
    expect(getTramWithTranslations(retired, locale)).toBeUndefined()
    expect(getTransportGuideWithTranslations(retired, locale)).toBeUndefined()
    expect(getTramWithTranslations(id, locale)).toBeUndefined()
    expect(getAllTramsWithTranslations(locale).map((tram) => tram.id)).not.toContain(retired)

    const guide = getTransportGuideWithTranslations(id, locale)
    expect(guide).toMatchObject({
      kind: 'transport_guide',
      name: title,
      region: 'Kanto',
      imageUrl: '/images/trams/rail-illustration.png',
    })
    expect(guide?.sections).toHaveLength(3)
    const canonical = 'https://japanluxtrain.com' + prefix + '/tram/' + id
    const content = { title, description: guide?.description ?? '', image: guide?.imageUrl ?? '' }
    const metadata = getPageMetadata('/tram/' + id, locale, content)
    expect(metadata?.canonical).toBe(canonical)
    expect(JSON.parse(metadata?.structuredData ?? '{}')).toMatchObject({
      '@type': 'WebPage',
      name: title,
      url: canonical,
      inLanguage: language,
    })
    expect(getPageMetadata('/tram/tokushima-tram', locale, content)?.structuredData).toBeUndefined()
    expect(getPageMetadata('/tram/' + retired, locale)).toBeNull()
  })
})
