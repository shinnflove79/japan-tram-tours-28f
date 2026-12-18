import { describe, expect, it } from 'vitest'
import { getTramWithTranslations } from '@/utils/tramHelper'

const locales = ['en', 'ja', 'zh-TW'] as const

const officialEntryPoints = [
  ['twilight-express-mizukaze', 'travel_agency', 'https://www.twilightexpress-mizukaze.jp/application/'],
  ['sagano-romantic-train', 'local_operator', 'https://www.sagano-kanko.co.jp/ticket/'],
  ['jr-hitachi-tokiwa', 'jr_site', 'https://www.jreast.co.jp/ltd_exp/guide/'],
  ['jr-nikko-kinugawa', 'jr_site', 'https://www.jreast.co.jp/ltd_exp/'],
  ['berumonta-train', 'jr_site', 'https://www.jr-odekake.net/railroad/kankoutrain/area_hokuriku/berumonta/'],
  ['sl-yamaguchi', 'jr_site', 'https://www.c571.jp/schedule/'],
  ['tateyama-kurobe', 'local_operator', 'https://www.alpen-route.com/information/web_ticket.html'],
  ['hakone-tozan', 'local_operator', 'https://www.hakonenavi.jp/transportation/ticket/'],
  ['hello-kitty-haruka', 'jr_site', 'https://www.westjr.co.jp/global/en/travel/shopping/access/train.html'],
  ['kochi-tram', 'not_required', 'https://www.tosaden.co.jp/train/annai.php'],
  ['kumamoto-tram', 'not_required', 'https://www.kotsu-kumamoto.jp/14ga030111/one_html3/pub/Default.aspx?c_id=64'],
  ['nagasaki-streetcar', 'not_required', 'https://www.naga-den.com/pages/816/'],
  ['kagoshima-tram', 'not_required', 'https://www.kotsu-city-kagoshima.jp/kensaku/service/'],
  ['enoden', 'not_required', 'https://www.enoden.co.jp/train/fare/'],
  ['okayama-tram', 'not_required', 'https://okayama-kido.co.jp/tram/how-to-use/'],
  ['hiroshima-electric', 'not_required', 'https://www.hiroden.co.jp/train/use/index.html'],
] as const

describe.each(officialEntryPoints)('%s ticket information', (id, bookingType, url) => {
  it.each(locales)('renders a relevant operator link and ticket rules in %s', (locale) => {
    expect(getTramWithTranslations(id, locale)).toMatchObject({
      bookingType,
      bookingUrl: url,
      tripGuide: { bookingUrl: url, bookingNote: expect.any(String), scheduleUrl: expect.stringMatching(/^https:/) },
    })
  })
})

it.each(locales)('distinguishes the ticket and reservation rules in %s', (locale) => {
  const i = locales.indexOf(locale)
  const note = (id: string) => getTramWithTranslations(id, locale)?.tripGuide?.bookingNote

  expect(note('twilight-express-mizukaze')).toMatch([/travel package/i, /旅行商品/, /套裝行程/][i])
  expect(note('sagano-romantic-train')).toMatch([/recommended.*standing tickets/i, /おすすめ.*立ち席券/, /建議.*站票/][i])
  expect(note('jr-hitachi-tokiwa')).toMatch([/seat-unspecified.*does not assign/i, /座席未指定券では席は指定されません/, /座席未指定特急券不會獲分配座位/][i])
  expect(note('jr-nikko-kinugawa')).toMatch([/reserved limited express ticket/i, /指定席特急券/, /指定席特急券/][i])
  expect(note('berumonta-train')).toMatch([/food orders are separate/i, /お食事の予約は座席予約とは別/, /餐點須與座位分開預約/][i])
  expect(note('sl-yamaguchi')).toMatch([/base-fare ticket.*seat ticket/i, /乗車券.*指定席券/, /乘車券.*指定席券/][i])
  expect(note('kumamoto-tram')).toMatch([/change at Karashimacho/i, /辛島町で乗り換え/, /在辛島町轉乘/][i])
  expect(note('hello-kitty-haruka')).toMatch([/does not guarantee/i, /確約されるわけではありません/, /不保證/][i])
})

it('preserves independently verified service years and the dated GINGA route', () => {
  const years = {
    'twilight-express-mizukaze': 2017,
    'west-express-ginga': 2020,
    'kitaro-train': 1993,
    'hakodate-tram': 1913,
    'sapporo-streetcar': 1918,
    'kumamoto-tram': 1924,
    'hakone-tozan': 1919,
    'hello-kitty-haruka': 2019,
    'jr-nikko-kinugawa': 2006,
    'okayama-tram': 1912,
    'sl-yamaguchi': 1979,
  }
  for (const [id, yearEstablished] of Object.entries(years)) {
    expect(getTramWithTranslations(id, 'en')).toMatchObject({ yearEstablished })
  }
  expect(getTramWithTranslations('west-express-ginga', 'en')?.route).toContain(
    'from October 2026 through March 2027',
  )
})
