<template>
  <main class="bg-background text-primary" data-rail-trip>
    <header class="bg-primary-dark px-4 py-5 text-white sm:px-8 sm:py-8">
      <div class="mx-auto max-w-4xl">
        <h1 class="max-w-3xl font-heading text-2xl font-bold leading-tight sm:text-4xl">{{ heading.title }}</h1>
        <p class="mt-2 max-w-2xl leading-relaxed text-gray-100">{{ heading.excerpt }}</p>
        <p class="mt-3 text-sm font-semibold">{{ copy.loop }} · {{ place(trip.start) }}</p>
        <p class="mt-1 text-sm text-gray-100">
          {{ copy.duration }} {{ range(trip.durationHours.direct) }} {{ copy.durationUnit }} ·
          {{ copy.via }} {{ range(trip.durationHours.gora) }} {{ copy.durationUnit }}
        </p>
        <a :href="sourceUrl('status')" class="trip-link mt-1 text-accent-light">{{ copy.check }}</a>
      </div>
    </header>
    <div class="mx-auto max-w-4xl space-y-7 px-4 py-5 sm:px-8 sm:py-8">
      <nav class="flex flex-wrap gap-x-4 border-b border-primary/15 pb-2 text-sm font-semibold" :aria-label="copy.steps">
        <a v-for="section in sections" :key="section.id" :href="'#'+section.id" class="trip-link">{{ section.label }}</a>
      </nav>

      <section id="main-route" class="scroll-mt-24" tabindex="-1">
        <h2 class="font-heading text-2xl font-bold">{{ copy.steps }}</h2>
        <p class="mt-2 max-w-2xl text-sm leading-6 text-slate-700">{{ copy.condition }}</p>
        <p class="mt-1 max-w-2xl text-sm leading-6 text-slate-700">{{ range(trip.connectionBufferMinutes) }} {{ copy.timing }}</p>
        <ol class="trip-timeline mt-5">
          <li v-for="(step, i) in byGroup('main')" :key="step.id" :data-trip-step="step.id">
            <span aria-hidden="true" class="trip-number">{{ i + 1 }}</span>
            <h3 class="font-bold">{{ stepHeading(step) }}</h3>
            <p class="text-sm font-semibold text-slate-700">{{ copy.modes[mode(step)] }} · {{ range(step.minutes) }} {{ copy.minutes }}</p>
            <p class="mt-1 leading-6 text-slate-700">{{ step.text[language] }}</p>
          </li>
        </ol>
      </section>

      <section id="return" class="scroll-mt-24" tabindex="-1">
        <h2 class="mb-3 font-heading text-2xl font-bold">{{ copy.return }}</h2>
        <div class="grid gap-4 md:grid-cols-2">
          <section v-for="branch in branches" :key="branch.id" class="rounded-xl border border-primary/15 bg-white p-4 sm:p-5">
            <h3 class="font-bold">{{ branch.label }}</h3>
            <ol class="trip-timeline mt-4">
              <li v-for="(step, i) in byGroup(branch.id)" :key="step.id" :data-trip-step="step.id">
                <span aria-hidden="true" class="trip-number">{{ i + 1 }}</span>
                <h4 class="font-bold">{{ stepHeading(step) }}</h4>
                <p class="text-sm font-semibold text-slate-700">{{ copy.modes[mode(step)] }} · {{ range(step.minutes) }} {{ copy.minutes }}</p>
                <p class="mt-1 leading-6 text-slate-700">{{ step.text[language] }}</p>
              </li>
            </ol>
            <a :href="sourceUrl(branch.source)" class="trip-link text-sm">{{ trip.sources[branch.source].label[language] }}</a>
          </section>
        </div>
      </section>

      <section id="museum" class="scroll-mt-24 rounded-xl border border-primary/15 bg-white p-4 sm:p-5" tabindex="-1">
        <h2 class="font-heading text-2xl font-bold">{{ copy.museum }}</h2>
        <dl class="trip-facts">
          <div><dt>{{ copy.hours }}</dt><dd>{{ trip.museum.opens }}–{{ trip.museum.closes }}</dd></div>
          <div><dt>{{ copy.last }}</dt><dd>{{ trip.museum.lastEntry }}</dd></div>
          <div><dt>{{ copy.onsite }}</dt><dd>{{ yen(trip.fares.museumOnsite) }}</dd></div>
          <div><dt>{{ copy.online }}</dt><dd>{{ yen(trip.fares.museumOnline) }}</dd></div>
        </dl>
        <p class="mt-3 leading-6 text-slate-700">{{ copy.access }}</p>
        <a :href="sourceUrl('museum')" class="trip-link">{{ trip.sources.museum.label[language] }}</a>
      </section>

      <section id="tickets" class="scroll-mt-24 rounded-xl border border-primary/15 bg-white p-4 sm:p-5" tabindex="-1">
        <h2 class="font-heading text-2xl font-bold">{{ copy.tickets }}</h2>
        <dl class="trip-facts">
          <div><dt>{{ copy.baseFare }}</dt><dd>{{ yen(fares.direct) }} ({{ yen(trip.fares.baseEachWay) }} × 2)</dd></div>
          <div><dt>{{ copy.viaFare }}</dt><dd>{{ yen(fares.viaGora) }}</dd></div>
          <div><dt>{{ copy.extra }}</dt><dd>{{ yen(trip.fares.goraExtra) }}</dd></div>
        </dl>
        <p class="mt-3 leading-6 text-slate-700">{{ copy.fareNote }}</p>
        <p class="mt-2 leading-6 text-slate-700">{{ copy.pass }}</p>
        <div class="flex flex-wrap gap-x-4">
          <a v-for="id in ticketSources" :key="id" :href="sourceUrl(id)" class="trip-link">{{ trip.sources[id].label[language] }}</a>
        </div>
      </section>

      <section id="disruption" class="scroll-mt-24 rounded-xl border border-primary/20 bg-primary/5 p-4 sm:p-5" tabindex="-1">
        <h2 class="font-heading text-2xl font-bold">{{ copy.fallback }}</h2>
        <p class="mt-2 leading-6 text-slate-700">{{ copy.backup.replace('{walk}', String(trip.fallback.walkMinutes)) }}</p>
        <div class="flex flex-wrap gap-x-4">
          <a v-for="id in fallbackSources" :key="id" :href="sourceUrl(id)" class="trip-link">{{ trip.sources[id].label[language] }}</a>
        </div>
      </section>

      <figure v-if="photo" class="max-w-xl" data-trip-photo>
        <img class="h-auto w-full rounded-lg" :src="photo.variants.card.src" :alt="photo.alt"
          :width="photo.variants.card.width" :height="photo.variants.card.height" loading="lazy" decoding="async" />
        <figcaption class="mt-2 text-sm leading-6 text-slate-700">
          <p>{{ photo.caption }}</p>
          <ImageCredit :photo="photo" />
        </figcaption>
      </figure>

      <section class="border-t border-slate-200 pt-4">
        <h2 class="font-heading text-2xl font-bold">{{ copy.sources }}</h2>
        <p class="mt-2 text-sm text-slate-700">{{ copy.verified }} <time :datetime="trip.verifiedOn">{{ trip.verifiedOn }}</time></p>
        <router-link :to="buildLocalizedRoute('/tram/' + route.railId, locale)" class="trip-link font-semibold" data-trip-rail-link>
          {{ copy.rail }}
        </router-link>
      </section>
    </div>
  </main>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import ImageCredit from '@/components/ImageCredit.vue'
import { hakoneRailTrip as trip, hakoneRailFares as fares } from '@/data/railTrip'
import route from '@/data/railTripRoute.mjs'
import { getRailPhoto } from '@/data/railPhotos'
import { asSupportedLocale, buildLocalizedRoute } from '@/utils/localeRouting'

const { locale } = useI18n()
const language = computed(() => asSupportedLocale(locale.value) ?? 'en')
const heading = computed(() => route.copy[language.value])
const copy = computed(() => trip.copy[language.value])
const photo = computed(() => getRailPhoto(route.railId, language.value))
type Place = keyof typeof trip.places
type Source = keyof typeof trip.sources
type Step = (typeof trip.steps)[number]
type Mode = keyof typeof trip.copy.en.modes
const place = (id: string) => trip.places[id as Place][language.value]
const mode = (step: Step) => step.mode as Mode
const byGroup = (id: string) => trip.steps.filter((step) => step.group === id)
const stepHeading = (step: Step) => step.to === step.from ? place(step.from) : place(step.from) + ' → ' + place(step.to)
const range = ([min, max]: number[]) => min === max ? String(min) : min + '–' + max
const yen = (value: number) => '¥' + value.toLocaleString(language.value)
const sections = computed(() => [
  { id: 'main-route', label: copy.value.steps }, { id: 'return', label: copy.value.return },
  { id: 'museum', label: copy.value.museum }, { id: 'tickets', label: copy.value.tickets },
  { id: 'disruption', label: copy.value.fallback },
])
const branches = computed(() => [
  { id: 'direct', label: copy.value.direct, source: 'return' },
  { id: 'gora', label: copy.value.optional, source: 'goraTimetable' },
] as const)
const ticketSources = ['rail', 'pass'] as const
const fallbackSources = ['status', 'bus', 'access'] as const
function sourceUrl(id: Source) {
  const source = trip.sources[id]
  if ('byLocale' in source) {
    const urls: Partial<Record<typeof language.value, string>> = source.byLocale
    return urls[language.value] ?? source.url
  }
  return source.url
}
</script>

<style scoped>
.trip-link {
  @apply inline-flex min-h-11 max-w-full items-center py-1 underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent;
}
.trip-timeline {
  @apply ml-3 space-y-5 border-l border-accent/50 pl-5;
}
.trip-timeline li {
  @apply relative;
}
.trip-number {
  @apply absolute -left-8 top-0 inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-white;
}
.trip-facts {
  @apply mt-3 space-y-2;
}
.trip-facts div {
  @apply flex flex-wrap items-baseline justify-between gap-x-4 border-b border-primary/10 pb-2;
}
.trip-facts dd {
  @apply font-semibold;
}
</style>
