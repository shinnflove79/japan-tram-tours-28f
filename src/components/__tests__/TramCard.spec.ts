import { mount, RouterLinkStub } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import { describe, expect, it, vi } from 'vitest'
import TramCard from '@/components/TramCard.vue'
import en from '@/locales/en.json'
import ja from '@/locales/ja.json'
import zhTW from '@/locales/zh-TW.json'
import { getRailPhoto } from '@/data/railPhotos'
import { getAllTramsWithTranslations, getAllTransportGuidesWithTranslations } from '@/utils/tramHelper'
import { trackTramCard } from '@/utils/pageView'

vi.mock('@/utils/pageView', () => ({ trackTramCard: vi.fn() }))

function renderCard(locale: 'en' | 'ja' | 'zh-TW', id: string) {
  const tram = [...getAllTramsWithTranslations(locale), ...getAllTransportGuidesWithTranslations(locale)]
    .find((entry) => entry.id === id)!
  return mount(TramCard, {
    props: { tram, lazyImage: true },
    global: {
      plugins: [createI18n({ legacy: false, locale, messages: { en, ja, 'zh-TW': zhTW } })],
      stubs: { RouterLink: RouterLinkStub },
    },
  })
}

describe('card image presentation', () => {
  it.each([
    ['en', 'Location', 'Original'],
    ['ja', ja.tramDetails.location, '\u539f\u5178'],
    ['zh-TW', zhTW.tramDetails.location, '\u539f\u4f5c'],
  ] as const)('keeps the original photo mapping and independent attribution links in %s', (locale, location, source) => {
    const card = renderCard(locale, 'hakone-tozan')
    const photo = getRailPhoto('hakone-tozan', locale)!
    const image = card.get('img')
    const detail = card.getComponent(RouterLinkStub)
    expect(image.attributes()).toMatchObject({ src: photo.variants.card.src, alt: photo.alt, loading: 'lazy' })
    expect(detail.text()).toContain(location + ':')
    expect(detail.find('[rel~="license"]').exists()).toBe(false)
    expect(card.get('[rel~="license"]').attributes('href')).toBe(photo.licenseUrl)
    const visibleLabel = (link: HTMLAnchorElement) => Array.from(link.childNodes).filter(node => node.nodeType === 3).map(node => node.textContent).join('').trim()
    expect(card.findAll('a').some((link) => link.attributes('href') === photo.authorUrl && visibleLabel(link.element) === photo.author)).toBe(true)
    expect(card.findAll('a').some((link) => link.attributes('href') === photo.source && visibleLabel(link.element) === source)).toBe(true)
    expect(card.text()).toContain(photo.caption)
  })

  it('uses the same card for guides without emitting railway card analytics', async () => {
    vi.mocked(trackTramCard).mockClear()
    const guide = getAllTransportGuidesWithTranslations('en').find(({ id }) => id === 'tokushima-tram')!
    const card = renderCard('en', guide.id)
    expect(card.get('h4').text()).toBe(guide.name)
    expect(card.get('img').attributes('src')).toBe(getRailPhoto(guide.id, 'en')!.variants.card.src)
    await card.getComponent(RouterLinkStub).trigger('click')
    expect(trackTramCard).not.toHaveBeenCalled()
  })

  it('keeps the railway click event with the credited Okayama street scene', async () => {
    vi.mocked(trackTramCard).mockClear()
    const card = renderCard('en', 'okayama-tram')
    const photo = getRailPhoto('okayama-tram', 'en')!
    expect(card.get('img').attributes()).toMatchObject({ src: photo.variants.card.src, alt: photo.alt })
    expect(card.text()).toContain(photo.caption)
    expect(card.get('[rel~="license"]').attributes('href')).toBe(photo.licenseUrl)
    await card.getComponent(RouterLinkStub).trigger('click')
    expect(trackTramCard).toHaveBeenCalledWith(expect.objectContaining({ tram_id: 'okayama-tram' }))
  })

  it.each([
    ['en', 'Okayama, Chugoku'],
    ['ja', '岡山市、中国地方'],
    ['zh-TW', '岡山市，中國地方'],
  ] as const)('shows the Okayama locality in %s', (locale, location) => {
    expect(renderCard(locale, 'okayama-tram').text()).toContain(location)
  })
})
