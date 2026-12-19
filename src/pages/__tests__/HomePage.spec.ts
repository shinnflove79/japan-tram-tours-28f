import { mount, RouterLinkStub } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import { describe, expect, it } from 'vitest'
import HomePage from '@/pages/HomePage.vue'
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
]

const routePath = (to: string | { path?: string }) => typeof to === 'string' ? to : to.path ?? ''

describe('homepage curated railway list', () => {
  it.each([
    ['en', ''],
    ['ja', '/ja'],
    ['zh-TW', '/zh-tw'],
  ] as const)('renders seven ordered, licensed, localized cards in %s', (locale, prefix) => {
    const wrapper = mount(HomePage, {
      global: {
        plugins: [createI18n({ legacy: false, locale, messages: { en, ja, 'zh-TW': zhTW } })],
        stubs: { RouterLink: RouterLinkStub, HeroSection: { template: '<div><slot name="actions" /></div>' } },
      },
    })
    try {
      const quickLinks = wrapper.get('[data-hero-quick-links]').findAll('a')
      expect(quickLinks.map(link => link.attributes('href'))).toEqual(['#route-explorer', '#featured-itineraries'])
      for (const href of ['#route-explorer', '#featured-itineraries']) {
        const target = wrapper.get(href)
        expect(target.attributes('tabindex')).toBe('-1')
      }
      const featured = wrapper.get('#featured-itineraries')
      expect([...wrapper.element.children].filter(el => el.tagName === 'SECTION').map(el => el.id))
        .toEqual(['', 'featured-itineraries', 'route-explorer', 'featured-routes', 'home-core-links'])
      expect(featured.findAll('[data-itinerary-card]').map(card => routePath(card.getComponent(RouterLinkStub).props('to'))))
        .toEqual(['hakone-tozan-one-day', 'enoden-one-day', 'sagano-romantic-train-one-day'].map(slug => prefix + '/insights/' + slug))
      const core = wrapper.get('#home-core-links')
      expect(core.get('a[href]').attributes('href')).toBe('#route-explorer')
      expect(core.findAllComponents(RouterLinkStub).map((link: { props: (key: 'to') => string | { path?: string } }) => routePath(link.props('to'))))
        .toEqual([prefix + '/insights', prefix + '/travel-guides'])
      expect(wrapper.get('#rail-directory').attributes('open')).toBeUndefined()
      expect(wrapper.find('#rail-directory #featured-routes').exists()).toBe(false)
      const cards = wrapper.get('#featured-routes').findAll('article')
      expect(cards.map(card => card.findAllComponents(RouterLinkStub).length)).toEqual([1, 1, 1, 2, 2, 1, 2])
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
  const wrapper = mount(HomePage, {
    global: {
      plugins: [createI18n({ legacy: false, locale, messages: { en, ja, 'zh-TW': zhTW } })],
      stubs: { RouterLink: RouterLinkStub, HeroSection: true },
    },
  })
  const input = wrapper.get('#route-explorer input[type="search"]')
  const routes = () => wrapper.get('#route-explorer').findAllComponents(RouterLinkStub).map((link: { props: (key: 'to') => string | { path?: string } }) => routePath(link.props('to')))
  try {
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
    expect(wrapper.get('#featured-routes').findAll('article')).toHaveLength(expected.length)
  } finally {
    await input.setValue('')
    wrapper.unmount()
  }
})
