<template>
  <div class="flex flex-col bg-background">
    <HeroSection
      :title="$t('home.heroTitle')"
      :subtitle="$t('home.heroSubtitle')"
      :image-url="HOME_HERO_IMAGE"
      :mobile-background="{ src: HOME_HERO_MOBILE_IMAGE, media: HOME_HERO_MOBILE_MEDIA }"
    />

    <section id="route-explorer" class="border-y border-gray-200 bg-white px-4 py-6 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <h2 class="font-heading text-2xl font-bold text-primary sm:text-3xl">{{ $t('home.byLocationTitle') }}</h2>
        <div class="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(21rem,1.35fr)]" role="search" :aria-label="$t('home.byLocationTitle')">
          <input
            v-model="searchKeyword"
            type="search"
            :aria-label="$t('home.filters.searchLabel')"
            :placeholder="$t('home.filters.searchPlaceholder')"
            class="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm"
          />
          <select v-model="selectedRegion" :aria-label="$t('home.filters.regionLabel')" class="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm">
            <option value="all">{{ $t('home.filters.allRegions') }}</option>
            <option v-for="region in regionOptions.filter((r) => r !== 'all')" :key="region" :value="region">
              {{ $t(`regions.${region}`) }}
            </option>
          </select>
          <select v-model="selectedCategory" :aria-label="$t('home.filters.categoryLabel')" class="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm">
            <option value="all">{{ $t('home.filters.allCategories') }}</option>
            <option v-for="category in categoryOptions" :key="category.value" :value="category.value">
              {{ category.label }}
            </option>
          </select>
          <select
            v-model="selectedReservation"
            :aria-label="$t('home.filters.reservationLabel')"
            aria-describedby="reservation-filter-help"
            class="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm"
          >
            <option value="all">{{ $t('home.filters.reservations.all') }}</option>
            <option v-for="option in reservationPolicies" :key="option" :value="option">
              {{ $t(`home.filters.reservations.${option}`) }}
            </option>
          </select>
        </div>
        <div class="mt-3 flex flex-wrap items-start justify-between gap-2">
          <p id="reservation-filter-help" class="max-w-3xl text-sm text-gray-600">{{ $t('home.filters.reservationHelp') }}</p>
          <button type="button" class="rounded px-1 text-sm text-primary underline disabled:cursor-default disabled:text-gray-500" :disabled="!hasFilters" @click="resetFilters">
            {{ $t('home.filters.clearFilters') }}
          </button>
        </div>

        <details :open="directoryOpen" class="mt-4" @toggle="onDirectoryToggle">
          <summary class="cursor-pointer rounded-lg bg-slate-50 px-4 py-3 font-semibold text-primary">
            {{ hasFilters ? $t('home.filters.results', { count: filteredTrams.length + filteredGuides.length }) : $t('home.filters.browseAll') }}
          </summary>
          <div class="mt-6">
            <div class="flex flex-wrap justify-center gap-2 mb-3" role="group" :aria-label="$t('home.byLocationTitle')">
              <button
                :aria-pressed="currentView === 'location'"
                :class="[
                  'whitespace-nowrap px-6 py-2 transition-colors',
                  currentView === 'location'
                    ? 'border-b-2 border-primary font-semibold text-primary'
                    : 'text-gray-600 hover:text-primary',
                ]"
                @click="currentView = 'location'"
              >
                {{ $t('home.tabLocation') }}
              </button>
              <button
                :aria-pressed="currentView === 'all'"
                :class="[
                  'whitespace-nowrap px-6 py-2 transition-colors',
                  currentView === 'all'
                    ? 'border-b-2 border-primary font-semibold text-primary'
                    : 'text-gray-600 hover:text-primary',
                ]"
                @click="currentView = 'all'"
              >
                {{ $t('home.tabAll') }}
              </button>
            </div>
            <p class="mb-8 text-center font-body text-sm text-gray-500">
              {{
                currentView === 'location' ? $t('home.tabLocationHint') : $t('home.tabAllHint')
              }}
            </p>
            <div v-if="currentView === 'location'">
              <p v-if="Object.keys(tramsByLocation).length === 0 && filteredGuides.length === 0" class="text-center text-gray-500 font-body py-8" role="status">
                {{ $t('home.filters.noResults') }}
              </p>
              <div v-for="(list, region) in tramsByLocation" :key="region" class="mb-12">
                <h3 class="font-heading text-2xl font-semibold text-primary mb-6">{{ $t(`regions.${region}`) }}</h3>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  <TramCard v-for="tram in list" :key="tram.id" :tram="tram" lazy-image />
                </div>
              </div>
            </div>
            <div v-else>
              <p v-if="filteredTrams.length === 0 && filteredGuides.length === 0" class="text-center text-gray-500 font-body py-8" role="status">
                {{ $t('home.filters.noResults') }}
              </p>
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <TramCard v-for="tram in filteredTrams" :key="tram.id" :tram="tram" lazy-image />
              </div>
            </div>

            <div v-if="filteredGuides.length" class="mt-10">
              <h3 class="mb-6 font-heading text-2xl font-semibold text-primary">{{ t('transportGuides.directory') }}</h3>
              <ul class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                <li v-for="guide in filteredGuides" :key="guide.id">
                  <router-link
                    :to="buildLocalizedRoute(`/tram/${guide.id}`, locale)"
                    class="block h-full overflow-hidden rounded-3xl border border-gray-200"
                  >
                    <img
                      :src="guide.photo?.variants.card.src ?? guide.imageUrl"
                      :alt="guide.photo?.alt ?? guide.imageNotice"
                      :width="guide.photo?.variants.card.width"
                      :height="guide.photo?.variants.card.height"
                      loading="lazy"
                      class="h-44 w-full"
                      :class="guide.photo ? 'bg-gray-200 object-contain' : 'object-cover'"
                    />
                    <div class="p-5">
                      <p v-if="guide.photo" class="mb-2 text-xs text-gray-700">
                        {{ guide.photo.caption }} · {{ guide.photo.author }} · {{ guide.photo.licenseName }}
                      </p>
                      <p v-else class="mb-2 text-xs text-gray-600">{{ guide.imageNotice }}</p>
                      <h4 class="font-heading text-xl font-semibold text-primary">{{ guide.name }}</h4>
                      <p class="mt-2 font-body text-sm text-gray-700">{{ guide.description }}</p>
                    </div>
                  </router-link>
                </li>
              </ul>
            </div>
          </div>
        </details>
      </div>
    </section>

    <section class="border-y border-gray-200 bg-white px-4 py-12 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <h2 class="font-heading text-3xl font-bold text-primary sm:text-4xl">{{ $t('home.seo.introTitle') }}</h2>
        <p class="mt-4 max-w-4xl font-body text-base leading-relaxed text-gray-700 sm:text-lg">
          {{ $t('home.seo.introBody') }}
        </p>
      </div>
    </section>

    <section class="bg-white px-4 py-16 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <h2 class="font-heading text-3xl font-bold text-primary sm:text-4xl">{{ $t('home.seo.quickLinksTitle') }}</h2>
        <p class="mt-3 font-body text-gray-600">
          {{ $t('home.seo.quickLinksDesc') }}
        </p>
        <div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          <article
            v-for="item in quickAccessLinks"
            :key="item.title"
            class="rounded-2xl border border-gray-200 bg-slate-50 p-6 transition-colors hover:border-primary/30 hover:bg-white"
          >
            <h3 class="font-heading text-xl font-semibold text-primary">{{ item.title }}</h3>
            <p class="mt-3 font-body text-sm leading-relaxed text-gray-600">
              {{ item.description }}
            </p>
            <router-link
              v-if="item.path"
              :to="buildLocalizedRoute(item.path, locale)"
              class="mt-5 inline-block font-body text-sm font-semibold text-primary hover:underline"
            >
              {{ $t('home.seo.openSection') }}
            </router-link>
            <a
              v-else
              :href="item.anchor"
              class="mt-5 inline-block font-body text-sm font-semibold text-primary hover:underline"
            >
              {{ $t('home.seo.openSection') }}
            </a>
          </article>
        </div>
      </div>
    </section>

    <section class="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 class="font-heading text-3xl font-bold text-primary sm:text-4xl">{{ guideSectionText.title }}</h2>
            <p class="font-body text-gray-600">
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

        <div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <article
            v-for="guide in featuredGuides"
            :key="guide.slug"
            class="rounded-2xl border border-gray-200 bg-white p-6"
          >
            <h3 class="font-heading text-xl font-semibold text-primary">
              {{ guide.title }}
            </h3>
            <p class="mt-3 font-body text-sm leading-relaxed text-gray-600">
              {{ guide.excerpt }}
            </p>
            <router-link
              :to="buildLocalizedRoute(`/insights/${guide.slug}`, locale)"
              class="mt-5 inline-block text-sm font-semibold text-primary hover:underline"
            >
              {{ guideSectionText.readGuide }}
            </router-link>
          </article>
        </div>
      </div>
    </section>

    <section class="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <h2 class="font-heading text-3xl font-bold text-primary sm:text-4xl">{{ $t('home.seo.regionDirTitle') }}</h2>
        <p class="mt-3 font-body text-gray-600">
          {{ $t('home.seo.regionDirDesc') }}
        </p>
        <div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          <article
            v-for="(regionGroup, index) in regionDirectoryGroups"
            :key="regionGroup.region"
            :class="!showAllRegions && index >= mobileRegionGroupLimit ? 'hidden md:block' : undefined"
            class="rounded-2xl border border-gray-200 bg-white p-6"
          >
            <h3 class="font-heading text-2xl font-semibold text-primary">
              {{ $t(`regions.${regionGroup.region}`) }}
            </h3>
            <ul class="mt-4 space-y-2">
              <li v-for="tram in regionGroup.trams" :key="tram.id">
                <router-link
                  :to="buildLocalizedRoute(`/tram/${tram.id}`, locale)"
                  class="font-body text-sm text-gray-700 hover:text-primary hover:underline"
                >
                  {{ tram.name }}
                </router-link>
              </li>
            </ul>
          </article>
        </div>
        <div class="mt-6 text-center md:hidden" v-if="regionDirectoryGroups.length > mobileRegionGroupLimit">
          <button
            class="rounded-lg border border-primary px-5 py-2 text-sm font-semibold text-primary hover:bg-primary hover:text-white"
            @click="showAllRegions = !showAllRegions"
          >
            {{ showAllRegions ? $t('home.seo.showFewerRegions') : $t('home.seo.showMoreRegions') }}
          </button>
        </div>
      </div>
    </section>

    <section id="featured-routes" class="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div class="max-w-7xl mx-auto">
        <div class="text-center mb-12">
          <h2 class="font-heading text-4xl sm:text-5xl font-bold text-primary mb-4">{{ $t('home.featuredTitle') }}</h2>
          <p class="font-body text-lg text-gray-600 max-w-2xl mx-auto">
            {{ $t('home.featuredDescription') }}
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <TramCard
            v-for="tram in featuredTrams"
            :key="tram.id"
            :tram="tram"
            lazy-image
          />
        </div>
      </div>
    </section>

    <section class="bg-white px-4 py-16 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <div class="flex items-end justify-between gap-4">
          <div>
            <h2 class="font-heading text-3xl font-bold text-primary sm:text-4xl">{{ $t('home.seo.readTitle') }}</h2>
            <p class="mt-3 font-body text-gray-600">
              {{ $t('home.seo.readDesc') }}
            </p>
          </div>
          <router-link
            :to="buildLocalizedRoute('/insights', locale)"
            class="hidden text-sm font-semibold text-primary hover:underline sm:inline"
          >
            {{ $t('home.seo.viewAllArticles') }}
          </router-link>
        </div>
        <div class="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <article
            v-for="(article, index) in featuredGuides"
            :key="article.slug"
            :class="index >= 2 ? 'hidden md:block' : undefined"
            class="rounded-2xl border border-gray-200 p-6"
          >
            <h3 class="font-heading text-xl font-semibold text-primary">
              {{ article.title }}
            </h3>
            <p class="mt-3 font-body text-sm leading-relaxed text-gray-600">
              {{ article.excerpt }}
            </p>
            <router-link
              :to="buildLocalizedRoute(`/insights/${article.slug}`, locale)"
              class="mt-5 inline-block text-sm font-semibold text-primary hover:underline"
            >
              {{ $t('home.seo.readArticle') }}
            </router-link>
          </article>
        </div>
      </div>
    </section>

    <section class="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-5xl">
        <h2 class="font-heading text-3xl font-bold text-primary sm:text-4xl">{{ $t('home.seo.faqTitle') }}</h2>
        <p class="mt-3 font-body text-gray-600">
          {{ $t('home.seo.faqDesc') }}
        </p>
        <div class="mt-8 space-y-4">
          <details
            v-for="item in faqItems"
            :key="item.question"
            class="rounded-xl border border-gray-200 bg-white p-5"
          >
            <summary class="cursor-pointer list-none font-heading text-lg font-semibold text-primary">
              {{ item.question }}
            </summary>
            <p class="mt-3 font-body text-sm leading-relaxed text-gray-600">
              {{ item.answer }}
            </p>
          </details>
        </div>
      </div>
    </section>

    <section class="py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div class="max-w-7xl mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="bg-white p-8 rounded-3xl shadow-md hover:shadow-lg transition-shadow border border-gray-100">
            <div class="text-4xl mb-4">🚊</div>
            <h3 class="font-heading text-2xl font-bold text-primary mb-3">{{ $t('home.infoCard1Title') }}</h3>
            <p class="font-body text-gray-600">
              {{ $t('home.infoCard1Desc') }}
            </p>
          </div>

          <div class="bg-white p-8 rounded-3xl shadow-md hover:shadow-lg transition-shadow border border-gray-100">
            <div class="text-4xl mb-4">🏞️</div>
            <h3 class="font-heading text-2xl font-bold text-primary mb-3">{{ $t('home.infoCard2Title') }}</h3>
            <p class="font-body text-gray-600">
              {{ $t('home.infoCard2Desc') }}
            </p>
          </div>

          <div class="bg-white p-8 rounded-3xl shadow-md hover:shadow-lg transition-shadow border border-gray-100">
            <div class="text-4xl mb-4">🎌</div>
            <h3 class="font-heading text-2xl font-bold text-primary mb-3">{{ $t('home.infoCard3Title') }}</h3>
            <p class="font-body text-gray-600">
              {{ $t('home.infoCard3Desc') }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <button
      v-if="isMobile && showBackToTop"
      type="button"
      aria-label="Back to top"
      class="fixed bottom-5 right-5 z-40 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-white shadow-lg transition-opacity hover:bg-primary-dark"
      @click="scrollToTop"
    >
      {{ $t('home.seo.backToTop') }}
    </button>
  </div>
</template>

<script lang="ts">
import type { TramCategory } from '@/types/tram'
import type { ReservationPolicy } from '@/data/reservationPolicies'

type ExplorerCategory = TramCategory | 'transport_guide'
let savedExplorer: {
  view: 'location' | 'all'
  keyword: string
  region: string
  category: 'all' | ExplorerCategory
  reservation: 'all' | ReservationPolicy
  expanded: boolean
} | undefined
</script>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch, watchEffect } from 'vue'
import { useI18n } from 'vue-i18n'
import HeroSection from '@/components/HeroSection.vue'
import TramCard from '@/components/TramCard.vue'
import { getInsightBySlug, type InsightsLocale } from '@/data/insights'
import type { Tram } from '@/types/tram'
import { matchesReservationPolicy, reservationPolicies } from '@/data/reservationPolicies'
import { getRailPhoto } from '@/data/railPhotos'
import { HOME_HERO_IMAGE, HOME_HERO_MOBILE_IMAGE, HOME_HERO_MOBILE_MEDIA } from '@/seo/pageMetadata.mjs'
import { getAllTramsWithTranslations, getAllTransportGuidesWithTranslations } from '@/utils/tramHelper'
import { buildLocalizedRoute } from '@/utils/localeRouting'

interface QuickAccessItem {
  title: string
  description: string
  path?: string
  anchor?: string
}

const { locale, t } = useI18n()

const allTrams = computed(() => getAllTramsWithTranslations(locale.value))
const allTransportGuides = computed(() =>
  getAllTransportGuidesWithTranslations(locale.value).map((guide) => ({
    ...guide,
    photo: getRailPhoto(guide.id, locale.value),
  })),
)
const currentView = ref<'location' | 'all'>('location')
const searchKeyword = ref('')
const selectedRegion = ref<'all' | string>('all')
const selectedCategory = ref<'all' | ExplorerCategory>('all')
const selectedReservation = ref<'all' | ReservationPolicy>('all')
const directoryOpen = ref(false)
const isMobile = ref(false)
const showAllRegions = ref(false)
const showBackToTop = ref(false)
const mobileRegionGroupLimit = 3

const quickAccessLinks = computed<QuickAccessItem[]>(() => [
  {
    title: t('home.seo.quick1Title'),
    description: t('home.seo.quick1Desc'),
    anchor: '#route-explorer',
  },
  {
    title: t('home.seo.quick2Title'),
    description: t('home.seo.quick2Desc'),
    anchor: '#route-explorer',
  },
  {
    title: t('home.seo.quick3Title'),
    description: t('home.seo.quick3Desc'),
    path: '/insights',
  },
  {
    title: t('home.seo.quick4Title'),
    description: t('home.seo.quick4Desc'),
    path: '/about',
  },
])

const regionOptions = computed(() => {
  return ['all', ...new Set(allTrams.value.map((tram) => tram.region || 'Other'))]
})

const categoryOptions = computed(() => {
  const labels: Record<ExplorerCategory, string> = {
    luxury_train: t('home.filters.categories.luxuryTrain'),
    sightseeing_train: t('home.filters.categories.sightseeingTrain'),
    local_railway: t('home.filters.categories.localRailway'),
    streetcar: t('home.filters.categories.streetcar'),
    themed_train: t('home.filters.categories.themedTrain'),
    limited_express: t('home.filters.categories.limitedExpress'),
    transport_guide: t('transportGuides.category'),
  }
  return Object.entries(labels).map(([value, label]) => ({ value: value as ExplorerCategory, label }))
})

const guideSectionText = computed(() => {
  if (locale.value === 'ja') {
    return {
      title: 'おすすめガイド',
      subtitle: '乗りたい列車を探したり、旅程を立てたりするのに役立つ記事です。',
      viewAll: '記事一覧を見る',
      readGuide: 'ガイドを読む',
    }
  }

  if (locale.value === 'zh-TW') {
    return {
      title: '精選指南',
      subtitle: '先從最值得優先閱讀的主題文章開始，比較日本豪華列車、觀光列車與路面電車。',
      viewAll: '查看全部文章',
      readGuide: '閱讀指南',
    }
  }

  return {
    title: 'Rail Travel Guides',
    subtitle: 'Compare luxury trains, sightseeing trains, and streetcars before planning your trip.',
    viewAll: 'View all articles',
    readGuide: 'Read guide',
  }
})

const regionOrder = ['Kanto', 'Kansai', 'Kyushu', 'Chugoku', 'Chubu', 'Shikoku', 'Hokuriku', 'Hokkaido', 'Other']

const regionDirectoryGroups = computed(() => {
  const groups: Record<string, Tram[]> = {}

  allTrams.value.forEach((tram) => {
    const region = tram.region || 'Other'
    if (!groups[region]) {
      groups[region] = []
    }
    groups[region].push(tram)
  })

  return regionOrder
    .filter((region) => groups[region]?.length)
    .map((region) => ({
      region,
      trams: [...groups[region]].sort((a, b) => (b.yearEstablished ?? 0) - (a.yearEstablished ?? 0)).slice(0, 4),
    }))
})

const normalizedKeyword = computed(() => searchKeyword.value.trim().toLowerCase())
const matchesSearch = (fields: string[]) =>
  !normalizedKeyword.value || fields.some((text) => text.toLowerCase().includes(normalizedKeyword.value))

const filteredGuides = computed(() => {
  if (!['all', 'transport_guide'].includes(selectedCategory.value)) return []

  return allTransportGuides.value.filter((guide) =>
    (selectedRegion.value === 'all' || selectedRegion.value === guide.region) &&
    matchesReservationPolicy(guide.id, selectedReservation.value) &&
    matchesSearch([guide.name, guide.location, guide.description, ...guide.aliases]),
  )
})

const filteredTrams = computed(() => {
  return allTrams.value.filter((tram) => {
    const matchesKeyword = matchesSearch([tram.name, tram.nameJa, tram.location, tram.description])

    const matchesRegion = selectedRegion.value === 'all' || tram.region === selectedRegion.value
    const matchesCategory = selectedCategory.value === 'all' || tram.category === selectedCategory.value
    const matchesReservation = matchesReservationPolicy(tram.id, selectedReservation.value)

    return matchesKeyword && matchesRegion && matchesCategory && matchesReservation
  })
})

const featuredIds = [
  'hakone-tozan', 'arashiyama-tram', 'nagasaki-streetcar', 'matsumoto-tram',
  'jr-inaho-shirayuki', 'aso-railway', 'enoden',
]
const featuredTrams = computed(() => {
  const byId = new Map(allTrams.value.map(tram => [tram.id, tram]))
  return featuredIds.flatMap(id => {
    const tram = byId.get(id)
    return tram ? [tram] : []
  })
})

const tramsByLocation = computed(() => {
  const groups: Record<string, Tram[]> = {}
  filteredTrams.value.forEach((tram) => {
    const region = tram.region || 'Other'
    if (!groups[region]) {
      groups[region] = []
    }
    groups[region].push(tram)
  })
  return groups
})

const featuredGuideSlugs = [
  'best-luxury-trains-in-japan',
  'best-sightseeing-trains-in-japan',
  'best-tram-rides-in-japan',
] as const

interface GuidePreview {
  slug: string
  title: string
  excerpt: string
}

const featuredGuides = computed<GuidePreview[]>(() =>
  featuredGuideSlugs.flatMap((slug) => {
    const article = getInsightBySlug(slug, locale.value as InsightsLocale)
    if (!article) return []

    return [
      {
        slug,
        title: article.content.title,
        excerpt: article.content.excerpt,
      },
    ]
  }),
)


const faqItems = computed(() => [
  { question: t('home.seo.faqQ1'), answer: t('home.seo.faqA1') },
  { question: t('home.seo.faqQ2'), answer: t('home.seo.faqA2') },
  { question: t('home.seo.faqQ3'), answer: t('home.seo.faqA3') },
  { question: t('home.seo.faqQ4'), answer: t('home.seo.faqA4') },
  { question: t('home.seo.faqQ5'), answer: t('home.seo.faqA5') },
])

const faqSchema = computed(() => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.value.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
}))

const hasFilters = computed(() =>
  !!normalizedKeyword.value || selectedRegion.value !== 'all' ||
  selectedCategory.value !== 'all' || selectedReservation.value !== 'all',
)

watch([normalizedKeyword, selectedRegion, selectedCategory, selectedReservation], () => {
  if (hasFilters.value) directoryOpen.value = true
})

const onDirectoryToggle = (event: Event) => {
  directoryOpen.value = (event.currentTarget as HTMLDetailsElement).open
}

const resetFilters = () => {
  searchKeyword.value = ''
  selectedRegion.value = 'all'
  selectedCategory.value = 'all'
  selectedReservation.value = 'all'
  directoryOpen.value = true
}

const updateViewport = () => {
  if (typeof window === 'undefined') return
  isMobile.value = window.innerWidth < 768
}

const updateBackToTopVisibility = () => {
  if (typeof window === 'undefined') return
  showBackToTop.value = window.scrollY > 420
}

const scrollToTop = () => {
  if (typeof window === 'undefined') return
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

watchEffect(() => {
  if (typeof document === 'undefined') return

  const scriptId = 'home-faq-jsonld'
  let script = document.getElementById(scriptId) as HTMLScriptElement | null

  if (!script) {
    script = document.createElement('script')
    script.id = scriptId
    script.type = 'application/ld+json'
    script.setAttribute('data-managed', 'faq-jsonld')
    document.head.appendChild(script)
  }

  script.textContent = JSON.stringify(faqSchema.value)
})

onMounted(() => {
  if (savedExplorer) {
    currentView.value = savedExplorer.view
    searchKeyword.value = savedExplorer.keyword
    selectedRegion.value = savedExplorer.region
    selectedCategory.value = savedExplorer.category
    selectedReservation.value = savedExplorer.reservation
    directoryOpen.value = savedExplorer.expanded
  }
  updateViewport()
  updateBackToTopVisibility()
  window.addEventListener('resize', updateViewport)
  window.addEventListener('scroll', updateBackToTopVisibility, { passive: true })
})

onBeforeUnmount(() => {
  savedExplorer = {
    view: currentView.value,
    keyword: searchKeyword.value,
    region: selectedRegion.value,
    category: selectedCategory.value,
    reservation: selectedReservation.value,
    expanded: directoryOpen.value,
  }
  window.removeEventListener('resize', updateViewport)
  window.removeEventListener('scroll', updateBackToTopVisibility)

  const script = document.getElementById('home-faq-jsonld')
  if (script) {
    script.remove()
  }
})
</script>
