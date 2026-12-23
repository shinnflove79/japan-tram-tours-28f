<template>
  <div v-if="tram" class="min-h-screen flex flex-col bg-background">
    <HeroSection
      :title="conanDetails?.heading ?? tram.name"
      :subtitle="tram.nameJa"
      :imageUrl="tram.illustration?.src ?? tram.imageUrl"
      :photo="getRailPhoto(tram.id, locale)"
      :imageNotice="tram.illustration?.notice ?? conanDetails?.imageNotice ?? tram.tripGuide?.imageNotice"
    />

    <section class="px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div class="mx-auto max-w-4xl">
        <div class="mb-12">
          <div class="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 class="mb-2 font-heading text-4xl font-bold text-primary sm:text-5xl">{{ tram.name }}</h2>
              <p class="text-lg font-body font-semibold text-accent">{{ tram.nameJa }}</p>
            </div>
            <div v-if="tram.currentNameSince || tram.yearEstablished" class="mt-4 text-right sm:mt-0">
              <p class="text-sm font-body text-gray-600">{{ serviceDateLabel }}</p>
              <p class="font-heading text-3xl font-bold text-primary">{{ tram.currentNameSince ?? tram.yearEstablished }}</p>
            </div>
          </div>

          <div class="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-accent">
            <span class="font-body font-semibold">{{ tram.location }}</span>
          </div>
          <div
            v-if="conanDetails || tram.company"
            class="ml-4 inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-accent"
          >
            <span class="font-body font-semibold">{{ conanDetails?.operator ?? tram.company }}</span>
          </div>
          <div class="ml-4 mt-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-primary sm:mt-0">
            <span class="font-body font-semibold">{{ categoryLabel }}</span>
          </div>
          <div class="ml-4 mt-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-primary sm:mt-0">
            <span class="font-body font-semibold">{{ bookingTypeLabel }}</span>
          </div>
          <p v-if="conanDetails || tram.tripGuide" class="mt-4 font-body text-gray-600">{{ conanDetails?.intro ?? tram.tripGuide?.intro }}</p>
          <router-link v-if="tram.id === 'sl-yamaguchi'" :to="buildLocalizedRoute(steamHeritage.path, locale)"
            data-steam-heritage-link class="mt-3 inline-block rounded-sm font-semibold text-primary underline underline-offset-4 focus-visible:outline">
            {{ t('nav.steamHeritage') }}
          </router-link>
          <div v-if="bookingUrl" class="mt-4">
            <ExternalLink :href="bookingUrl" class="text-sm text-primary underline">
              {{ tram.tripGuide?.bookingLabel ?? t('tramDetails.bookingLink') }}
            </ExternalLink>
          </div>
        </div>

        <div class="mb-12 grid grid-cols-1 gap-8 border-b border-gray-200 pb-12 md:grid-cols-2">
          <div class="rounded-2xl border border-gray-100 bg-white p-6">
            <h3 class="mb-3 font-heading text-xl font-bold text-primary">{{ t('tramDetails.route') }}</h3>
            <p class="font-body text-gray-600">{{ tram.route }}</p>
          </div>
          <div class="rounded-2xl border border-gray-100 bg-white p-6">
            <h3 class="mb-3 font-heading text-xl font-bold text-primary">{{ conanDetails?.scheduleHeading ?? t('tramDetails.operatingHours') }}</h3>
            <p class="font-body text-gray-600">{{ tram.operatingHours }}</p>
            <ExternalLink v-if="conanDetails" href="https://www.pref.tottori.lg.jp/hakuto/" class="mt-2 inline-block text-sm text-primary underline">
              {{ conanDetails.scheduleLink }}
            </ExternalLink>
            <ExternalLink v-else-if="tram.tripGuide" :href="tram.tripGuide.scheduleUrl ?? 'https://timetables.jreast.co.jp/'" class="mt-2 inline-block text-sm text-primary underline">
              {{ tram.tripGuide.scheduleLabel }}
            </ExternalLink>
          </div>
        </div>

        <section v-if="itinerary" aria-labelledby="rail-itinerary-title" class="mb-8 space-y-2 rounded-2xl border border-l-4 border-gray-200 border-l-accent bg-white p-5 sm:p-6">
          <p class="text-sm font-bold text-primary">{{ t('travelIA.recommended') }}</p>
          <h2 id="rail-itinerary-title" class="font-heading text-xl font-bold text-primary">{{ itinerary.copy[language].title }}</h2>
          <p class="leading-relaxed text-gray-700">{{ itinerary.summary[language] }}</p>
          <RailItinerarySummary :trip="itinerary" />
          <router-link :to="buildLocalizedRoute(itinerary.path, locale)" data-rail-trip-link
            class="inline-flex rounded-sm py-2 font-semibold text-primary underline underline-offset-4 focus-visible:outline focus-visible:outline-2">
            {{ t('travelIA.full') }} <span aria-hidden="true" class="ml-1">→</span>
          </router-link>
        </section>

        <div v-if="tram.tripGuide" class="mb-12 space-y-6 border-b border-gray-200 pb-12">
          <section v-if="tram.tripGuide.transfers?.length">
            <h2 class="mb-3 font-heading text-2xl font-bold text-primary">{{ tram.tripGuide.transfersHeading }}</h2>
            <ul class="list-disc space-y-2 pl-5 font-body leading-7 text-gray-700">
              <li v-for="transfer in tram.tripGuide.transfers" :key="transfer.url">
                <ExternalLink :href="transfer.url" class="font-semibold text-primary underline">{{ transfer.label }}</ExternalLink>
                <span> {{ transfer.detail }}</span>
              </li>
            </ul>
          </section>
          <section v-if="tram.tripGuide.bookingNote">
            <h2 class="mb-3 font-heading text-2xl font-bold text-primary">{{ tram.tripGuide.bookingHeading }}</h2>
            <p class="font-body leading-7 text-gray-700">{{ tram.tripGuide.bookingNote }}</p>
          </section>
          <section v-for="section in tram.tripGuide.sections" :key="section.heading">
            <h2 class="mb-3 font-heading text-2xl font-bold text-primary">{{ section.heading }}</h2>
            <p v-for="paragraph in section.paragraphs" :key="paragraph" class="mb-2 font-body leading-7 text-gray-700">
              {{ paragraph }}
            </p>
            <ul class="list-disc space-y-2 pl-5 font-body leading-7 text-gray-700">
              <li v-for="link in section.links" :key="link.url">
                <ExternalLink :href="link.url" class="font-semibold text-primary underline">{{ link.label }}</ExternalLink>
              </li>
            </ul>
          </section>
          <router-link
            v-if="tram.tripGuide.relatedTram"
            :to="buildLocalizedRoute(`/tram/${tram.tripGuide.relatedTram.id}`, locale)"
            class="inline-block font-semibold text-primary underline"
          >
            {{ tram.tripGuide.relatedTram.label }}
          </router-link>
        </div>

        <div class="mb-12 rounded-2xl border border-primary/20 bg-primary/5 p-6">
          <h2 class="mb-3 font-heading text-2xl font-bold text-primary">{{ safeCopy.noticeTitle }}</h2>
          <p class="mb-3 font-body leading-7 text-gray-700">{{ safeCopy.noticeBody }}</p>
          <p class="font-body leading-7 text-gray-700">{{ safeCopy.noticeBody2 }}</p>
        </div>

        <div v-if="tram.sourceUrl" class="mb-12 text-right">
          <ExternalLink :href="tram.sourceUrl" class="text-sm text-primary underline">
            {{ t('tramDetails.source') }}
          </ExternalLink>
        </div>

        <div class="mb-12">
          <h2 class="mb-6 font-heading text-3xl font-bold text-primary">{{ t('tramDetails.relatedTrams') }}</h2>
          <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
            <TramCard v-for="relatedTram in relatedTrams" :key="relatedTram.id" :tram="relatedTram" lazy-image />
          </div>
        </div>

        <div v-if="relatedGuides.length" class="mb-12 rounded-2xl border border-gray-200 bg-white p-6">
          <div class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 class="font-heading text-3xl font-bold text-primary">{{ guideSectionText.title }}</h2>
              <p class="font-body text-sm leading-7 text-gray-600">
                {{ guideSectionText.subtitle }}
              </p>
            </div>
            <router-link
              :to="buildLocalizedRoute('/insights', locale)"
              class="text-sm font-semibold text-primary hover:underline"
            >
              {{ guideSectionText.viewAll }}
            </router-link>
          </div>

          <div class="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <article
              v-for="guide in relatedGuides"
              :key="guide.slug"
              class="rounded-2xl border border-gray-200 bg-slate-50 p-5"
            >
              <h3 class="font-heading text-xl font-semibold text-primary">
                {{ guide.title }}
              </h3>
              <p class="mt-2 font-body text-sm leading-7 text-gray-600">
                {{ guide.excerpt }}
              </p>
              <router-link
                :to="buildLocalizedRoute(`/insights/${guide.slug}`, locale)"
                class="mt-4 inline-block text-sm font-semibold text-primary hover:underline"
              >
                {{ guideSectionText.readGuide }}
              </router-link>
            </article>
          </div>
        </div>

        <div class="rounded-3xl border border-accent bg-accent/10 p-8 text-center">
          <h3 class="mb-4 font-heading text-2xl font-bold text-primary">{{ t('tramDetails.planYourVisit') }}</h3>
          <p class="mb-6 font-body text-gray-700">
            {{ t('tramDetails.planYourVisitDesc') }}
          </p>
          <router-link
            :to="buildLocalizedRoute('/', locale)"
            class="inline-block rounded-lg bg-accent px-8 py-3 font-heading font-bold text-primary-dark transition-colors hover:bg-accent-light"
          >
            {{ t('tramDetails.exploreMore') }}
          </router-link>
        </div>
      </div>
    </section>
  </div>

  <TransportGuideDetails v-else-if="transportGuide" :guide="transportGuide" />

  <div v-else class="min-h-screen flex flex-col items-center justify-center bg-background px-4">
    <h1 class="mb-4 font-heading text-4xl font-bold text-primary">{{ t('tramDetails.notFound') }}</h1>
    <p class="mb-8 text-lg font-body text-gray-600">{{ t('tramDetails.notFoundDesc') }}</p>
    <router-link
      :to="buildLocalizedRoute('/', locale)"
      class="rounded-lg bg-accent px-8 py-3 font-heading font-bold text-primary-dark transition-colors hover:bg-accent-light"
    >
      {{ t('tramDetails.backToHome') }}
    </router-link>
  </div>
</template>

<script setup lang="ts">
import ExternalLink from '@/components/ExternalLink.vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import TramCard from '@/components/TramCard.vue'
import HeroSection from '@/components/HeroSection.vue'
import TransportGuideDetails from '@/components/TransportGuideDetails.vue'
import { getInsightBySlug, type InsightsLocale } from '@/data/insights'
import { steamHeritage } from '@/data/cultureRoutes.mjs'
import { getRailPhoto } from '@/data/railPhotos'
import { getRailTripForRail } from '@/data/railTripRoute.mjs'
import RailItinerarySummary from '@/components/RailItinerarySummary.vue'
import type { BookingType, TramCategory } from '@/types/tram'
import {
  getAllTramsWithTranslations,
  getTramWithTranslations,
  getTransportGuideWithTranslations,
} from '@/utils/tramHelper'
import { asSupportedLocale, buildLocalizedRoute } from '@/utils/localeRouting'

const { locale, t } = useI18n()
const route = useRoute()

const tram = computed(() => {
  const id = route.params.id as string
  return getTramWithTranslations(id, locale.value)
})

const itinerary = computed(() => getRailTripForRail(tram.value?.id))
const language = computed(() => asSupportedLocale(locale.value) ?? 'en')
const transportGuide = computed(() => getTransportGuideWithTranslations(String(route.params.id), locale.value))

const conanDetails = computed(() => {
  if (tram.value?.id !== 'detective-conan-train') return undefined

  const copy = 'trams.detectiveConanTrain'
  return {
    heading: t(`${copy}.detailHeading`),
    intro: t(`${copy}.detailIntro`),
    operator: t(`${copy}.detailOperator`),
    scheduleHeading: t(`${copy}.detailScheduleHeading`),
    scheduleLink: t(`${copy}.detailScheduleLink`),
    themeLaunchLabel: t(`${copy}.themeLaunchLabel`),
    imageNotice: t(`${copy}.imageNotice`),
  }
})

const conanBookingUrls: Record<string, string> = {
  en: 'https://www.westjr.co.jp/global/en/ticket/overview/',
  ja: 'https://www.jr-odekake.net/goyoyaku/e5489/',
  'zh-TW': 'https://www.westjr.co.jp/travel-information/tc/tickets-passes/',
}
const bookingUrl = computed(() =>
  conanDetails.value ? conanBookingUrls[locale.value] ?? conanBookingUrls.en : tram.value?.bookingUrl,
)
const serviceDateLabel = computed(() =>
  conanDetails.value?.themeLaunchLabel ??
  t(tram.value?.currentNameSince ? 'tramDetails.currentNameSince' : 'tramDetails.established2'),
)

const relatedTrams = computed(() =>
  getAllTramsWithTranslations(locale.value)
    .filter((entry) => entry.id !== tram.value?.id)
    .slice(0, 2),
)

const categoryKeyMap: Record<TramCategory, string> = {
  luxury_train: 'home.filters.categories.luxuryTrain',
  sightseeing_train: 'home.filters.categories.sightseeingTrain',
  local_railway: 'home.filters.categories.localRailway',
  streetcar: 'home.filters.categories.streetcar',
  themed_train: 'home.filters.categories.themedTrain',
  limited_express: 'home.filters.categories.limitedExpress',
}

const bookingTypeKeyMap: Record<BookingType, string> = {
  official_site: 'tramDetails.bookingTypes.officialSite',
  jr_site: 'tramDetails.bookingTypes.jrSite',
  travel_agency: 'tramDetails.bookingTypes.travelAgency',
  local_operator: 'tramDetails.bookingTypes.localOperator',
  not_required: 'tramDetails.bookingTypes.notRequired',
}

const categoryLabel = computed(() => (tram.value ? t(categoryKeyMap[tram.value.category]) : ''))
const bookingTypeLabel = computed(() => (tram.value ? t(bookingTypeKeyMap[tram.value.bookingType]) : ''))

interface SafeCopy {
  noticeTitle: string
  noticeBody: string
  noticeBody2: string
}

const safeCopyByLocale: Record<'en' | 'ja' | 'zh-TW', SafeCopy> = {
  en: {
    noticeTitle: 'Information Notice',
    noticeBody:
      'This page provides general travel reference information and may not reflect the latest operational changes.',
    noticeBody2:
      'For official and most up-to-date details (schedule, fares, service status, and booking rules), please check the operator website via the source and booking links.',
  },
  ja: {
    noticeTitle: '情報に関するご案内',
    noticeBody: '本ページは旅行時の参考情報をまとめたものであり、最新の運行変更を反映していない場合があります。',
    noticeBody2: '時刻、運賃、運休情報、予約条件などの最新情報は、出典リンクまたは予約先の公式案内をご確認ください。',
  },
  'zh-TW': {
    noticeTitle: '資訊說明',
    noticeBody: '本頁內容僅供旅遊參考，可能無法即時反映最新的營運變動。',
    noticeBody2: '時刻、票價、停駛資訊與預約規則，請以來源連結或訂票頁面指向的官方公告為準。',
  },
}

const safeCopy = computed(() => {
  if (locale.value === 'ja') return safeCopyByLocale.ja
  if (locale.value === 'zh-TW') return safeCopyByLocale['zh-TW']
  return safeCopyByLocale.en
})

const guideSectionText = computed(() => {
  if (locale.value === 'ja') {
    return {
      title: '関連ガイド',
      subtitle: 'この路線を比較したり、近い体験を探したりするときに役立つ記事です。',
      viewAll: '記事一覧を見る',
      readGuide: 'ガイドを読む',
    }
  }

  if (locale.value === 'zh-TW') {
    return {
      title: '相關指南',
      subtitle: '這些文章適合用來比較相近路線，或延伸規劃下一段鐵道行程。',
      viewAll: '查看全部文章',
      readGuide: '閱讀指南',
    }
  }

  return {
    title: 'Related Guides',
    subtitle: 'Use these articles to compare similar routes and plan your next rail experience.',
    viewAll: 'View all articles',
    readGuide: 'Read guide',
  }
})

const guideSlugMap: Record<TramCategory, string[]> = {
  luxury_train: ['best-luxury-trains-in-japan', 'best-sightseeing-trains-in-japan'],
  sightseeing_train: ['best-sightseeing-trains-in-japan', 'best-luxury-trains-in-japan'],
  streetcar: ['best-tram-rides-in-japan', 'best-sightseeing-trains-in-japan'],
  local_railway: [],
  themed_train: ['best-sightseeing-trains-in-japan', 'best-tram-rides-in-japan'],
  limited_express: ['best-luxury-trains-in-japan', 'best-sightseeing-trains-in-japan'],
}

const relatedGuides = computed(() => {
  if (!tram.value) return []

  return guideSlugMap[tram.value.category]
    .map((slug) => {
      const article = getInsightBySlug(slug, locale.value as InsightsLocale)
      if (!article) return null

      return {
        slug,
        title: article.content.title,
        excerpt: article.content.excerpt,
      }
    })
    .filter((guide): guide is { slug: string; title: string; excerpt: string } => Boolean(guide))
})
</script>
