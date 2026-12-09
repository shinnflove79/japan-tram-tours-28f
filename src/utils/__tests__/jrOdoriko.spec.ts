import { describe, expect, it } from 'vitest'
import { getTramWithTranslations } from '@/utils/tramHelper'

describe('JR Odoriko listing and trip guide', () => {
  it.each([
    ['en', 'Odoriko', 'Izukyu-Shimoda', 'Shuzenji', 'Some trains', 'October 1981', 'March 2021'],
    ['ja', '踊り子', '伊豆急下田', '修善寺', '列車もあります', '1981年10月', '2021年3月'],
    ['zh-TW', '舞女號', '伊豆急下田', '修善寺', '部分班次', '1981 年 10 月', '2021 年 3 月'],
  ])('keeps the %s train identity and split guidance consistent', (locale, name, coast, inland, conditional, firstService, fleetChange) => {
    const tram = getTramWithTranslations('jr-odoriko', locale)
    const guide = tram?.tripGuide

    expect(tram).toMatchObject({
      name,
      company: 'JR East',
      yearEstablished: 1981,
      region: 'Kanto',
      category: 'limited_express',
      bookingType: 'jr_site',
      imageUrl: '/images/trams/jr-odoriko-illustration.png',
    })
    expect(guide?.intro).toContain(firstService)
    expect(guide?.intro).toContain(fleetChange)
    expect(guide?.sections?.[0]?.paragraphs[0]).toContain(coast)
    expect(guide?.sections?.[0]?.paragraphs[1]).toContain(inland)
    expect(guide?.sections?.[0]?.paragraphs[2]).toContain(conditional)
    expect(guide?.imageNotice).toBeTruthy()
    expect(guide?.relatedTram?.id).toBe('izukyu-saphir-odoriko')
    expect(tram?.bookingUrl).toBe(guide?.bookingUrl)
    expect(guide?.bookingUrl).toMatch(/^https:\/\/www\.eki-net\.com\//)
  })
})
