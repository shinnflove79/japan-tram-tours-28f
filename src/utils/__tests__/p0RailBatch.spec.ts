import { describe, expect, it } from 'vitest'
import { getTramWithTranslations } from '@/utils/tramHelper'

const routes = [
  ['arashiyama-tram', 'Keifuku Electric Railroad', 1910, 'streetcar', ['Katabiranotsuji', '帷子ノ辻', '帷子之辻']],
  ['kurama-railway', 'Eizan Electric Railway', 1928, 'local_railway', ['Kibuneguchi', '貴船口', '貴船口']],
  ['toyohashi-tram', 'Toyohashi Railroad', 1925, 'streetcar', ['Ihara', '井原', '井原']],
  ['aso-railway', 'Minamiaso Railway', 1986, 'local_railway', ['Nakamatsu', '中松', '中松']],
] as const
const locales = ['en', 'ja', 'zh-TW'] as const

describe.each(routes)('%s P0 railway correction', (id, company, year, category, stops) => {
  it.each(locales)('uses the verified regular service data in %s', (locale) => {
    const tram = getTramWithTranslations(id, locale)

    expect(tram).toMatchObject({
      company,
      yearEstablished: year,
      category,
      bookingType: 'not_required',
      imageUrl: '/images/trams/rail-illustration.png',
    })
    expect(tram?.route).toContain(stops[locales.indexOf(locale)])
    expect(tram?.tripGuide?.bookingNote).toBeTruthy()
    expect(tram?.tripGuide?.imageNotice).toBeTruthy()
    expect(tram?.bookingUrl).toMatch(/^https:\/\//)
  })
})

it.each(locales)('keeps Yusuge and the Sunny Train outside ordinary ticket instructions in %s', (locale) => {
  const guide = getTramWithTranslations('aso-railway', locale)?.tripGuide
  const specialServices = guide?.sections?.[0]

  expect(guide?.bookingUrl).toBe('https://www.mt-torokko.com/information/fare/')
  expect(specialServices?.links.map(({ url }) => url)).toEqual(expect.arrayContaining([
    'https://www.mt-torokko.com/trolley-train/',
    'https://www.mt-torokko.com/2026/12/11/8410/',
    'https://www.mt-torokko.com/2026/11/20/8364/',
  ]))
  expect(specialServices?.paragraphs[0]).toMatch(/winter|冬季/)
  expect(guide?.bookingNote).toContain('SUGOCA')
  expect(specialServices?.links.some(({ url }) => url === 'https://www.mt-torokko.com/faq/')).toBe(true)
})
