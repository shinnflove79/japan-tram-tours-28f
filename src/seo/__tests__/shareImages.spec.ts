import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { getPageMetadata, shareImageAttributes } from '@/seo/pageMetadata.mjs'
import { updateDocumentHead } from '@/seo/documentHead'

const illustrations = [
  'berumonta-train', 'detective-conan-train', 'eizan-rail', 'hakodate-tram', 'hello-kitty-haruka',
  'hiroshima-electric', 'jr-nikko-kinugawa',
  'kagoshima-tram', 'kitaro-train',
  'okayama-tram', 'sagano-romantic-train', 'sapporo-streetcar',
  'toden-arakawa', 'west-express-ginga',
]
const photos = [
  ['hakone-tozan', 'hakone-deyama-103', 'Kuroc622', 'CC0 1.0'],
  ['nagasaki-streetcar', 'nagasaki-meganebashi', 'Houjyou-Minori', 'CC0 1.0'],
  ['enoden', 'enoden-kamakurakokomae', 'Steve Knight', 'CC BY 2.0'],
  ['panda-kuroshio', 'kushimoto-hashiguiiwa', '663highland', 'CC BY 2.5'],
  ['jr-inaho-shirayuki', 'inaho-kinshoji', '掬茶', 'CC BY-SA 4.0'],
  ["twilight-express-mizukaze","mizukaze-87-sanin","MaedaAkihiko","CC BY-SA 4.0"],
  ["jr-azusa-kaiji-fuji","azusa-e353-chuo","Sika_sen_be . from Japan","CC BY 2.0"],
  ["jr-hitachi-tokiwa","hitachi-e657-joban","MaedaAkihiko","CC BY-SA 4.0"],
  ["jr-sazanami-wakashio","wakashio-e257-kasai","Cassiopeia sweet","Public domain"],
  ["tateyama-kurobe","tateyama-ropeway-snow","くろふね","CC BY 4.0"],
  ["kochi-tram","tosaden-heartram-3001","MaedaAkihiko","CC BY-SA 4.0"],
  ["izukyu-saphir-odoriko","saphir-e261-izu","MaedaAkihiko","CC BY-SA 4.0"],
  ["jr-odoriko","odoriko-e257-tokaido","MaedaAkihiko","CC BY-SA 4.0"],
  ["jr-kusatsu-shima","kusatsu-e257-takasaki","MaedaAkihiko","CC BY-SA 4.0"],
  ["jr-east-holiday-express","ome-okutama-station","Rory trains","CC BY-SA 4.0"],
  ["kotoden","kotoden-1087-kotohira","MaedaAkihiko","CC BY-SA 4.0"],
  ["kumamoto-tram","kumamoto-tram-9702","継之助","CC BY-SA 3.0"],
  ["toyama-chiho","toyama-chiho-10034","LERK","CC BY-SA 3.0"],
  ["sl-yamaguchi","sl-yamaguchi-tsuwano-station","そらみみ","CC BY-SA 4.0"],
]
const locales = [
  ['en', 'not a photograph'],
  ['ja', '実際の車両の写真ではありません'],
  ['zh-TW', '非實際列車照片'],
] as const
const origin = 'https://japanluxtrain.com'
const content = { title: 'Rail entry', description: 'Rail details', image: '/images/trams/old.jpg' }

describe('Phase 7-C rail sharing metadata', () => {
  it.each(locales)('maps all remaining illustration groups in %s with an explicit image notice', (locale, notice) => {
    for (const id of illustrations) {
      const page = getPageMetadata('/tram/' + id, locale, content)
      expect(page?.image).toBe(origin + '/images/share/rail-illustration-' + locale.toLowerCase() + '-v1.jpg')
      expect(page?.shareImage?.alt).toContain(notice)
      expect(page?.indexable).toBe(true)
    }
  })

  it.each(locales)('maps credited photographs in %s', (locale) => {
    for (const [id, photo, author, license] of photos) {
      const page = getPageMetadata('/tram/' + id, locale, content)
      expect(page?.image).toBe(origin + '/images/share/' + photo + '-' + locale.toLowerCase() + '-v1.jpg')
      expect(page?.shareImage?.alt).toContain(author)
      expect(page?.shareImage?.alt).toContain(license)
      expect(readFileSync(join('public', new URL(page!.image!).pathname)).subarray(0, 2).toString('hex')).toBe('ffd8')
    }
  })

  it('keeps the homepage and the Resort 21 pilot on its existing sharing asset', () => {
    expect(getPageMetadata('/', 'en')?.image).toBe(origin + '/images/hero-home.jpg')
    const pilot = { ...content, image: '/images/trams/izukyu-resort21-illustration.png' }
    const meta = getPageMetadata('/tram/izukyu-resort21', 'zh-TW', pilot)!
    expect(meta.image).toBe(origin + pilot.image)
    expect(meta.shareImage).toBeUndefined()
  })

  it('updates and removes image details when switching locale or leaving a corrected page', () => {
    const selectors = (key: string, name: string) => document.head.querySelector<HTMLMetaElement>(`meta[${key}="${name}"]`)
    try {
      const ja = getPageMetadata('/tram/panda-kuroshio', 'ja', content)!
      updateDocumentHead(ja, 'ja')
      for (const [key, name, value] of shareImageAttributes(ja)) {
        expect(selectors(key, name)?.content).toBe(value)
      }
      expect(selectors('property', 'og:image:alt')?.content).toContain('橋杭岩')

      const zh = getPageMetadata('/tram/detective-conan-train', 'zh-TW', content)!
      updateDocumentHead(zh, 'zh-TW')
      expect(selectors('name', 'twitter:image')?.content).toBe(zh.image)
      expect(selectors('name', 'twitter:image:alt')?.content).toContain('非實際列車照片')

      updateDocumentHead(getPageMetadata('/', 'en'), 'en')
      expect(selectors('property', 'og:image')?.content).toBe(origin + '/images/hero-home.jpg')
      for (const [key, name] of shareImageAttributes(zh)) {
        expect(selectors(key, name)).toBeNull()
      }

      updateDocumentHead(zh, 'zh-TW')
      updateDocumentHead(null, 'zh-TW')
      expect(document.head.querySelector('meta[property^="og:image"],meta[name^="twitter:image"]')).toBeNull()
    } finally {
      document.head.innerHTML = ''
    }
  })
})
