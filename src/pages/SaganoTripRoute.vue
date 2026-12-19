<template>
  <RailTripPage :route="route" :trip="trip" :copy="copy" :language="language"
    :branches="branches" :panels="panels" :notice="notice" />
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import RailTripPage from './RailTripPage.vue'
import { saganoTripRoute as route } from '@/data/railTripRoute.mjs'
import { adultTransport, farePeriodOn, facts, routeTimes, tokyoDate } from '@/data/saganoTrip'
import type { TripPanel } from '@/data/railTripView'
import { asSupportedLocale } from '@/utils/localeRouting'

const { locale } = useI18n()
const language = computed(() => asSupportedLocale(locale.value) ?? 'en')
const copy = computed(() => facts.copy[language.value])
const trip = {
  ...facts,
  durationHours: { direct: [routeTimes.B.typicalHours, routeTimes.B.typicalHours], extension: [routeTimes.C.typicalHours, routeTimes.C.typicalHours] },
  planningHours: { direct: routeTimes.B.planningHours, extension: routeTimes.C.planningHours },
}
const branches = computed(() => [
  { id: 'direct', label: copy.value.direct, source: 'station' },
  { id: 'boat', label: copy.value.boat, source: 'boatAccess' },
])
const { legacy, closed, planned } = facts.periods
const asOf = ref(facts.verifiedOn)
onMounted(() => { asOf.value = tokyoDate() })
const period = computed(() => farePeriodOn(asOf.value))
const notice = computed(() => {
  const t = copy.value
  if (period.value === 'legacy') return t.legacyStatus.replace('{end}', legacy.ends)
  if (period.value === 'closed') return t.winterStatus.replace('{winterEnd}', closed.ends)
  return t.afterStatus.replace('{start}', planned.starts)
})
const amounts = { legacy: adultTransport(legacy.adult), planned: adultTransport(planned.adult + planned.seatAdult) }
const yen = (value: number) => '¥' + value.toLocaleString(language.value)
const pair = (a: number, b: number) => yen(a) + ' / ' + yen(b)
const range = ([lo, hi]: number[]) => lo + '–' + hi
const budget = (value: ReturnType<typeof adultTransport>) => (['A', 'B', 'C'] as const)
  .map(key => key + ' ' + yen(value[key])).join(' · ')

const panels = computed<TripPanel[]>(() => {
  const t = copy.value
  const c = facts.components
  const o = facts.opening
  return [
    { id: 'choices', title: t.choices,
      facts: [
        [t.short, `${routeTimes.A.typicalHours} ${t.durationUnit} · ${t.planning} ${routeTimes.A.planningHours} ${t.durationUnit}`],
        [t.ranges, (['A', 'B', 'C'] as const).map(key => key + ' ' + range(routeTimes[key].minutes) + ' ' + t.minutes).join(' · ')],
      ], paragraphs: [t.shortNote], sources: ['kyoto'] },
    { id: 'tickets', title: t.fareTitle,
      facts: [
        [(period.value === 'legacy' ? t.current : t.archived) + ' · ' + legacy.starts + ' – ' + legacy.ends, budget(amounts.legacy)],
        [t.future + ' · ' + planned.starts, budget(amounts.planned)],
        [t.legacyParts, pair(legacy.adult, legacy.child)],
        [t.plannedParts, pair(planned.adult, planned.child)],
        [t.seat, pair(planned.seatAdult, planned.seatChild)],
        [t.cabin, yen(planned.cabin)],
        [t.jrPrice, yen(c.jr)], [t.busPrice, pair(c.bus, c.busChild)], [t.boatPrice, pair(c.boat, c.boatChild)],
      ], paragraphs: [t.deck, t.excludes], sources: ['railTicket', 'newTrain', 'jr', 'busFare', 'boatFare'] },
    { id: 'booking', title: t.booking,
      paragraphs: [
        t.first.replace('{start}', planned.starts).replace('{train}', String(o.firstTrain))
          .replace('{departure}', o.firstDeparture).replace('{booking}', o.firstBooking).replace('{time}', o.firstBookingTime),
        t.advance.replace('{days}', String(o.advanceDays)), ...(period.value === 'legacy' ? [t.oldBooking] : []),
        t.connection.replace('{buffer}', range(c.connectionMinutes)),
      ], sources: ['newTrain', 'retirement', 'railFaq', 'boatBook', 'bus'] },
    { id: 'disruption', title: t.fallback, notice: true,
      paragraphs: [t.weather, t.escape], sources: ['status', 'boatLive', 'bus', 'boatAccess'] },
    { id: 'accessibility', title: t.access, paragraphs: [t.accessRail, t.accessBoat.split('{min}').join(String(c.minHeightCm))],
      sources: ['railAccess', 'boatAssist', 'boatChildren'] },
    { id: 'garden', title: t.garden,
      facts: [[t.gardenFee, pair(c.garden, c.gardenChild)], [t.gardenTime, `${c.gardenOpens}–${c.gardenCloses} / ${c.gardenLastEntry}`],
        [t.gardenExtra, range(c.gardenMinutes) + ' ' + t.minutes]],
      paragraphs: [t.gardenNote], sources: ['temple'] },
  ]
})
</script>
