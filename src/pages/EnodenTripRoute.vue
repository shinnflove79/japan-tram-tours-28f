<template>
  <RailTripPage :route="enodenTripRoute" :trip="trip" :copy="copy" :language="language" :branches="branches" :panels="panels" />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import RailTripPage from './RailTripPage.vue'
import { enodenTripRoute } from '@/data/railTripRoute.mjs'
import facts from '@/data/enodenRailTrip.json'
import { tripDuration } from '@/data/tripDuration'
import { enodenTripFares, enodenVisitCosts } from '@/data/enodenTripFares'
import type { TripPanel } from '@/data/railTripView'
import { asSupportedLocale } from '@/utils/localeRouting'

const direct = tripDuration(facts, 'direct')
const coast = tripDuration(facts, 'coast')
const trip = {
  ...facts,
  durationHours: { direct: [direct.typicalHours, direct.typicalHours], extension: [coast.typicalHours, coast.typicalHours] },
  planningHours: { direct: direct.planningHours, extension: coast.planningHours },
}

const { locale } = useI18n()
const language = computed(() => asSupportedLocale(locale.value) ?? 'en')
const text = computed(() => trip.copy[language.value])
const copy = computed(() => ({ ...text.value, loop: text.value.startLabel, durationUnit: text.value.unit }))
const yen = (n: number) => '¥' + n.toLocaleString(language.value)
const sum = (parts: number[]) => yen(parts.reduce((a, b) => a+b, 0)) + ' (' + parts.map(yen).join(' + ') + ')'
const branches = computed(() => [
  { id: 'direct', label: text.value.direct, source: 'fujisawa' },
  { id: 'coast', label: text.value.extension, source: 'coast' },
])
const hours = ([open, close, last]: string[]) => open + '–' + close + ' (' + text.value.last + ' ' + last + ')'
const panels = computed<TripPanel[]>(() => {
  const t = text.value
  return [
    { id: 'visits', title: t.visits, facts: [
      [t.buddhaSummer, hours(trip.hours.buddhaSummer)], [t.buddhaWinter, hours(trip.hours.buddhaWinter)],
      [t.haseSummer, hours(trip.hours.haseSummer)], [t.haseWinter, hours(trip.hours.haseWinter)],
      [t.templeFares, yen(trip.fares.buddha) + ' / ' + yen(trip.fares.hasedera)],
    ], paragraphs: [t.access], sources: ['buddha', 'hasedera'] },
    { id: 'tickets', title: t.tickets, facts: [
      [t.basicFare, sum(enodenTripFares.direct)], [t.extensionFare, sum(enodenTripFares.extension)],
      [t.passFare, yen(trip.fares.dayPass)],
      [t.baseTotal, yen(enodenVisitCosts.direct)], [t.coastTotal, yen(enodenVisitCosts.extension)],
    ], paragraphs: [t.ticketNote, t.exclusions], sources: ['kamakura', 'hase', 'enoshima', 'shichiri', 'pass'] },
    { id: 'disruption', title: t.fallback, notice: true, paragraphs: [t.backup], sources: ['status', 'bus', 'island', 'islandWalk', 'weather'] },
    { id: 'crossing-safety', title: t.safety, notice: true, paragraphs: [t.safetyNote], sources: ['safety', 'manners'] },
  ]
})
</script>
