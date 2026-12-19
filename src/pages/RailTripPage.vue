<template>
  <main class="bg-background text-primary" data-rail-trip>
    <header class="bg-primary-dark px-4 py-5 text-white sm:px-8 sm:py-8">
      <div class="mx-auto max-w-4xl">
        <TravelBreadcrumb :title="heading.title" class="mb-3 text-gray-100" />
        <h1 class="max-w-3xl font-heading text-2xl font-bold leading-tight sm:text-4xl"
          :class="{ 'text-balance': language === 'zh-TW' && route.railId === 'enoden' }">{{ heading.title }}</h1>
        <p class="mt-2 max-w-2xl leading-relaxed text-gray-100">{{ heading.excerpt }}</p>
        <p class="mt-3 text-sm font-semibold">{{ copy.loop }} · {{ place(trip.start) }}<template v-if="trip.end !== trip.start"> → {{ place(trip.end) }}</template></p>
        <p class="mt-1 text-sm text-gray-100">
          {{ copy.duration }} {{ range(trip.durationHours.direct) }} {{ copy.durationUnit }} ·
          {{ copy.via }} {{ range(trip.durationHours.extension) }} {{ copy.durationUnit }}
        </p>
        <p v-if="trip.planningHours" class="mt-1 text-sm text-gray-100" data-trip-planning>
          {{ copy.planning }} · {{ copy.planningDirect ?? copy.duration }} {{ trip.planningHours.direct }} {{ copy.durationUnit }} /
          {{ copy.planningExtension ?? copy.via }} {{ trip.planningHours.extension }} {{ copy.durationUnit }}
        </p>
        <p v-if="notice" class="mt-2 max-w-2xl text-sm text-gray-100" data-trip-service-notice>{{ notice }}</p>
        <ExternalLink :href="sourceUrl('status')" class="trip-link mt-1 text-accent-light">{{ copy.check }}</ExternalLink>
      </div>
    </header>
    <div class="mx-auto max-w-4xl space-y-7 px-4 py-5 sm:px-8 sm:py-8">
      <nav class="flex flex-wrap gap-x-4 border-b border-primary/15 pb-2 text-sm font-semibold" :aria-label="copy.steps">
        <a v-for="section in sections" :key="section.id" :href="'#'+section.id" class="trip-link">{{ section.label }}</a>
      </nav>

      <section id="main-route" class="scroll-mt-24" tabindex="-1">
        <h2 class="font-heading text-2xl font-bold">{{ copy.steps }}</h2>
        <p class="mt-2 max-w-2xl text-sm leading-6 text-slate-700">{{ copy.condition }}</p>
        <p v-if="trip.connectionBufferMinutes[1] > 0" class="mt-1 max-w-2xl text-sm leading-6 text-slate-700">{{ range(trip.connectionBufferMinutes) }} {{ copy.timing }}</p>
        <ol class="trip-timeline mt-5">
          <li v-for="(step, i) in byGroup('main')" :key="step.id" :data-trip-step="step.id">
            <span aria-hidden="true" class="trip-number">{{ i + 1 }}</span>
            <h3 class="font-bold">{{ stepHeading(step) }}</h3>
            <p class="text-sm font-semibold text-slate-700">{{ copy.modes[step.mode] }} · {{ range(step.minutes) }} {{ copy.minutes }}</p>
            <p class="mt-1 leading-6 text-slate-700">{{ step.text[language] }}</p>
          </li>
        </ol>
      </section>

      <section id="return" class="scroll-mt-24" tabindex="-1">
        <h2 class="mb-3 font-heading text-2xl font-bold">{{ copy.return }}</h2>
        <div class="grid items-start gap-4 md:grid-cols-2">
          <section v-for="branch in branches" :key="branch.id" class="rounded-xl border border-primary/15 bg-white p-4 sm:p-5">
            <h3 class="font-bold">{{ branch.label }}</h3>
            <ol class="trip-timeline mt-4">
              <li v-for="(step, i) in byGroup(branch.id)" :key="step.id" :data-trip-step="step.id">
                <span aria-hidden="true" class="trip-number">{{ i + 1 }}</span>
                <h4 class="font-bold">{{ stepHeading(step) }}</h4>
                <p class="text-sm font-semibold text-slate-700">{{ copy.modes[step.mode] }} · {{ range(step.minutes) }} {{ copy.minutes }}</p>
                <p class="mt-1 leading-6 text-slate-700">{{ step.text[language] }}</p>
              </li>
            </ol>
            <ExternalLink :href="sourceUrl(branch.source)" class="trip-link text-sm">{{ trip.sources[branch.source].label[language] }}</ExternalLink>
          </section>
        </div>
      </section>

      <section v-for="panel in panels" :id="panel.id" :key="panel.id" class="scroll-mt-24 rounded-xl border p-4 sm:p-5"
        :class="panel.notice ? 'border-primary/20 bg-primary/5' : 'border-primary/15 bg-white'" tabindex="-1">
        <h2 class="font-heading text-2xl font-bold">{{ panel.title }}</h2>
        <dl v-if="panel.facts?.length" class="trip-facts">
          <div v-for="[label, value] in panel.facts" :key="label"><dt>{{ label }}</dt><dd>{{ value }}</dd></div>
        </dl>
        <p v-for="(paragraph, index) in panel.paragraphs" :key="paragraph" class="leading-6 text-slate-700"
          :class="index === 0 && !panel.notice ? 'mt-3' : 'mt-2'">{{ paragraph }}</p>
        <div class="flex flex-wrap gap-x-4">
          <ExternalLink v-for="id in panel.sources" :key="id" :href="sourceUrl(id)" class="trip-link">{{ trip.sources[id].label[language] }}</ExternalLink>
        </div>
      </section>
      <figure v-if="photo" class="max-w-xl" data-trip-photo>
        <img class="h-auto w-full rounded-lg" :src="photo.variants.card.src" :alt="photo.alt"
          :width="photo.variants.card.width" :height="photo.variants.card.height" loading="lazy" decoding="async" />
        <figcaption class="mt-2 text-sm leading-6 text-slate-700">
          <p>{{ photo.caption }}</p>
          <p v-if="copy.photoNote">{{ copy.photoNote }}</p>
          <ImageCredit :photo="photo" />
        </figcaption>
      </figure>

      <section class="border-t border-slate-200 pt-4">
        <h2 class="font-heading text-2xl font-bold">{{ copy.sources }}</h2>
        <p class="mt-2 text-sm text-slate-700">{{ copy.verified }} <time :datetime="trip.verifiedOn">{{ trip.verifiedOn }}</time></p>
        <router-link :to="buildLocalizedRoute('/tram/' + route.railId, language)" class="trip-link font-semibold" data-trip-rail-link>
          {{ copy.rail }}
        </router-link>
      </section>
    </div>
  </main>
</template>

<script setup lang="ts">
import ExternalLink from '@/components/ExternalLink.vue'
import { computed } from 'vue'
import ImageCredit from '@/components/ImageCredit.vue'
import TravelBreadcrumb from '@/components/TravelBreadcrumb.vue'
import type { RailTripRoute } from '@/data/railTripRoute.mjs'
import type { TripBranch, TripCopy, TripData, TripPanel, TripStep } from '@/data/railTripView'
import { getRailPhoto } from '@/data/railPhotos'
import { buildLocalizedRoute, type SupportedLocale } from '@/utils/localeRouting'

const props = defineProps<{ route: RailTripRoute; trip: TripData; copy: TripCopy; language: SupportedLocale;
  branches: TripBranch[]; panels: TripPanel[]; notice?: string }>()
const heading = computed(() => props.route.copy[props.language])
const photo = computed(() => getRailPhoto(props.route.railId, props.language))
const place = (id: string) => props.trip.places[id][props.language]
const byGroup = (id: string) => props.trip.steps.filter((step) => step.group === id)
const stepHeading = (step: TripStep) => step.to === step.from ? place(step.from) : place(step.from) + ' → ' + place(step.to)
const range = ([min, max]: number[]) => min === max ? String(min) : min + '–' + max
const sections = computed(() => [
  { id: 'main-route', label: props.copy.steps }, { id: 'return', label: props.copy.return },
  ...props.panels.map(({ id, title }) => ({ id, label: title })),
])
function sourceUrl(id: string) {
  const source = props.trip.sources[id]
  return source.byLocale?.[props.language] ?? source.url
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
