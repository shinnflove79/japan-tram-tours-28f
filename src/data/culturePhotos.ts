import type { GuidePhoto } from './guideCovers'
import { getGuideCover } from './guideCovers'
import ekibenPhotos from './ekibenPhotos.json' with { type: 'json' }
import { buyingEkiben, railwayCulture, steamHeritage } from './cultureRoutes.mjs'
import type { SupportedLocale } from '@/utils/localeRouting'

const steamCopy = {
  en: {
    alt: 'Black D51 steam locomotive No. 1, with its number plate and driving wheels visible',
    caption: 'D51 No. 1 on static display at the former Umekoji Steam Locomotive Museum, Kyoto (2011)',
  },
  ja: {
    alt: '機関車番号板と動輪が見える黒い蒸気機関車D51形1号機',
    caption: '旧梅小路蒸気機関車館で静態保存されていたD51形1号機（京都、2011年撮影）',
  },
  'zh-TW': {
    alt: '黑色 D51 型 1 號蒸汽機車，可見車號牌與動輪',
    caption: '京都舊梅小路蒸汽機車館靜態展示的 D51 型 1 號機車（2011 年攝）',
  },
}

const steamPhoto = {
  id: 'culture-umekoji-d51-1',
  entryId: 'steam-railway-preservation',
  title: 'Japanese-national-railways-D51-1-20111213.jpg',
  author: 'LERK',
  authorUrl: 'https://commons.wikimedia.org/wiki/User:LERK',
  source: 'https://commons.wikimedia.org/wiki/Special:PermanentLink/1311245439',
  revision: 'https://commons.wikimedia.org/wiki/Special:PermanentLink/1311245439',
  creditSourceName: 'Wikimedia Commons',
  licenseName: 'CC BY 3.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/3.0/',
  captured: '2011-12-13',
  uncropped: false,
  showTitleInCredit: true,
  copy: steamCopy,
  variants: {
    card: { src: '/images/rail-media/culture-umekoji-d51-1-card-v1.webp', width: 640, height: 360 },
    medium: { src: '/images/rail-media/culture-umekoji-d51-1-medium-v1.webp', width: 960, height: 540 },
    detail: { src: '/images/rail-media/culture-umekoji-d51-1-detail-v1.webp', width: 1280, height: 720 },
  },
} satisfies Omit<GuidePhoto, 'alt' | 'caption'>

const ekibenChanges = {
  en: 'Cropped, resized and converted to WebP. This photograph is licensed under CC BY-SA 4.0.',
  ja: 'トリミング、縮小、WebP変換を行いました。この写真はCC BY-SA 4.0です。',
  'zh-TW': '已裁切、縮放並轉為 WebP。此照片採 CC BY-SA 4.0 授權。',
}

export function getCulturePhotoChanges(path: string, language: SupportedLocale) {
  if (Object.prototype.hasOwnProperty.call(ekibenPhotos, path)) return ekibenChanges[language]
}

export function getCulturePhoto(path: string, language: SupportedLocale, placement: 'page' | 'card' = 'page') {
  const ekiben = ekibenPhotos[path as keyof typeof ekibenPhotos]
  if (ekiben && (path !== buyingEkiben.path || placement === 'page')) {
    const { id } = ekiben
    return {
      ...ekiben,
      ...ekiben.copy[language],
      revision: ekiben.source,
      creditSourceName: 'Wikimedia Commons',
      showTitleInCredit: true,
      uncropped: false,
      variants: {
        card: { src: `/images/rail-media/${id}-card-v1.webp`, width: 640, height: 360 },
        medium: { src: `/images/rail-media/${id}-medium-v1.webp`, width: 960, height: 540 },
        detail: { src: `/images/rail-media/${id}-detail-v1.webp`, width: 1280, height: 720 },
      },
    } satisfies GuidePhoto
  }
  if (path === steamHeritage.path) return { ...steamPhoto, ...steamCopy[language] }
  if (path === railwayCulture.path) return getGuideCover('history-of-japan-streetcars', language)
}