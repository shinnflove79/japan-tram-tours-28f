import { describe, expect, it } from 'vitest'
import { getTramWithTranslations } from '@/utils/tramHelper'

describe('Kusatsu-Shima shared listing and trip guide', () => {
  it.each([
    ['en', 'Kusatsu & Shima', 'Nakanojo', 'Generic train illustration'],
    ['ja', '草津・四万', '中之条', '列車のイメージ図'],
    ['zh-TW', '草津・四萬號', '中之條', '列車示意圖'],
  ])('keeps the %s listing and the detail guide consistent', (locale, name, station, notice) => {
    const tram = getTramWithTranslations('jr-kusatsu-shima', locale)

    expect(tram).toMatchObject({
      name,
      region: 'Kanto',
      currentNameSince: '2023-03-18',
      imageUrl: '/images/trams/kusatsu-shima-illustration.png',
      tripGuide: { imageNotice: notice },
    })
    expect(tram?.yearEstablished).toBeUndefined()
    expect(tram?.location).toContain(station)
    expect(tram?.route).toContain(station)
    expect(tram?.tripGuide?.transfers).toHaveLength(2)
    expect(tram?.bookingUrl).toBe(tram?.tripGuide?.bookingUrl)
    expect(tram?.sourceUrl).toBe(tram?.tripGuide?.sourceUrl)
  })
})
