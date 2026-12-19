import { mount } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'
import { describe, expect, it } from 'vitest'
import ExternalLink from '@/components/ExternalLink.vue'

describe('ExternalLink', () => {
  it.each([
    ['en', '(opens in a new tab)'],
    ['ja', '（新しいタブで開きます）'],
    ['zh-TW', '（於新分頁開啟）'],
  ])('retains the native link and announces its behavior in %s', (locale, hint) => {
    const i18n = createI18n({ legacy: false, locale })
    const href = 'https://example.com/source?a=1#details'
    const link = mount(ExternalLink, {
      props: { href, rel: 'license LICENSE nofollow noopener opener' },
      slots: { default: 'Official source' },
      global: { plugins: [i18n] },
    })

    expect(link.element.tagName).toBe('A')
    expect(link.attributes('href')).toBe(href)
    expect(link.attributes('target')).toBe('_blank')
    expect(link.attributes('rel')).toBe('license nofollow noopener noreferrer')
    expect([...link.element.childNodes].some(node => node.nodeType === 3 && node.textContent === 'Official source')).toBe(true)
    expect(link.get('.sr-only').text()).toBe(hint)
    expect(link.get('[aria-hidden=true]').text()).toBe('↗')
  })
})

