import { mount, RouterLinkStub } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import { describe, expect, it } from 'vitest'
import HomePage from '@/pages/HomePage.vue'
import RailGuideCard from '@/components/RailGuideCard.vue'
import CultureFeatureCard from '@/components/CultureFeatureCard.vue'
import RailwayDirectoryPage from '@/pages/RailwayDirectoryPage.vue'
import { getGuideCover } from '@/data/guideCovers'
import { getRailPhoto } from '@/data/railPhotos'
import en from '@/locales/en.json'
import ja from '@/locales/ja.json'
import zhTW from '@/locales/zh-TW.json'

const expected = [
  'twilight-express-mizukaze',
  'izukyu-saphir-odoriko',
  'west-express-ginga',
  'sagano-romantic-train',
  'hakone-tozan',
  'izukyu-resort21',
  'enoden',
  'jr-east-satono',
  'hakodate-tram',
]

const routePath = (to: string | { path?: string }) => typeof to === 'string' ? to : to.path ?? ''

describe('homepage curated railway list', () => {
  it.each([
    ['en', ''],
    ['ja', '/ja'],
    ['zh-TW', '/zh-tw'],
  ] as const)('renders nine ordered railway cards and the published culture theme in %s', (locale, prefix) => {
    const wrapper = mount(HomePage, {
      global: {
        plugins: [createI18n({ legacy: false, locale, messages: { en, ja, 'zh-TW': zhTW } })],
        stubs: { RouterLink: RouterLinkStub, HeroSection: { template: '<div><slot name="actions" /></div>' } },
      },
    })
    try {
      const quickLinks = wrapper.get('[data-hero-quick-links]').findAll('a')
      expect(quickLinks.map(link => link.attributes('href'))).toEqual(['#featured-routes', '#featured-itineraries', '#featured-guides'])
      for (const href of ['#featured-routes', '#featured-itineraries', '#featured-guides']) {
        const target = wrapper.get(href)
        expect(target.attributes('tabindex')).toBe('-1')
      }
      const featured = wrapper.get('#featured-itineraries')
      expect([...wrapper.element.children].filter(el => el.tagName === 'SECTION').map(el => el.id))
        .toEqual(['', 'featured-routes', 'featured-itineraries', 'featured-guides', 'featured-culture', 'faq'])
      expect(featured.findAll('[data-itinerary-card]').map(card => routePath(card.getComponent(RouterLinkStub).props('to'))))
        .toEqual(['hakone-tozan-one-day', 'enoden-one-day', 'sagano-romantic-train-one-day'].map(slug => prefix + '/insights/' + slug))
      const guides = wrapper.get('#featured-guides')
      expect(guides.findAll('article').map(card => routePath(card.getComponent(RouterLinkStub).props('to'))))
        .toEqual(['plan-a-scenic-tram-day', 'tram-etiquette-in-japan', 'best-sightseeing-trains-in-japan'].map(slug => prefix + '/insights/' + slug))
      const [tramDay, etiquette, sightseeing] = guides.findAll('article')
      for (const [card, slug] of [[tramDay, 'plan-a-scenic-tram-day'], [etiquette, 'tram-etiquette-in-japan'], [sightseeing, 'best-sightseeing-trains-in-japan']] as const) {
        const photo = getGuideCover(slug, locale)!
        expect(card.get('img').attributes()).toMatchObject({
          src: photo.variants.card.src, alt: photo.alt, loading: 'lazy',
        })
        expect(card.get('[rel~="license"]').attributes('href')).toBe(photo.licenseUrl)
        expect(card.text()).toContain(photo.caption)
      }
      expect(etiquette.text()).toContain('Wikimedia Commons')
      expect(etiquette.classes()).not.toContain('self-start')
      const culture = wrapper.get('#featured-culture')
      expect(culture.get('h2').text()).toBe({
        en: 'Explore Japanese Culture', ja: '日本文化を知る', 'zh-TW': '探索日本文化',
      }[locale])
      expect(culture.findAllComponents(CultureFeatureCard)).toHaveLength(1)
      expect(culture.getComponent(CultureFeatureCard).props('horizontal')).toBe(true)
      expect(culture.findAllComponents(RouterLinkStub).map((link: { props: (key: 'to') => string | { path?: string } }) => routePath(link.props('to'))))
        .toEqual(['/culture/railway', '/culture'].map(path => prefix + path))
      const culturePhoto = getGuideCover('history-of-japan-streetcars', locale)!
      expect(culture.get('img').attributes()).toMatchObject({
        src: culturePhoto.variants.card.src, alt: culturePhoto.alt, loading: 'lazy',
      })
      expect(culture.get('[rel~="license"]').attributes('href')).toBe(culturePhoto.licenseUrl)
      expect(culture.text()).toContain(culturePhoto.caption)
      const faq = wrapper.get('#faq')
      expect(faq.findAll('details details')).toHaveLength(5)
      expect(wrapper.find('#featured-routes #faq').exists()).toBe(false)
      expect(wrapper.get('a[href="#main-content"]').classes()).not.toContain('fixed')
      expect(wrapper.find('#featured-routes #home-core-links').exists()).toBe(true)
      expect(wrapper.get('#route-explorer').getComponent(RouterLinkStub).props('to')).toEqual({ path: prefix + '/railways' })
      expect(wrapper.find('input[type="search"]').exists()).toBe(false)
      expect(wrapper.find('#rail-directory #featured-routes').exists()).toBe(false)
      expect(wrapper.get('#featured-routes .featured-section-summary').text()).toContain({
        en: 'Nine picks', ja: '九つの鉄道', 'zh-TW': '九條路線',
      }[locale])
      const cards = wrapper.get('#featured-routes').findAll('article')
      expect(cards.map(card => card.findAllComponents(RouterLinkStub).length)).toEqual([1, 1, 1, 2, 2, 1, 2, 1, 1])
      expect(cards.map(card => routePath(card.getComponent(RouterLinkStub).props('to'))))
        .toEqual(expected.map(id => prefix + '/tram/' + id))

      cards.forEach((card, index) => {
        expect(card.getComponent(RouterLinkStub).text()).toContain({ en: 'Railway Details', ja: '鉄道の詳細', 'zh-TW': '鐵道詳情' }[locale])
        const photo = getRailPhoto(expected[index], locale)!
        expect(card.get('img').attributes()).toMatchObject({
          src: photo.variants.card.src,
          alt: photo.alt,
          loading: 'lazy',
        })
        expect(card.get('[rel~="license"]').attributes('href')).toBe(photo.licenseUrl)
      })
    } finally {
      wrapper.unmount()
    }
  })
})

it.each([
  ['en', '', 'Nankoku', 'Tosa City', 'FUJI EXCURSION'],
  ['ja', '/ja', 'いの町', '土佐市', '富士回遊'],
  ['zh-TW', '/zh-tw', '南國市', '土佐市', '甲斐路號'],
] as const)('searches verified places and service aliases in %s', async (locale, prefix, place, obsolete, name) => {
  const wrapper = mount(RailwayDirectoryPage, {
    global: {
      plugins: [createI18n({ legacy: false, locale, messages: { en, ja, 'zh-TW': zhTW } })],
      stubs: { RouterLink: RouterLinkStub, HeroSection: true },
    },
  })
  const input = wrapper.get('#route-explorer input[type="search"]')
  const routes = (): string[] => wrapper.get('#route-explorer').findAllComponents(RouterLinkStub).map((link: { props: (key: 'to') => string | { path?: string } }) => routePath(link.props('to')))
  try {
    expect(wrapper.find('#featured-routes').exists()).toBe(false)
    expect(wrapper.get('#rail-directory').attributes('open')).toBeDefined()
    const allRoutes = routes()
    expect(new Set(allRoutes.filter(path => path.startsWith(prefix + '/tram/'))).size).toBe(45)
    await input.setValue(place)
    expect(wrapper.get('#rail-directory').attributes('open')).toBeDefined()
    expect(wrapper.find('#featured-routes').exists()).toBe(false)
    expect(routes()).toContain(prefix + '/tram/kochi-tram')
    await input.setValue(obsolete)
    expect(routes()).not.toContain(prefix + '/tram/kochi-tram')
    await input.setValue(name)
    expect(routes()).toContain(prefix + '/tram/jr-azusa-kaiji-fuji')
    await wrapper.get('#route-explorer button:not([disabled])').trigger('click')
    expect(wrapper.get('#rail-directory').attributes('open')).toBeDefined()
    expect(routes()).toEqual(allRoutes)
  } finally {
    await input.setValue('')
    wrapper.unmount()
  }
})

it('renders optional guide covers with responsive variants and the existing license credit', () => {
  const photo = getRailPhoto('sagano-romantic-train', 'ja')!
  const wrapper = mount(RailGuideCard, {
    props: { slug: 'best-sightseeing-trains-in-japan', title: '日本でおすすめの観光列車', summary: '各地の観光列車を比較' },
    global: {
      plugins: [createI18n({ legacy: false, locale: 'ja', messages: { ja } })],
      stubs: { RouterLink: RouterLinkStub },
    },
  })
  try {
    const image = wrapper.get('img')
    expect(image.attributes()).toMatchObject({
      src: photo.variants.card.src,
      alt: photo.alt,
      width: String(photo.variants.card.width),
      height: String(photo.variants.card.height),
      loading: 'lazy',
    })
    expect(image.attributes('srcset')).toContain(photo.variants.medium.src + ' 960w')
    expect(wrapper.get('[rel~="license"]').attributes('href')).toBe(photo.licenseUrl)
  } finally {
    wrapper.unmount()
  }
})

it.each([
  ['en', '', 'Tohoku'],
  ['ja', '/ja', '東北'],
  ['zh-TW', '/zh-tw', '東北地方'],
] as const)('renders the Luna Azul region heading and filter label in %s', (locale, prefix, region) => {
  const wrapper = mount(RailwayDirectoryPage, {
    global: {
      plugins: [createI18n({ legacy: false, locale, messages: { en, ja, 'zh-TW': zhTW } })],
      stubs: { RouterLink: RouterLinkStub, HeroSection: true },
    },
  })

  try {
    const link = wrapper.get('#rail-directory').findAllComponents(RouterLinkStub)
      .find((candidate: { props: (key: 'to') => string | { path?: string } }) => routePath(candidate.props('to')) === prefix + '/tram/luna-azul')
    const heading = link?.element.closest('article')?.parentElement?.previousElementSibling
    expect(heading?.tagName).toBe('H2')
    expect(heading?.textContent?.trim()).toBe(region)
    expect(wrapper.get('#route-explorer option[value="Tohoku"]').text()).toBe(region)
  } finally {
    wrapper.unmount()
  }
})

it.each([['en', ''], ['ja', '/ja'], ['zh-TW', '/zh-tw']] as const)(
  'finds the single SATONO route by its brand and seasonal services in %s',
  async (locale, prefix) => {
    const wrapper = mount(RailwayDirectoryPage, {
      global: {
        plugins: [createI18n({ legacy: false, locale, messages: { en, ja, 'zh-TW': zhTW } })],
        stubs: { RouterLink: RouterLinkStub, HeroSection: true },
      },
    })
    const query = wrapper.get('input[type=search]')
    try {
      await wrapper.get('option[value=Tohoku]').setValue()
      await wrapper.get('option[value=required]').setValue()
      await wrapper.get('option[value=sightseeing_train]').setValue()
      for (const keyword of ['SaToNo', 'SATONO（さとの）', 'あいづSATONO', 'いろどりSATONO', 'だてSATONO']) {
        await query.setValue(keyword)
        const links = wrapper.get('#rail-directory').findAllComponents(RouterLinkStub)
        expect(links.map((link: { props: (key: 'to') => string | { path?: string } }) => routePath(link.props('to'))))
          .toEqual([prefix + '/tram/jr-east-satono'])
        const title = wrapper.get('#rail-directory .content-card-title')
        expect(title.text()).toBe({ en: 'SATONO Sightseeing Train', ja: 'SATONO', 'zh-TW': 'SATONO 觀光列車' }[locale])
        expect(title.element.nextElementSibling?.textContent?.trim()).toBe('SATONO（さとの）')
      }
    } finally {
      wrapper.unmount()
    }
  },
)
