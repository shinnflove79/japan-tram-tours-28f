import { describe, expect, it } from 'vitest'
import { getPageMetadata } from '@/seo/pageMetadata.mjs'
import { getTramWithTranslations } from '@/utils/tramHelper'

const localizedFacts = [
  {
    id: 'twilight-express-mizukaze',
    route: [/Sanyo.*Sanin/i, /山陽・山陰/, /山陽、山陰/],
    invalid: /Aomori|Sapporo|青森|札幌/i,
    booking: 'https://www.twilightexpress-mizukaze.jp/application/',
  },
  {
    id: 'kitaro-train',
    route: [/Yonago.*Sakaiminato/, /米子～境港/, /米子至境港/],
    invalid: /Kurayoshi|倉吉/i,
  },
  {
    id: 'sagano-romantic-train',
    route: [/Torokko Saga.*Torokko Arashiyama.*Torokko Hozukyo.*Torokko Kameoka/, /トロッコ嵯峨～トロッコ嵐山～トロッコ保津峡～トロッコ亀岡/, /小火車嵯峨站－小火車嵐山站－小火車保津峽站－小火車龜岡站/],
    invalid: /2007/,
    year: 1991,
    booking: 'https://www.sagano-kanko.co.jp/ticket/',
  },
  {
    id: 'tateyama-kurobe',
    route: [/electric bus.*Murodo.*Daikanbo.*2025.*trolleybus retired.*2024/i, /室堂～大観峰.*2025.*電気バス.*2024.*引退/, /室堂至大觀峰.*2025.*電動巴士.*2024.*退役/],
    invalidInSummary: /trolleybus|トロリーバス|無軌電車/i,
  },
  {
    id: 'west-express-ginga',
    route: [/Kyoto.*Shimonoseki.*October 2026.*March 2027/, /2026年10月～2027年3月.*京都～下関/, /2026 年 10 月至 2027 年 3 月.*京都至下關/],
    invalid: /Izushi|Kinosaki|出石|城崎/i,
  },
  {
    id: 'eizan-rail',
    route: [/Demachiyanagi.*Yase-Hieizanguchi.*Takaragaike.*Kurama.*Kibuneguchi/, /出町柳～八瀬比叡山口.*宝ケ池～鞍馬.*貴船口.*途中駅/, /出町柳至八瀨比叡山口.*寶池至鞍馬.*貴船口.*中途站/],
    invalid: /Demachiyanagi\s*[–—-]\s*Kibune\b|出町柳[－～至]貴船(?!口)/i,
  },
  {
    id: 'jr-inaho-shirayuki',
    route: [/Inaho: Niigata.*Sakata or Akita.*Shirayuki: Niigata.*Joetsumyoko or Arai/, /いなほ：.*新潟～酒田・秋田.*しらゆき：.*新潟～上越妙高・新井/, /稻穗號：新潟至酒田或秋田.*白雪號：新潟至上越妙高或新井/],
    source: 'https://www.jreast.co.jp/en/train/express/inaho_shirayuki.html',
  },
  {
    id: 'nagasaki-streetcar',
    history: [/founded on August 2, 1914.*service began on November 16, 1915/i, /1914年8月2日に創立.*1915年11月16日に路面電車の営業を開始/, /1914 年 8 月 2 日創立.*1915 年 11 月 16 日開始營業/],
    invalid: /1912/,
    year: 1915,
  },
] satisfies {
  id: string
  route?: RegExp[]
  history?: RegExp[]
  invalid?: RegExp
  invalidInSummary?: RegExp
  year?: number
  booking?: string
  source?: string
}[]

const locales = ['en', 'ja', 'zh-TW'] as const

describe.each(localizedFacts)('$id verified facts', (facts) => {
  it.each(locales)('uses the official facts in shared fields and metadata in %s', (locale) => {
    const tram = getTramWithTranslations(facts.id, locale)
    expect(tram).toBeDefined()
    if (!tram) throw new Error(`Missing ${facts.id} in ${locale}`)

    const localeIndex = locales.indexOf(locale)
    const metadata = getPageMetadata(`/tram/${facts.id}`, locale, {
      title: tram.name,
      description: tram.description,
      image: tram.imageUrl,
    })
    expect(metadata?.description).toBe(tram.description)
    expect(metadata?.canonical).toBe(
      `https://japanluxtrain.com${{ en: '', ja: '/ja', 'zh-TW': '/zh-tw' }[locale]}/tram/${facts.id}`,
    )
    expect(metadata?.alternates).toHaveLength(4)
    if (facts.route) expect(tram.route).toMatch(facts.route[localeIndex])
    if (facts.history) {
      expect(tram.history).toMatch(facts.history[localeIndex])
      expect(tram.tripGuide?.intro).toMatch(facts.history[localeIndex])
    }
    if (facts.invalid) {
      expect([tram.location, tram.route, tram.description, tram.history].join(' ')).not.toMatch(facts.invalid)
    }
    if (facts.invalidInSummary) expect(tram.description).not.toMatch(facts.invalidInSummary)
    if (facts.year) expect(tram.yearEstablished).toBe(facts.year)
    if (facts.booking) expect(tram.bookingUrl).toBe(facts.booking)
    if (facts.source) expect(tram.sourceUrl).toBe(facts.source)
  })
})
