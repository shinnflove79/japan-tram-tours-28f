<template>
  <article class="itinerary-card flex min-w-0 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white" data-itinerary-card>
    <div v-if="photo" class="aspect-video overflow-hidden bg-[#203545]">
      <img :src="photo.variants.card.src" :alt="photo.alt"
        :width="photo.variants.card.width" :height="photo.variants.card.height"
        loading="lazy" decoding="async" fetchpriority="low" class="h-full w-full object-contain" />
    </div>
    <div class="flex-1 space-y-2 px-4 pt-4 sm:px-5 sm:pt-5">
      <component :is="heading ?? 'h3'" class="break-words font-heading text-lg font-bold leading-snug text-primary">{{ copy.title }}</component>
      <p class="text-sm leading-relaxed text-gray-700">{{ trip.summary[language] }}</p>
    </div>
    <RailItinerarySummary :trip="trip" class="px-4 pt-2 sm:px-5" data-itinerary-summary />
    <div class="px-4 pb-4 pt-2 sm:px-5">
      <router-link :to="buildLocalizedRoute(trip.path, locale)"
        :aria-label="t('travelIA.read') + ' · ' + copy.title"
        class="inline-flex items-center gap-1 rounded-md border border-[#9c703e] bg-accent/10 px-3 py-2 text-sm font-bold text-primary hover:bg-accent/25 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
        data-itinerary-action>
        {{ t('travelIA.read') }} <span aria-hidden="true">→</span>
      </router-link>
    </div>
    <div v-if="photo" class="border-t border-gray-200 bg-slate-50 px-4 py-3 text-slate-700 sm:px-5" data-itinerary-credit>
      <p class="mb-1 break-words text-sm font-semibold">{{ photo.caption }}</p>
      <ImageCredit :photo="photo" compact />
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import ImageCredit from '@/components/ImageCredit.vue'
import RailItinerarySummary from '@/components/RailItinerarySummary.vue'
import { getRailPhoto } from '@/data/railPhotos'
import type { RailTripRoute } from '@/data/railTripRoute.mjs'
import { asSupportedLocale, buildLocalizedRoute } from '@/utils/localeRouting'

const props = defineProps<{ trip: RailTripRoute; heading?: 'h2' | 'h3' }>()
const { locale, t } = useI18n()
const language = computed(() => asSupportedLocale(locale.value) ?? 'en')
const copy = computed(() => props.trip.copy[language.value])
const photo = computed(() => getRailPhoto(props.trip.railId, locale.value))
</script>

<style scoped>
@media (min-width: 768px) {
  @supports (grid-template-rows: subgrid) {
    .itinerary-card {
      display: grid;
      grid-row: span 5;
      grid-template-rows: subgrid;
      row-gap: 0;
    }
  }
}
</style>
