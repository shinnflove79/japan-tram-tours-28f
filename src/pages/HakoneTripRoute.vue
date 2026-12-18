<template>
  <RailTripPage :route="route" :trip="trip" :copy="copy" :language="language" :branches="branches" :panels="panels" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import RailTripPage from './RailTripPage.vue'
import route from '@/data/railTripRoute.mjs'
import { hakoneRailTrip as facts, hakoneRailFares as fares } from '@/data/railTrip'
import type { TripPanel } from '@/data/railTripView'
import { asSupportedLocale } from '@/utils/localeRouting'

const { locale } = useI18n()
const language = computed(() => asSupportedLocale(locale.value) ?? 'en')
const copy = computed(() => facts.copy[language.value])
const trip = { ...facts, durationHours: { direct: facts.durationHours.direct, extension: facts.durationHours.gora } }
const yen = (n: number) => '¥' + n.toLocaleString(language.value)
const branches = computed(() => [
  { id: 'direct', label: copy.value.direct, source: 'return' },
  { id: 'gora', label: copy.value.optional, source: 'goraTimetable' },
])
const panels = computed<TripPanel[]>(() => {
  const text = copy.value
  return [
    { id: 'museum', title: text.museum,
      facts: [[text.hours, facts.museum.opens + '–' + facts.museum.closes], [text.last, facts.museum.lastEntry],
        [text.onsite, yen(facts.fares.museumOnsite)], [text.online, yen(facts.fares.museumOnline)]],
      paragraphs: [text.access], sources: ['museum'] },
    { id: 'tickets', title: text.tickets,
      facts: [[text.baseFare, yen(fares.direct) + ' (' + yen(facts.fares.baseEachWay) + ' × 2)'],
        [text.viaFare, yen(fares.viaGora)], [text.extra, yen(facts.fares.goraExtra)]],
      paragraphs: [text.fareNote, text.pass], sources: ['rail', 'pass'] },
    { id: 'disruption', title: text.fallback, notice: true,
      paragraphs: [text.backup.replace('{walk}', String(facts.fallback.walkMinutes))], sources: ['status', 'bus', 'access'] },
  ]
})
</script>
