<template>
  <section id="route-explorer" tabindex="-1" aria-labelledby="route-explorer-title" class="scroll-mt-4 border-y border-gray-200 bg-white px-4 py-6 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-7xl">
      <h1 id="route-explorer-title" class="font-heading text-2xl font-bold text-primary sm:text-3xl">{{ t('nav.railways') }}</h1>
      <p class="mt-2 text-gray-700">{{ t('railwayDirectory.description') }}</p>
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
              <h2 class="font-heading text-2xl font-semibold text-primary mb-6">{{ $t(`regions.${region}`) }}</h2>
              <div class="content-card-grid">
                <TramCard v-for="tram in list" :key="tram.id" :tram="tram" lazy-image />
              </div>
            </div>
          </div>
          <div v-else>
            <p v-if="filteredTrams.length === 0 && filteredGuides.length === 0" class="text-center text-gray-500 font-body py-8" role="status">
              {{ $t('home.filters.noResults') }}
            </p>
            <div class="content-card-grid">
              <TramCard v-for="tram in filteredTrams" :key="tram.id" :tram="tram" lazy-image />
            </div>
          </div>

          <div v-if="filteredGuides.length" class="mt-10">
            <h2 class="mb-6 font-heading text-2xl font-semibold text-primary">{{ t('transportGuides.directory') }}</h2>
            <ul class="content-card-grid">
              <li v-for="guide in filteredGuides" :key="guide.id">
                <TramCard :tram="guide" lazy-image />
              </li>
            </ul>
          </div>
        </div>
      </details>
    </div>
  </section>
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
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import TramCard from '@/components/TramCard.vue'
import type { Tram } from '@/types/tram'
import { matchesReservationPolicy, reservationPolicies } from '@/data/reservationPolicies'
import { getAllTramsWithTranslations, getAllTransportGuidesWithTranslations } from '@/utils/tramHelper'

const { locale, t } = useI18n()

const allTrams = computed(() => getAllTramsWithTranslations(locale.value))
const allTransportGuides = computed(() => getAllTransportGuidesWithTranslations(locale.value))
const currentView = ref<'location' | 'all'>('location')
const searchKeyword = ref('')
const selectedRegion = ref<'all' | string>('all')
const selectedCategory = ref<'all' | ExplorerCategory>('all')
const selectedReservation = ref<'all' | ReservationPolicy>('all')
const directoryOpen = ref(true)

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


onMounted(() => {
  if (savedExplorer) {
    currentView.value = savedExplorer.view
    searchKeyword.value = savedExplorer.keyword
    selectedRegion.value = savedExplorer.region
    selectedCategory.value = savedExplorer.category
    selectedReservation.value = savedExplorer.reservation
    directoryOpen.value = savedExplorer.expanded
  }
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
})
</script>
