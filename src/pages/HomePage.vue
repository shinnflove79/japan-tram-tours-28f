<template>
  <div class="flex flex-col bg-background">
    <HeroSection
      :title="$t('home.heroTitle')"
      :subtitle="$t('home.heroSubtitle')"
      :image-url="HOME_HERO_IMAGE"
      :mobile-background="{ src: HOME_HERO_MOBILE_IMAGE, media: HOME_HERO_MOBILE_MEDIA }"
    >
      <template #actions>
        <div class="flex max-w-full flex-wrap justify-center gap-2" data-hero-quick-links>
          <a href="#route-explorer" class="rounded-lg border border-accent bg-accent px-3 py-3 text-sm font-bold leading-tight text-primary-dark hover:bg-accent-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-5">
            {{ t('travelIA.heroRailways') }} <span aria-hidden="true">↓</span>
          </a>
          <a href="#featured-itineraries" class="rounded-lg border border-accent-light bg-primary-dark/90 px-3 py-3 text-sm font-bold leading-tight text-white hover:bg-primary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-5">
            {{ t('travelIA.heroItineraries') }} <span aria-hidden="true">↓</span>
          </a>
        </div>
      </template>
    </HeroSection>

    <section class="border-y border-gray-200 bg-white px-4 py-5 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <h2 class="font-heading text-3xl font-bold text-primary sm:text-4xl">{{ $t('home.seo.introTitle') }}</h2>
        <p class="mt-4 max-w-4xl font-body text-base leading-relaxed text-gray-700 sm:text-lg">
          {{ $t('home.seo.introBody') }}
        </p>
      </div>
    </section>

    <section id="featured-itineraries" tabindex="-1" aria-labelledby="featured-itineraries-title" class="scroll-mt-4 bg-background px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <h2 id="featured-itineraries-title" class="mb-4 font-heading text-2xl font-bold text-primary sm:text-3xl">{{ t('travelIA.featured') }}</h2>
        <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <RailItineraryCard v-for="trip in featuredRailTrips" :key="trip.path" :trip="trip" />
        </div>
        <router-link :to="buildLocalizedRoute('/travel-guides', locale)" class="mt-5 inline-flex items-center gap-2 rounded-sm py-2 font-heading font-bold text-primary underline decoration-accent underline-offset-4 hover:decoration-current focus-visible:outline focus-visible:outline-2">
          {{ t('travelIA.all') }} <span aria-hidden="true" class="ml-1">→</span>
        </router-link>
      </div>
    </section>

    <section id="route-explorer" tabindex="-1" aria-labelledby="route-explorer-title" class="scroll-mt-4 border-y border-gray-200 bg-white px-4 py-6 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <h2 id="route-explorer-title" class="font-heading text-2xl font-bold text-primary sm:text-3xl">{{ $t('home.byLocationTitle') }}</h2>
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

        <details id="rail-directory" :open="directoryOpen" class="mt-4" @toggle="onDirectoryToggle">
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
                  <TramCard :tram="guide" lazy-image />
                </li>
              </ul>
            </div>
          </div>
        </details>
        <details class="mt-4 rounded-lg border border-gray-200 px-4 py-3 text-primary">
          <summary class="cursor-pointer rounded-sm font-semibold focus-visible:outline">{{ t('home.seo.faqTitle') }}</summary>
          <p class="mt-3 text-gray-600">{{ t('home.seo.faqDesc') }}</p>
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
        </details>
      </div>
    </section>

    <section v-if="!hasFilters" id="featured-routes" class="my-8 px-4 sm:px-6 lg:px-8">
      <div class="max-w-7xl mx-auto">
        <div class="text-center mb-5 sm:mb-8">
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

    <section id="home-core-links" class="bg-background px-4 py-10 sm:px-6 lg:px-8">
      <div class="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
        <article v-for="item in coreLinks" :key="item.title" class="flex flex-col items-start gap-3 rounded-2xl border border-gray-200 bg-white p-5">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" class="h-7 w-7 text-[#95662e]">
            <path :d="item.icon" />
          </svg>
          <h2 class="font-heading text-xl font-bold text-primary">{{ t(item.title) }}</h2>
          <p class="flex-1 text-sm leading-relaxed text-gray-700">{{ t(item.description) }}</p>
          <router-link v-if="item.path" :to="buildLocalizedRoute(item.path, locale)" :class="coreLinkClass">
            {{ t(item.label) }} <span aria-hidden="true">→</span>
          </router-link>
          <a v-else href="#route-explorer" :class="coreLinkClass">
            {{ t(item.label) }} <span aria-hidden="true">→</span>
          </a>
        </article>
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
import RailItineraryCard from '@/components/RailItineraryCard.vue'
import { featuredRailTrips } from '@/data/railTripRoute.mjs'
import type { Tram } from '@/types/tram'
import { matchesReservationPolicy, reservationPolicies } from '@/data/reservationPolicies'
import { HOME_HERO_IMAGE, HOME_HERO_MOBILE_IMAGE, HOME_HERO_MOBILE_MEDIA } from '@/seo/pageMetadata.mjs'
import { getAllTramsWithTranslations, getAllTransportGuidesWithTranslations } from '@/utils/tramHelper'
import { buildLocalizedRoute } from '@/utils/localeRouting'

const { locale, t } = useI18n()

const allTrams = computed(() => getAllTramsWithTranslations(locale.value))
const allTransportGuides = computed(() => getAllTransportGuidesWithTranslations(locale.value))
const currentView = ref<'location' | 'all'>('location')
const searchKeyword = ref('')
const selectedRegion = ref<'all' | string>('all')
const selectedCategory = ref<'all' | ExplorerCategory>('all')
const selectedReservation = ref<'all' | ReservationPolicy>('all')
const directoryOpen = ref(false)
const isMobile = ref(false)
const showBackToTop = ref(false)

const coreLinkClass = 'rounded-sm py-2 font-semibold text-primary underline underline-offset-4 hover:text-[#825321] focus-visible:outline focus-visible:outline-2'
const coreLinks = [
  { title: 'travelIA.explore', description: 'travelIA.exploreText', label: 'travelIA.exploreLink',
    icon: 'M5 5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5Zm0 5h14M8 14h.01M16 14h.01M8 18l-2 3m10-3 2 3' },
  { title: 'nav.guides', description: 'travelIA.guidesText', label: 'travelIA.readGuides', path: '/insights',
    icon: 'M12 5v15m0-15C9 3 5 3 2 5v13c3-2 7-2 10 0m0-13c3-2 7-2 10 0v13c-3-2-7-2-10 0' },
  { title: 'nav.itineraries', description: 'travelIA.tripsText', label: 'travelIA.read', path: '/travel-guides',
    icon: 'M7 6h10a3 3 0 0 1 0 6H7a3 3 0 0 0 0 6h8m-9-12a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm14 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z' },
]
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
    const matchesKeyword = matchesSearch([tram.name, tram.nameJa, tram.location, tram.description, ...(tram.aliases ?? [])])

    const matchesRegion = selectedRegion.value === 'all' || tram.region === selectedRegion.value
    const matchesCategory = selectedCategory.value === 'all' || tram.category === selectedCategory.value
    const matchesReservation = matchesReservationPolicy(tram.id, selectedReservation.value)

    return matchesKeyword && matchesRegion && matchesCategory && matchesReservation
  })
})

const featuredIds = [
  'twilight-express-mizukaze', 'izukyu-saphir-odoriko', 'west-express-ginga',
  'sagano-romantic-train', 'hakone-tozan', 'izukyu-resort21', 'enoden',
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
