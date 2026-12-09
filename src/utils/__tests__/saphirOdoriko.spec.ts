import { describe, expect, it } from 'vitest'
import { getTramWithTranslations } from '@/utils/tramHelper'

describe('SAPHIR Odoriko listing and trip guide', () => {
  it.each([
    ['en', 'SAPHIR Odoriko', 'Izukyu-Shimoda', 'Shuzenji'],
    ['ja', 'サフィール踊り子', '伊豆急下田', '修善寺'],
    ['zh-TW', 'SAPHIR踊子號', '伊豆急下田', '修善寺'],
  ])('keeps the %s train identity and reservation channels consistent', (locale, name, terminal, otherTerminal) => {
    const tram = getTramWithTranslations('izukyu-saphir-odoriko', locale)
    const guide = tram?.tripGuide

    expect(tram).toMatchObject({
      name,
      company: 'JR East',
      yearEstablished: 2020,
      region: 'Kanto',
      category: 'luxury_train',
      bookingType: 'jr_site',
      imageUrl: '/images/trams/saphir-odoriko-illustration.png',
    })
    expect(tram?.route).toContain(terminal)
    expect(tram?.route).not.toContain(otherTerminal)
    expect(guide?.intro).toContain(otherTerminal)
    expect(guide?.imageNotice).toBeTruthy()
    expect(guide?.relatedTram?.id).toBe('jr-odoriko')
    expect(tram?.bookingUrl).toBe(guide?.bookingUrl)
    expect(guide?.bookingUrl).toMatch(/^https:\/\/www\.eki-net\.com\//)
    expect(guide?.sections?.map(section => section.links.map(link => new URL(link.url).hostname))).toEqual([
      ['www.jreast.co.jp', 'www.izukyu.co.jp'],
      ['www.jreast.co.jp'],
      ['www.jreast.co.jp', 'maas-portal.com'],
    ])
  })
})
