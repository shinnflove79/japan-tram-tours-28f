import { cultureRoutes, cultureTrail, getCultureRoute, steamHeritage } from '../data/cultureRoutes.mjs'
import { getRailTripRoute } from '../data/railTripRoute.mjs'
import railPhotos from '../data/railPhotos.json' with { type: 'json' }
import shareImages from '../data/shareImages.json' with { type: 'json' }
import ekibenPhotos from '../data/ekibenPhotos.json' with { type: 'json' }
import imageCreditsCopy from '../data/imageCreditsCopy.json' with { type: 'json' }
import enMessages from '../locales/en.json' with { type: 'json' }
import jaMessages from '../locales/ja.json' with { type: 'json' }
import zhTWMessages from '../locales/zh-TW.json' with { type: 'json' }

export const SITE_NAME = 'Japan Lux Train'
export const SUPPORTED_LOCALES = ['en', 'ja', 'zh-TW']

export const SITE_URL = 'https://japanluxtrain.com'
export const STATIC_PAGE_PATHS = ['/', '/railways', '/about', '/gallery', '/insights', '/travel-guides', '/disclaimer', '/privacy', '/image-credits', ...cultureRoutes.map(({ path }) => path)]
export const HOME_HERO_IMAGE = '/images/hero-home.jpg'
export const HOME_HERO_MOBILE_IMAGE = '/images/hero-home-1280.webp'
export const HOME_HERO_MOBILE_MEDIA = '(width < 640px)'
const DEFAULT_IMAGE = HOME_HERO_IMAGE
const languageByLocale = { en: 'en', ja: 'ja', 'zh-TW': 'zh-Hant' }
const segmentByLocale = { en: '', ja: '/ja', 'zh-TW': '/zh-tw' }
const messages = { en: enMessages, ja: jaMessages, 'zh-TW': zhTWMessages }
const conanByLocale = {
  en: enMessages.trams.detectiveConanTrain,
  ja: jaMessages.trams.detectiveConanTrain,
  'zh-TW': zhTWMessages.trams.detectiveConanTrain,
}

const STATIC_PAGE_META = {
  'image-credits': Object.fromEntries(
    Object.entries(imageCreditsCopy).map(([locale, { title, description }]) => [
      locale, { title: `${title} | ${SITE_NAME}`, description },
    ]),
  ),
  privacy: {
    en: { title: `Privacy Policy | ${SITE_NAME}`, description: 'Understand how Japan Lux Train uses analytics, cookies and external services, and how to manage your choice.' },
    ja: { title: `プライバシーポリシー | ${SITE_NAME}`, description: 'Japan Lux Train のアクセス解析、Cookie、外部サービスの利用と設定の変更方法をご案内します。' },
    'zh-TW': { title: `隱私權政策 | ${SITE_NAME}`, description: '了解 Japan Lux Train 如何使用流量分析、Cookie 和外部服務，以及如何管理您的選擇。' },
  },
  about: {
    en: {
      title: `About | ${SITE_NAME}`,
      description: "Learn about Japan Lux Train and our mission to showcase Japan's most scenic tram and railway experiences.",
    },
    ja: {
      title: `About | ${SITE_NAME}`,
      description: 'Japan Lux Train の編集方針と、日本各地の路面電車・観光列車を紹介する目的をご案内します。',
    },
    'zh-TW': {
      title: `About | ${SITE_NAME}`,
      description: '了解 Japan Lux Train 的網站定位，以及我們如何整理日本各地觀光列車與路面電車資訊。',
    },
  },
  gallery: {
    en: {
      title: `Gallery | ${SITE_NAME}`,
      description: enMessages.home.galleryDescription,
    },
    ja: {
      title: `Gallery | ${SITE_NAME}`,
      description: '日本各地の観光列車と路面電車の写真ハイライトをまとめたギャラリーページです。',
    },
    'zh-TW': {
      title: `Gallery | ${SITE_NAME}`,
      description: '瀏覽日本各地觀光列車與路面電車的精選影像與風景亮點。',
    },
  },
  disclaimer: {
    en: {
      title: `Disclaimer | ${SITE_NAME}`,
      description: 'Read the legal and content disclaimer for Japan Lux Train, including information usage limits and policy notes.',
    },
    ja: {
      title: `Disclaimer | ${SITE_NAME}`,
      description: 'Japan Lux Train に掲載する情報の取り扱い、免責事項、著作権ポリシーについてご確認ください。',
    },
    'zh-TW': {
      title: `Disclaimer | ${SITE_NAME}`,
      description: '查看 Japan Lux Train 的免責聲明、內容使用限制與版權說明。',
    },
  },
}

const missingByLocale = {
  en: { heading: 'Page Not Found', description: 'The requested page could not be found.' },
  ja: { heading: 'ページが見つかりません', description: 'お探しのページは見つかりませんでした。' },
  'zh-TW': { heading: '找不到頁面', description: '找不到你要查看的頁面。' },
}

export const buildLocalizedPath = (path, locale) => {
  const prefix = segmentByLocale[locale]
  return prefix && path === '/' ? prefix : prefix + path
}

export const isIndexablePath = (path) =>
  path !== '/gallery' && path !== '/image-credits'

const absoluteUrl = (path) => new URL(path, SITE_URL).href

export const getNotFoundMetadata = (locale) => ({
  ...missingByLocale[locale],
  title: `${missingByLocale[locale].heading} | ${SITE_NAME}`,
  language: languageByLocale[locale],
})

export const getRailShareImage = (path, locale) => {
  if (!path.startsWith('/tram/')) return undefined

  const id = path.slice('/tram/'.length)
  const localeSegment = locale.toLowerCase()
  if (shareImages.illustrationIds.includes(id)) {
    return {
      path: `/images/share/rail-illustration-${localeSegment}-v1.jpg`,
      alt: shareImages.illustrationAlt[locale],
    }
  }

  const photoId = shareImages.photoIds[id]
  const photo = railPhotos.find((entry) => entry.id === photoId && entry.entryId === id)
  if (!photo) return undefined

  return {
    path: `/images/share/${photo.id}-${localeSegment}-v1.jpg`,
    alt: `${photo.copy[locale].caption} · ${photo.author} · ${photo.licenseName}`,
  }
}

export const shareImageAttributes = (page) => [
  ['property', 'og:image:type', page.shareImage ? 'image/jpeg' : undefined],
  ['property', 'og:image:width', page.shareImage ? '1200' : undefined],
  ['property', 'og:image:height', page.shareImage ? '630' : undefined],
  ['property', 'og:image:alt', page.shareImage?.alt],
  ['name', 'twitter:image:alt', page.shareImage?.alt],
]

export const getPageMetadata = (path, locale, content) => {
  const railTripRoute = getRailTripRoute(path)
  const culture = getCultureRoute(path)
  let copy
  if (path === '/railways') {
    const { nav, railwayDirectory } = messages[locale]
    copy = { title: nav.railways + ' | ' + SITE_NAME, description: railwayDirectory.description }
  } else if (path === '/') {
    const home = messages[locale].home
    copy = {
      title: `${home.seo.metadataTitle} | ${SITE_NAME}`,
      description: home.seo.metadataDescription,
      twitterTitle: `${home.heroTitle} | ${SITE_NAME}`,
      twitterDescription: home.heroSubtitle,
    }
  } else if (path === '/insights' || path === '/travel-guides') {
    const { nav, travelIA } = messages[locale]
    const guides = path === '/insights'
    copy = { title: `${guides ? nav.guides : nav.itineraries} | ${SITE_NAME}`, description: guides ? travelIA.guideIntro : travelIA.tripIntro }
  } else if (railTripRoute) {
    const trip = railTripRoute.copy[locale]
    copy = { title: trip.title + ' | ' + SITE_NAME, description: trip.excerpt }
  } else if (culture) {
    const entry = culture.copy[locale]
    copy = { title: entry.title + ' | ' + SITE_NAME, description: entry.description }
  } else if (content) {
    const railCopy = path.startsWith('/tram/') ? messages[locale].trams[path.slice('/tram/'.length)]?.seo : undefined
    copy = { ...content, description: railCopy?.description ?? content.description, title: `${railCopy?.title ?? content.title} | ${SITE_NAME}` }
    if (path === '/tram/detective-conan-train') {
      const conan = conanByLocale[locale]
      copy.title = `${conan.detailHeading} | ${SITE_NAME}`
      copy.description = conan.detailDescription
    }
  } else {
    copy = STATIC_PAGE_META[path.slice(1)]?.[locale]
  }

  if (!copy) return null

  const canonical = absoluteUrl(buildLocalizedPath(path, locale))
  const alternates = SUPPORTED_LOCALES.map((language) => ({
    language: languageByLocale[language],
    href: absoluteUrl(buildLocalizedPath(path, language)),
  }))
  alternates.push({ language: 'x-default', href: alternates[0].href })

  const language = languageByLocale[locale]
  let structuredData = content && path === '/tram/jr-east-holiday-express'
    ? JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: content.title,
        description: copy.description,
        url: canonical,
        inLanguage: language,
      }).replace(/</g, '\\u003c')
    : undefined

  const sharePath = culture === steamHeritage ? '/tram/sl-yamaguchi'
    : railTripRoute ? '/tram/' + railTripRoute.railId : path
  const ekibenPhoto = Object.prototype.hasOwnProperty.call(ekibenPhotos, path) ? ekibenPhotos[path] : undefined
  const shareImage = ekibenPhoto ? {
    path: `/images/share/${ekibenPhoto.id}-${locale.toLowerCase()}-v1.jpg`,
    alt: `${ekibenPhoto.copy[locale].caption} · ${ekibenPhoto.author} · ${ekibenPhoto.licenseName}`,
  } : getRailShareImage(sharePath, locale)
  if (culture) {
    const breadcrumb = [{ path: '/', title: messages[locale].nav.home }, ...cultureTrail(culture, locale)]
    const entry = culture.copy[locale]
    structuredData = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        culture.kind === 'article'
          ? { '@type': 'Article', headline: entry.title, description: entry.description, mainEntityOfPage: canonical,
              inLanguage: language, image: shareImage && absoluteUrl(shareImage.path),
              publisher: { '@type': 'Organization', name: SITE_NAME } }
          : { '@type': 'CollectionPage', name: entry.title, description: entry.description, url: canonical, inLanguage: language },
        { '@type': 'BreadcrumbList', itemListElement: breadcrumb.map(({ path: destination, title }, i) => ({
          '@type': 'ListItem', position: i + 1, name: title, item: absoluteUrl(buildLocalizedPath(destination, locale)),
        })) },
      ],
    }).replace(/</g, '\\u003c')
  }
  if (railTripRoute || path === '/travel-guides') {
    const breadcrumb = [
      [messages[locale].nav.home, '/'],
      [messages[locale].nav.itineraries, '/travel-guides'],
    ]
    if (railTripRoute) breadcrumb.push([railTripRoute.copy[locale].title, path])
    structuredData = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        railTripRoute ? { '@type': 'Article', headline: railTripRoute.copy[locale].title, description: copy.description,
          mainEntityOfPage: canonical, inLanguage: locale, publisher: { '@type': 'Organization', name: SITE_NAME } }
          : { '@type': 'CollectionPage', name: messages[locale].nav.itineraries,
              description: copy.description, url: canonical, inLanguage: language },
        { '@type': 'BreadcrumbList', itemListElement: breadcrumb.map(([name, destination], i) => ({
          '@type': 'ListItem', position: i + 1, name, item: absoluteUrl(buildLocalizedPath(destination, locale)),
        })) },
      ],
    }).replace(/</g, '\\u003c')
  }

  return {
    title: copy.title,
    description: copy.description,
    twitterTitle: copy.twitterTitle,
    twitterDescription: copy.twitterDescription,
    image: absoluteUrl(shareImage?.path || copy.image || DEFAULT_IMAGE),
    shareImage,
    language,
    structuredData,
    indexable: isIndexablePath(path),
    canonical,
    alternates,
  }
}
