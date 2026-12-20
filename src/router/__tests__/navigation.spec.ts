import { expect, it, vi } from 'vitest'
import type { JSDOM } from 'jsdom'
import router from '@/router'
import { initializeAnalytics, setAnalyticsChoice } from '@/utils/pageView'

declare const jsdom: JSDOM

const canonical = () => document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href
const alternates = () => Object.fromEntries(
  [...document.head.querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]')]
    .map((link) => [link.hreflang, link.href]),
)

const waitForNavigation = (navigate: () => void) =>
  new Promise<void>((resolve) => {
    const stop = router.afterEach((_to, _from, failure) => {
      if (!failure) {
        stop()
        resolve()
      }
    })
    navigate()
  })

it('uses the current localized head for initial, SPA and browser-history page views', async () => {
  const site = 'https://japanluxtrain.com'
  jsdom.reconfigure({ url: site })
  vi.stubEnv('PROD', true)
  const pageViews = () => ((window as Window & { dataLayer?: IArguments[] }).dataLayer ?? [])
    .filter((entry) => entry[0] === 'event' && entry[1] === 'page_view')
    .map((entry) => entry[2])
  vi.stubGlobal('scrollTo', vi.fn())
  document.head.innerHTML = `
    <title>Previous title</title>
    <link rel="canonical" href="${site}/">
    <link rel="alternate" hreflang="en" href="${site}/">
    <link rel="alternate" hreflang="en" href="${site}/old">
    <link rel="alternate" hreflang="fr" href="${site}/old">
    <link rel="alternate" type="application/rss+xml" href="/feed.xml">
  `

  const cleanup = initializeAnalytics()
  try {
    await router.push('/zh-tw?utm_source=example&other=discard#start')
    const homeTitle = document.title
    expect(homeTitle).toBe('日本鐵道旅行｜特色鐵道・旅遊攻略・旅行指南 | Japan Lux Train')
    expect(document.head.querySelector('meta[property="og:title"]')?.getAttribute('content')).toBe(homeTitle)
    expect(document.head.querySelector('meta[name="twitter:title"]')?.getAttribute('content')).toContain('探索日本')
    setAnalyticsChoice('granted')
    expect(document.querySelector('script[src*="googletagmanager"]')).toBeNull()
    await router.replace('/zh-tw')
    const tag = document.querySelector('script[src*="googletagmanager"]')
    expect(tag).not.toBeNull()
    tag?.dispatchEvent(new Event('load'))
    expect(pageViews()).toEqual([{
      page_title: homeTitle,
      page_path: '/zh-tw',
      page_location: `${site}/zh-tw`,
      page_referrer: '',
    }])
    expect(canonical()).toBe(`${site}/zh-tw`)
    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content'))
      .toBe('index, follow')
    expect(document.head.querySelectorAll('link[hreflang]')).toHaveLength(4)
    expect(document.head.querySelector('link[type="application/rss+xml"]')).not.toBeNull()

    await router.push('/zh-tw/about')
    expect(document.title).toBe('About | Japan Lux Train')
    expect(document.documentElement.lang).toBe('zh-Hant')
    expect(document.head.querySelector('meta[name="description"]')?.getAttribute('content'))
      .toContain('網站定位')
    expect(canonical()).toBe(`${site}/zh-tw/about`)
    expect(alternates()).toEqual({
      en: `${site}/about`,
      ja: `${site}/ja/about`,
      'zh-Hant': `${site}/zh-tw/about`,
      'x-default': `${site}/about`,
    })

    await router.push('/zh-tw/about')
    await router.replace('/zh-tw/about?sort=example#section')
    await router.replace('/zh-tw/about')
    expect(pageViews()).toHaveLength(2)
    await router.push('/ja/tram/enoden')
    const trainTitle = document.title
    expect(trainTitle).toContain('江ノ島電鉄')
    expect(document.documentElement.lang).toBe('ja')

    await waitForNavigation(() => router.back())
    await waitForNavigation(() => router.forward())
    expect(pageViews().map((data) => [data.page_path, data.page_title])).toEqual([
      ['/zh-tw', homeTitle],
      ['/zh-tw/about', 'About | Japan Lux Train'],
      ['/ja/tram/enoden', trainTitle],
      ['/zh-tw/about', 'About | Japan Lux Train'],
      ['/ja/tram/enoden', trainTitle],
    ])
    expect(pageViews().at(-1)?.page_referrer).toBe(`${site}/zh-tw/about`)

    await router.push('/ja/tram/missing-test-id')
    expect(canonical()).toBeUndefined()
    expect(document.head.querySelectorAll('link[hreflang]')).toHaveLength(0)
    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content'))
      .toBe('noindex, follow')
    expect(pageViews()).toHaveLength(5)
    await router.push('/ja')
    expect(canonical()).toBe(`${site}/ja`)
    expect(document.head.querySelectorAll('link[hreflang]')).toHaveLength(4)
    expect(pageViews()).toHaveLength(6)
    setAnalyticsChoice('denied')
    await router.push('/ja/privacy')
    expect(pageViews()).toHaveLength(6)
    setAnalyticsChoice('granted')
    expect(pageViews()).toHaveLength(7)
    setAnalyticsChoice('denied')
    setAnalyticsChoice('granted')
    expect(pageViews()).toHaveLength(7)
    expect(document.querySelectorAll('script[src*="googletagmanager"]')).toHaveLength(1)

    const guide = '/ja/tram/jr-east-holiday-express'
    await router.push(guide)
    expect(pageViews().at(-1)).toMatchObject({
      page_path: guide,
      page_title: '青梅・奥多摩の週末鉄道ガイド | Japan Lux Train',
    })
    expect(document.querySelectorAll('#transport-guide-jsonld')).toHaveLength(1)
    await router.push(guide)
    expect(pageViews()).toHaveLength(8)

    const retired = '/ja/tram/jr-east-view-train'
    await router.push(retired)
    expect(canonical()).toBeUndefined()
    expect(document.querySelector('#transport-guide-jsonld')).toBeNull()
    expect(pageViews()).toHaveLength(8)
  } finally {
    cleanup?.()
    await new Promise((resolve) => setTimeout(resolve, 0))
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
  }
})

it('resolves the three railway directories to canonical, indexable alternate pages', async () => {
  const site = 'https://japanluxtrain.com'
  jsdom.reconfigure({ url: site })
  vi.stubGlobal('scrollTo', vi.fn())
  try {
    for (const prefix of ['', '/ja', '/zh-tw']) {
      await router.push(prefix + '/railways')
      expect(router.currentRoute.value.meta.pageName).toBe('RailwayDirectory')
      expect(canonical()).toBe(site + prefix + '/railways')
      expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('index, follow')
      expect(alternates()).toEqual({ en: site + '/railways', ja: site + '/ja/railways', 'zh-Hant': site + '/zh-tw/railways', 'x-default': site + '/railways' })
    }
  } finally {
    vi.unstubAllGlobals()
  }
})
