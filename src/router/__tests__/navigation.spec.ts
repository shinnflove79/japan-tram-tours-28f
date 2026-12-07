import { expect, it, vi } from 'vitest'
import router from '@/router'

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
  const gtag = vi.fn()
  vi.stubGlobal('gtag', gtag)
  vi.stubGlobal('scrollTo', vi.fn())
  document.head.innerHTML = `
    <title>Previous title</title>
    <link rel="canonical" href="${site}/">
    <link rel="alternate" hreflang="en" href="${site}/">
    <link rel="alternate" hreflang="en" href="${site}/old">
    <link rel="alternate" hreflang="fr" href="${site}/old">
    <link rel="alternate" type="application/rss+xml" href="/feed.xml">
  `

  try {
    await router.push('/zh-tw?utm_source=example&other=discard#start')
    const homeTitle = document.title
    expect(homeTitle).toContain('探索日本')
    expect(gtag).toHaveBeenNthCalledWith(1, 'event', 'page_view', {
      page_title: homeTitle,
      page_path: '/zh-tw',
      page_location: `${window.location.origin}/zh-tw?utm_source=example`,
      page_referrer: '',
    })
    expect(canonical()).toBe(`${site}/zh-tw`)
    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content'))
      .toBe('noindex, follow')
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
    expect(gtag).toHaveBeenCalledTimes(2)
    await router.push('/ja/tram/enoden')
    const trainTitle = document.title
    expect(trainTitle).toContain('江ノ島電鉄')
    expect(document.documentElement.lang).toBe('ja')

    await waitForNavigation(() => router.back())
    await waitForNavigation(() => router.forward())
    expect(gtag.mock.calls.map(([, , data]) => [data.page_path, data.page_title])).toEqual([
      ['/zh-tw', homeTitle],
      ['/zh-tw/about', 'About | Japan Lux Train'],
      ['/ja/tram/enoden', trainTitle],
      ['/zh-tw/about', 'About | Japan Lux Train'],
      ['/ja/tram/enoden', trainTitle],
    ])
    expect(gtag.mock.lastCall?.[2].page_referrer).toBe(`${window.location.origin}/zh-tw/about`)

    await router.push('/ja/tram/missing-test-id')
    expect(canonical()).toBeUndefined()
    expect(document.head.querySelectorAll('link[hreflang]')).toHaveLength(0)
    expect(document.head.querySelector('meta[name="robots"]')?.getAttribute('content'))
      .toBe('noindex, follow')
    expect(gtag).toHaveBeenCalledTimes(5)
    await router.push('/ja')
    expect(canonical()).toBe(`${site}/ja`)
    expect(document.head.querySelectorAll('link[hreflang]')).toHaveLength(4)
    expect(gtag).toHaveBeenCalledTimes(6)
  } finally {
    await new Promise((resolve) => setTimeout(resolve, 0))
    vi.unstubAllGlobals()
  }
})
