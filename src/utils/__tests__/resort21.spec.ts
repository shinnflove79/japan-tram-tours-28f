import { describe, expect, it } from 'vitest'
import { getTramWithTranslations } from '@/utils/tramHelper'

describe('Resort 21 listing and local train guide', () => {
  it.each([
    ['en', 'Izukyu Resort 21', 'ordinary ticket', 'unreserved', 'seven', 'schedule A or B'],
    ['ja', '伊豆急リゾート21', '普通乗車券', '自由席', '7両', 'A行路・B行路'],
    ['zh-TW', '伊豆急觀光列車21', '普通車票', '自由席', '7 輛', 'A／B 行路'],
  ])('preserves the %s identity and presents ordinary-service rules', (locale, name, ticket, seating, coaches, schedule) => {
    const tram = getTramWithTranslations('izukyu-resort21', locale)
    const guide = tram?.tripGuide

    expect(tram).toMatchObject({
      name,
      company: 'Izukyu Corporation',
      yearEstablished: 1985,
      region: 'Kanto',
      category: 'sightseeing_train',
      bookingType: 'not_required',
      imageUrl: '/images/trams/resort21-illustration.png',
    })
    expect(guide?.intro).toContain(ticket)
    expect(guide?.intro).toContain(seating)
    expect(tram?.bookingUrl).toBe('https://www.izukyu.co.jp/resort21/')
    expect(guide?.scheduleUrl).toBe('https://www.izukyu.co.jp/update/detail.php')
    expect(guide?.imageNotice).toBeTruthy()
    expect(guide?.sections?.[0]?.paragraphs[1]).toContain(coaches)
    expect(guide?.sections?.[2]?.paragraphs[0]).toContain(schedule)
  })
})
