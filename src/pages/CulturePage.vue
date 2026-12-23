<template>
  <main class="bg-background">
    <HeroSection :title="copy.title" :subtitle="heroText" :balance-title="routeEntry.path === buyingEkiben.path">
      <template #subtitle>
        <template v-for="(phrase, index) in labels.subtitle" :key="phrase">
          {{ index && language === 'en' ? ' ' : '' }}<span data-culture-phrase class="inline-block max-w-full whitespace-nowrap">{{ phrase }}</span>
        </template>
      </template>
    </HeroSection>

    <div class="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <TravelBreadcrumb :items="breadcrumbs" />
      <figure v-if="!isHome && photo" class="content-card mt-6" data-culture-hero-photo>
        <GuideCoverImage :photo="photo"
          sizes="(min-width: 896px) 832px, (min-width: 640px) calc(100vw - 3rem), calc(100vw - 2rem)" />
        <figcaption class="content-card-credit">
          <p class="text-sm font-semibold">{{ photo.caption }}</p>
          <ImageCredit :photo="photo" :changes="getCulturePhotoChanges(routeEntry.path, language)" compact show-source-title />
        </figcaption>
      </figure>

      <component :is="routeEntry.kind === 'article' ? 'article' : 'div'"
        class="mt-6 space-y-8"
        :class="routeEntry.kind === 'article' && 'rounded-2xl border border-gray-200 bg-white p-5 sm:p-8'">
        <section v-for="section in content.sections" :key="section.title">
          <h2 class="mb-2 font-heading text-2xl font-bold text-primary">{{ section.title }}</h2>
          <p v-for="paragraph in section.paragraphs" :key="paragraph" class="mb-3 leading-8 text-gray-700 last:mb-0">{{ paragraph }}</p>
        </section>
      </component>

      <section v-if="themes.length" class="mt-10" aria-labelledby="culture-themes-title">
        <h2 id="culture-themes-title" class="mb-4 font-heading text-2xl font-bold text-primary">{{ labels.themes }}</h2>
        <div class="grid gap-4" :class="{ 'md:grid-cols-2': themes.length > 1 }">
          <CultureFeatureCard v-for="entry in themes" :key="entry.path" :entry="entry"
            :language="language" :action="labels.explore" :horizontal="themes.length === 1" />
        </div>
      </section>
      <section v-if="featured.length" class="mt-10" aria-labelledby="culture-featured-title">
        <h2 id="culture-featured-title" class="mb-4 font-heading text-2xl font-bold text-primary">{{ labels.featured }}</h2>
        <div class="grid gap-4" :class="{ 'md:grid-cols-2': featured.length > 1 }">
          <CultureFeatureCard v-for="entry in featured" :key="entry.path" :entry="entry"
            :language="language" :action="labels.read" :horizontal="featured.length === 1"
            :class="isHome && 'md:row-span-2 md:grid md:grid-rows-subgrid md:[&>.content-card-body]:self-start'" />
        </div>
      </section>

      <section v-if="content.sources" class="mt-8 rounded-2xl border border-gray-200 bg-white p-5 sm:p-8">
        <h2 class="mb-2 font-heading text-xl font-bold text-primary">{{ content.sources.title }}</h2>
        <p class="mb-3 text-sm text-gray-700">{{ content.sources.checked }}</p>
        <ul class="list-disc space-y-2 pl-5">
          <li v-for="[url, label] in content.sources.links" :key="url">
            <ExternalLink :href="url" class="text-primary underline underline-offset-4">{{ label }}</ExternalLink>
          </li>
        </ul>
      </section>

      <section class="mt-10" aria-labelledby="culture-related-title">
        <h2 id="culture-related-title" class="mb-4 font-heading text-2xl font-bold text-primary">{{ content.relatedTitle }}</h2>
        <div v-if="isRailway" class="mb-5 grid grid-cols-1 items-start gap-4 md:grid-cols-2 lg:grid-cols-3" data-culture-related-cards>
          <RailGuideCard v-if="etiquette" :slug="etiquette.slug" :title="etiquette.content.title" :summary="etiquette.content.excerpt" />
          <TramCard v-if="yamaguchi" :tram="yamaguchi" lazy-image />
          <RailItineraryCard :trip="saganoTripRoute" class="!flex" />
        </div>
        <ul class="space-y-2">
          <li v-for="item in related" :key="item.path">
            <RouterLink :to="buildLocalizedRoute(item.path, language)" class="inline-block rounded-sm py-2 font-semibold text-primary underline underline-offset-4 focus-visible:outline">
              {{ item.title }} <span aria-hidden="true">→</span>
            </RouterLink>
          </li>
        </ul>
      </section>
    </div>
  </main>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import CultureFeatureCard from '@/components/CultureFeatureCard.vue'
import ExternalLink from '@/components/ExternalLink.vue'
import GuideCoverImage from '@/components/GuideCoverImage.vue'
import HeroSection from '@/components/HeroSection.vue'
import ImageCredit from '@/components/ImageCredit.vue'
import RailGuideCard from '@/components/RailGuideCard.vue'
import RailItineraryCard from '@/components/RailItineraryCard.vue'
import TramCard from '@/components/TramCard.vue'
import TravelBreadcrumb from '@/components/TravelBreadcrumb.vue'
import { cultureContent, cultureLinks } from '@/data/cultureContent'
import { getCulturePresentation } from '@/data/culturePresentation'
import { getCulturePhoto, getCulturePhotoChanges } from '@/data/culturePhotos'
import { buyingEkiben, cultureHome, railwayCulture, cultureRoutes, cultureTrail, type CultureRoute } from '@/data/cultureRoutes.mjs'
import { getInsightBySlug } from '@/data/insights'
import { saganoTripRoute } from '@/data/railTripRoute.mjs'
import { getTramWithTranslations } from '@/utils/tramHelper'
import { asSupportedLocale, buildLocalizedRoute } from '@/utils/localeRouting'

const props = defineProps<{ routeEntry: CultureRoute }>()
const { locale } = useI18n()
const language = computed(() => asSupportedLocale(locale.value) ?? 'en')
const copy = computed(() => props.routeEntry.copy[language.value])
const content = computed(() => cultureContent[props.routeEntry.path]![language.value])
const labels = computed(() => getCulturePresentation(props.routeEntry.path, language.value))
const heroText = computed(() => labels.value.subtitle.join(language.value === 'en' ? ' ' : ''))
const breadcrumbs = computed(() => cultureTrail(props.routeEntry, language.value))
const isHome = computed(() => props.routeEntry.path === cultureHome.path)
const isRailway = computed(() => props.routeEntry.path === railwayCulture.path)
const themes = computed(() => cultureRoutes.filter(entry => entry.parent === props.routeEntry && entry.kind === 'collection'))
const featured = computed(() => cultureRoutes.filter(entry => entry.kind === 'article' &&
  (isHome.value || entry.parent === props.routeEntry)))
const etiquette = computed(() => isRailway.value ? getInsightBySlug('tram-etiquette-in-japan', language.value) : undefined)
const yamaguchi = computed(() => isRailway.value ? getTramWithTranslations('sl-yamaguchi', language.value) : undefined)
const related = computed(() => {
  const cards = [
    etiquette.value && '/insights/' + etiquette.value.slug,
    yamaguchi.value && '/tram/' + yamaguchi.value.id,
    saganoTripRoute.path,
  ]
  return cultureLinks(content.value.related).filter(item => !isRailway.value || !cards.includes(item.path))
})
const photo = computed(() => getCulturePhoto(props.routeEntry.path, language.value))
</script>