import { describe, expect, it } from 'vitest'
import { getTramWithTranslations } from '@/utils/tramHelper'

describe('Alpico Kamikochi Line', () => {
  it.each([
    ['en', 'Alpico Kamikochi Line', 'Hata', 'seat reservation'],
    ['ja', 'アルピコ交通 上高地線', '波田', '座席予約不要'],
    ['zh-TW', 'Alpico 交通上高地線', '波田', '無須預約座位'],
  ])('uses the actual local railway and ticket rules in %s', (locale, name, middleStop, reservationText) => {
    const tram = getTramWithTranslations('matsumoto-tram', locale)

    expect(tram).toMatchObject({
      name,
      company: 'Alpico Kotsu',
      yearEstablished: 1921,
      region: 'Chubu',
      category: 'local_railway',
      bookingType: 'not_required',
      bookingUrl: 'https://www.alpico.co.jp/traffic/rail/howto/',
      imageUrl: '/images/trams/matsumoto-illustration.png',
    })
    expect(tram?.route).toContain(middleStop)
    expect(tram?.route).toMatch(/AK-01.*AK-12.*AK-14/)
    expect(tram?.tripGuide?.bookingNote).toContain(reservationText)
    expect(tram?.tripGuide?.transfers?.[0]?.url).toBe(
      'https://www.alpico.co.jp/traffic/local/matsumoto/shinshimashima/',
    )
    expect(tram?.tripGuide?.imageNotice).toBeTruthy()
  })
})
