import { expect, it, vi } from 'vitest'
import type { JSDOM } from 'jsdom'
import router from '@/router'
import { coreSections, siteNavigation } from '@/data/coreNavigation'
import { cultureRoutes, cultureTrail, steamHeritage, buyingEkiben } from '@/data/cultureRoutes.mjs'
import { STATIC_PAGE_PATHS } from '@/seo/pageMetadata.mjs'

declare const jsdom: JSDOM

it('adds Japanese Culture to site navigation without changing the three home shortcuts', () => {
  expect(siteNavigation.map(({ path }) => path)).toEqual([
    '/', '/railways', '/travel-guides', '/insights', '/culture', '/about',
  ])
  expect(coreSections.map(({ anchor }) => anchor)).toEqual([
    '#featured-routes', '#featured-itineraries', '#featured-guides',
  ])
})

it('uses the published culture entries for localized routes, SEO and breadcrumb parents', async () => {
  const site = 'https://japanluxtrain.com'
  jsdom.reconfigure({ url: site })
  vi.stubGlobal('scrollTo', vi.fn())
  try {
    expect(STATIC_PAGE_PATHS.filter((path) => path.startsWith('/culture'))).toEqual(cultureRoutes.map(({ path }) => path))
    for (const [prefix, language, title] of [
      ['', 'en', 'Japan’s Steam Railway Heritage'],
      ['/ja', 'ja', '日本の蒸気機関車と鉄道遺産'],
      ['/zh-tw', 'zh-Hant', '日本蒸汽機車與鐵道遺產'],
    ]) {
      for (const entry of cultureRoutes) {
        const { path, name } = entry
        await router.push(prefix + path)
        expect(router.currentRoute.value.meta.pageName).toBe(name)
        expect(document.documentElement.lang).toBe(language)
        expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(site + prefix + path)
        expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('index, follow')
        expect(document.head.querySelectorAll('link[hreflang]')).toHaveLength(4)
        const graph = JSON.parse(document.head.querySelector('#transport-guide-jsonld')!.textContent!)['@graph']
        expect(graph[0]['@type']).toBe(entry.kind === 'article' ? 'Article' : 'CollectionPage')
        expect(graph[1].itemListElement.map(({ item }: { item: string }) => item)).toEqual([
          site + (prefix || '/'), ...cultureTrail(entry, (prefix === '/zh-tw' ? 'zh-TW' : language) as 'en' | 'ja' | 'zh-TW').map(({ path }) => site + prefix + path),
        ])
      }
      expect(router.currentRoute.value.meta.pageName).toBe(buyingEkiben.name)
      const articleShare = document.head.querySelector('meta[property="og:image"]')?.getAttribute('content')
      expect(articleShare).toBe(site + '/images/share/culture-ekiben-tokaido-shinkansen-' + (prefix.slice(1) || 'en') + '-v1.jpg')
      expect(document.head.querySelector('meta[name="twitter:image"]')?.getAttribute('content')).toBe(articleShare)
      expect(document.head.querySelector('meta[name="twitter:card"]')?.getAttribute('content')).toBe('summary_large_image')
      await router.push(prefix + steamHeritage.path)
      expect(document.head.querySelector('meta[property="og:image"]')).not.toBeNull()
      expect(document.title).toBe(title + ' | Japan Lux Train')
      await router.push(prefix + '/culture/onsen')
      expect(document.head.querySelector('link[rel="canonical"]')).toBeNull()
      expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex, follow')
    }
  } finally {
    vi.unstubAllGlobals()
  }
})
