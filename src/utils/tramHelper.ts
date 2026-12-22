import type { Tram, TransportGuide } from '@/types/tram'
import {
  trams as tramsList,
  getRailContentById,
  getTramCategory,
  getTramBookingType,
  getTramBookingUrl,
} from '@/data/trams'
import enMessages from '@/locales/en.json' with { type: 'json' }
import zhTWMessages from '@/locales/zh-TW.json' with { type: 'json' }
import jaMessages from '@/locales/ja.json' with { type: 'json' }

type MessageType = typeof enMessages

const tramMessages: Record<string, MessageType> = {
  en: enMessages,
  'zh-TW': zhTWMessages,
  ja: jaMessages,
}

// Map tram IDs to their message keys
const tramKeyMap: Record<string, keyof typeof enMessages['trams']> = {
  'hakone-tozan': 'hakoneTozanRailway',
  'arashiyama-tram': 'arashiyamaTram',
  'nagasaki-streetcar': 'nagasakiStreetcar',
  'hiroshima-electric': 'hiroshimaElectric',
  'matsumoto-tram': 'matsumotoTram',
  'jr-east-holiday-express': 'jrEastHolidayGuide',
  'enoden': 'enoden',
  'eizan-rail': 'eizanRail',
  'izukyu-resort21': 'izukyuResort21',
  'kotoden': 'kotoden',
  'toyama-chiho': 'toyamaChiho',
  'hakodate-tram': 'hakodateTram',
  'sapporo-streetcar': 'sapporoStreetcar',
  'kagoshima-tram': 'kagoshimaTram',
  'okayama-tram': 'okayamaTram',
  'toden-arakawa': 'todenArakawa',
  'kumamoto-tram': 'kumamotoTram',
  'toyohashi-tram': 'toyohashiTram',
  'izukyu-saphir-odoriko': 'izukyuSaphirOdoriko',
  'kurama-railway': 'kuramaRailway',
  'tateyama-kurobe': 'tateyamaKurobe',
  'aso-railway': 'asoRailway',
  'sakurajima-railway': 'sakurajimaTransportGuide',
  'kochi-tram': 'kochiTram',
  'tokushima-tram': 'tokushimaTransportGuide',
  'jr-hitachi-tokiwa': 'jrHitachiTokiwa',
  'jr-azusa-kaiji-fuji': 'jrAzusaKaijiFuji',
  'jr-nikko-kinugawa': 'jrNikkoKinugawa',
  'jr-odoriko': 'jrOdoriko',
  'jr-sazanami-wakashio': 'jrSazanamiWakashio',
  'jr-kusatsu-shima': 'jrKusatsuShima',
  'jr-inaho-shirayuki': 'jrInahoShirayuki',
  'sagano-romantic-train': 'saganoRomanticTrain',
  'panda-kuroshio': 'pandaKuroshio',
  'sl-yamaguchi': 'slYamaguchi',
  'detective-conan-train': 'detectiveConanTrain',
  'kitaro-train': 'kitaroTrain',
  'west-express-ginga': 'westExpressGinga',
  'twilight-express-mizukaze': 'twilightExpressMizukaze',
  'hello-kitty-haruka': 'helloKittyHaruka',
  'berumonta-train': 'berumontaTrain',
  'jr-hokkaido-akai-hoshi': 'jr-hokkaido-akai-hoshi',
  'luna-azul': 'luna-azul',
  'jr-hokkaido-aoi-hoshi': 'jr-hokkaido-aoi-hoshi',
  'jr-east-satono': 'jr-east-satono',
}

export function getRailContentWithTranslations(id: string, locale: string): Tram | TransportGuide | undefined {
  const basicTram = getRailContentById(id)
  const tramKey = tramKeyMap[id]
  if (!basicTram || !tramKey) return undefined

  const messages = tramMessages[locale] || tramMessages.en
  const tramData = messages.trams[tramKey]
  if (basicTram.kind === 'transport_guide') {
    if (!('transportGuide' in tramData)) return undefined
    return {
      ...basicTram,
      name: tramData.name,
      location: tramData.location,
      description: tramData.description,
      ...tramData.transportGuide,
    }
  }

  if (!('route' in tramData)) return undefined
  const jaTramData = jaMessages.trams[tramKey]
  const tripGuide = 'tripGuide' in tramData ? tramData.tripGuide : undefined

  return {
    id: basicTram.id,
    name: tramData.name,
    nameJa: jaTramData && 'nameJa' in jaTramData ? jaTramData.nameJa : jaTramData?.name ?? tramData.name,
    aliases: 'aliases' in tramData ? tramData.aliases : undefined,
    location: tramData.location,
    description: tramData.description,
    yearEstablished: basicTram.yearEstablished,
    currentNameSince: basicTram.currentNameSince,
    imageUrl: basicTram.imageUrl,
    illustration: basicTram.useIllustration
      ? { src: '/images/trams/rail-illustration.png', notice: messages.tramDetails.illustrationNotice }
      : undefined,
    route: tramData.route,
    operatingHours: tramData.operatingHours,
    highlights: tramData.highlights,
    history: tramData.history,
    region: basicTram.region,
    category: basicTram.category ?? getTramCategory(basicTram.id),
    bookingType: basicTram.bookingType ?? getTramBookingType(basicTram.id),
    bookingUrl: tripGuide?.bookingUrl ?? basicTram.bookingUrl ?? getTramBookingUrl(basicTram.id, basicTram.sourceUrl),
    company: 'company' in tramData && typeof tramData.company === 'string' ? tramData.company : basicTram.company,
    sourceUrl: tripGuide?.sourceUrl ?? basicTram.sourceUrl,
    tripGuide,
  }
}

function isTransportGuide(content: Tram | TransportGuide | undefined): content is TransportGuide {
  return content !== undefined && 'kind' in content && content.kind === 'transport_guide'
}

export function getTramWithTranslations(id: string, locale: string): Tram | undefined {
  const content = getRailContentWithTranslations(id, locale)
  return isTransportGuide(content) ? undefined : content
}

export function getTransportGuideWithTranslations(id: string, locale: string): TransportGuide | undefined {
  const content = getRailContentWithTranslations(id, locale)
  return isTransportGuide(content) ? content : undefined
}

export function getAllTransportGuidesWithTranslations(locale: string): TransportGuide[] {
  return tramsList
    .filter((entry) => entry.kind === 'transport_guide')
    .map((entry) => getTransportGuideWithTranslations(entry.id, locale))
    .filter(isTransportGuide)
}

export function getAllTramsWithTranslations(locale: string): Tram[] {
  return tramsList
    .map((tram) => getTramWithTranslations(tram.id, locale))
    .filter((tram): tram is Tram => tram !== undefined)
}

export function getTramId(index: number): string | undefined {
  return tramsList[index]?.id
}
