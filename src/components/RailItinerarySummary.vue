<template>
  <p class="flex flex-wrap gap-x-2 text-sm font-semibold leading-relaxed text-primary">
    <span>{{ t('travelIA.duration', { hours: trip.durationHours.join('–') }) }}</span>
    <span>{{ t(trip.feeVariesByDate ? 'travelIA.datedFee' : 'travelIA.fee') }}</span>
  </p>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { RailTripRoute } from '@/data/railTripRoute.mjs'

defineProps<{ trip: RailTripRoute }>()
const { t } = useI18n()
</script>
