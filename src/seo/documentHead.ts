import { SITE_NAME, SITE_URL, getNotFoundMetadata, shareImageAttributes, type PageMetadata } from './pageMetadata.mjs'
import type { SupportedLocale } from '@/utils/localeRouting'

function setMeta(key: 'name' | 'property', value: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${key}="${value}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(key, value)
    document.head.appendChild(element)
  }
  element.content = content
}

export function updateDocumentHead(page: PageMetadata | null, locale: SupportedLocale) {
  const { title, description, language } = page ?? getNotFoundMetadata(locale)
  document.title = title
  document.documentElement.lang = language
  setMeta('name', 'description', description)
  const indexable = page?.indexable && window.location.origin === SITE_URL
  setMeta('name', 'robots', indexable ? 'index, follow' : 'noindex, follow')

  const schema = document.head.querySelector<HTMLScriptElement>('#transport-guide-jsonld')
  if (page?.structuredData) {
    const script = schema ?? document.createElement('script')
    script.id = 'transport-guide-jsonld'
    script.type = 'application/ld+json'
    script.textContent = page.structuredData
    if (!script.isConnected) document.head.appendChild(script)
  } else {
    schema?.remove()
  }

  const links = [...document.head.querySelectorAll<HTMLLinkElement>(
    'link[rel="canonical"], link[rel="alternate"][hreflang]',
  )]
  if (!page) {
    links.forEach((link) => link.remove())
    document.head.querySelectorAll('meta[property^="og:"], meta[name^="twitter:"]')
      .forEach((meta) => meta.remove())
    return
  }

  const expected = [
    { rel: 'canonical', language: '', href: page.canonical },
    ...page.alternates.map((alternate) => ({ rel: 'alternate', ...alternate })),
  ]
  for (const { rel, language, href } of expected) {
    const index = links.findIndex((link) => link.rel === rel && link.hreflang === language)
    const link = index < 0 ? document.createElement('link') : links.splice(index, 1)[0]
    link.rel = rel
    if (language) link.hreflang = language
    link.href = href
    if (!link.isConnected) document.head.appendChild(link)
  }
  links.forEach((link) => link.remove())

  setMeta('property', 'og:type', 'website')
  setMeta('property', 'og:site_name', SITE_NAME)
  setMeta('property', 'og:title', page.title)
  setMeta('property', 'og:description', page.description)
  setMeta('property', 'og:url', page.canonical)
  setMeta('name', 'twitter:card', page.image ? 'summary_large_image' : 'summary')
  setMeta('name', 'twitter:title', page.twitterTitle ?? page.title)
  setMeta('name', 'twitter:description', page.twitterDescription ?? page.description)
  for (const [key, name, value] of [
    ['property', 'og:image', page.image],
    ...shareImageAttributes(page),
    ['name', 'twitter:image', page.image],
  ] as const) {
    if (value === undefined) document.head.querySelector(`meta[${key}="${name}"]`)?.remove()
    else setMeta(key, name, value)
  }
}
