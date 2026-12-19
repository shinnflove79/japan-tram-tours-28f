<template>
  <div class="bg-background px-4 py-8 sm:px-6 sm:py-14 lg:px-8">
    <div class="mx-auto max-w-7xl">
      <TravelBreadcrumb />
      <h1 class="mt-5 font-heading text-3xl font-bold text-primary sm:text-4xl">{{ t('nav.itineraries') }}</h1>
      <p class="mt-3 max-w-2xl leading-relaxed text-gray-700">{{ t('travelIA.tripIntro') }}</p>
      <div class="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <RailItineraryCard v-for="trip in railTripRoutes" :key="trip.path" :trip="trip" heading="h2" />
      </div>
      <router-link :to="buildLocalizedRoute('/insights', locale)" class="mt-8 inline-flex rounded-sm py-2 font-semibold text-primary underline focus-visible:outline focus-visible:outline-2">
        {{ t('travelIA.readGuides') }} <span aria-hidden="true" class="ml-1">→</span>
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import RailItineraryCard from '@/components/RailItineraryCard.vue'
import TravelBreadcrumb from '@/components/TravelBreadcrumb.vue'
import { railTripRoutes } from '@/data/railTripRoute.mjs'
import { buildLocalizedRoute } from '@/utils/localeRouting'

const { locale, t } = useI18n()
</script>
