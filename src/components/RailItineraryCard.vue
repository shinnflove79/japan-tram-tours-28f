<template>
  <article class="itinerary-card content-card" data-itinerary-card>
    <div v-if="photo" class="content-card-media">
      <img :src="photo.variants.card.src" :alt="photo.alt"
        :width="photo.variants.card.width" :height="photo.variants.card.height"
        loading="lazy" decoding="async" fetchpriority="low" class="content-card-image" />
    </div>
    <div class="content-card-body flex-1">
      <component :is="heading ?? 'h3'" class="content-card-title">{{ copy.title }}</component>
      <p class="content-card-summary">{{ trip.summary[language] }}</p>
    </div>
    <RailItinerarySummary :trip="trip" class="px-4 pt-2 sm:px-5" data-itinerary-summary />
    <div class="px-4 pb-4 pt-2 sm:px-5">
      <router-link :to="buildLocalizedRoute(trip.path, locale)"
        :aria-label="t('travelIA.read') + ' · ' + copy.title"
        class="content-card-action"
        data-itinerary-action>
        {{ t('travelIA.read') }} <span aria-hidden="true">→</span>
      </router-link>
    </div>
    <div v-if="photo" class="content-card-credit" data-itinerary-credit>
      <p class="break-words text-sm font-semibold">{{ photo.caption }}</p>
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
