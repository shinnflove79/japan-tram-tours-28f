<template>
  <main class="bg-background">
    <HeroSection :title="copy.title" :subtitle="copy.description" />

    <div class="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <TravelBreadcrumb :items="breadcrumbs" />
      <article v-if="routeEntry.kind === 'article'" class="mt-6 space-y-8">
        <figure v-if="photo" class="content-card">
          <GuideCoverImage
            :photo="photo"
            sizes="(min-width: 896px) 832px, (min-width: 640px) calc(100vw - 3rem), calc(100vw - 2rem)"
          />
          <figcaption class="content-card-credit">
            <p class="text-sm font-semibold">{{ photo.caption }}</p>
            <ImageCredit :photo="photo" compact show-source-title />
          </figcaption>
        </figure>
        <div class="space-y-8 rounded-2xl border border-gray-200 bg-white p-5 sm:p-8">
          <section v-for="section in content.sections" :key="section.title">
            <h2 class="mb-3 font-heading text-2xl font-bold text-primary">{{ section.title }}</h2>
            <p v-for="paragraph in section.paragraphs" :key="paragraph" class="mb-3 leading-8 text-gray-700 last:mb-0">
              {{ paragraph }}
            </p>
          </section>
        </div>
        <section v-if="content.sources" class="rounded-2xl border border-gray-200 bg-white p-5 sm:p-8">
          <h2 class="mb-2 font-heading text-xl font-bold text-primary">{{ content.sources.title }}</h2>
          <p class="mb-3 text-sm text-gray-700">{{ content.sources.checked }}</p>
          <ul class="list-disc space-y-2 pl-5">
            <li v-for="[url, label] in content.sources.links" :key="url">
              <ExternalLink :href="url" class="text-primary underline underline-offset-4">{{ label }}</ExternalLink>
            </li>
          </ul>
        </section>
      </article>
      <template v-else>
        <div class="mt-6 space-y-6">
          <section v-for="section in content.sections" :key="section.title">
            <h2 class="mb-2 font-heading text-2xl font-bold text-primary">{{ section.title }}</h2>
            <p v-for="paragraph in section.paragraphs" :key="paragraph" class="leading-8 text-gray-700">{{ paragraph }}</p>
          </section>
        </div>
        <section v-if="featured.length" class="mt-8" aria-labelledby="culture-featured-title">
          <h2 id="culture-featured-title" class="mb-3 font-heading text-2xl font-bold text-primary">{{ featuredLabel }}</h2>
          <ul class="space-y-4">
            <li v-for="entry in featured" :key="entry.path">
              <div class="content-card border-l-4 border-l-accent p-5 sm:p-6">
                <h3 class="font-heading text-xl font-bold text-primary">
                  <RouterLink :to="buildLocalizedRoute(entry.path, language)" class="rounded-sm underline underline-offset-4 focus-visible:outline">
                    {{ entry.copy[language].title }} <span aria-hidden="true">→</span>
                  </RouterLink>
                </h3>
                <p class="mt-2 leading-7 text-gray-700">{{ entry.copy[language].description }}</p>
              </div>
            </li>
          </ul>
        </section>
      </template>
      <section class="mt-8" aria-labelledby="culture-related-title">
        <h2 id="culture-related-title" class="mb-3 font-heading text-2xl font-bold text-primary">{{ content.relatedTitle }}</h2>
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
import ExternalLink from '@/components/ExternalLink.vue'
import GuideCoverImage from '@/components/GuideCoverImage.vue'
import HeroSection from '@/components/HeroSection.vue'
import ImageCredit from '@/components/ImageCredit.vue'
import TravelBreadcrumb from '@/components/TravelBreadcrumb.vue'
import { cultureContent, cultureLinks } from '@/data/cultureContent'
import { cultureHome, railwayCulture, steamHeritage, cultureTrail, type CultureRoute } from '@/data/cultureRoutes.mjs'
import { getRailPhoto } from '@/data/railPhotos'
import { asSupportedLocale, buildLocalizedRoute } from '@/utils/localeRouting'

const props = defineProps<{ routeEntry: CultureRoute }>()
const { locale } = useI18n()
const language = computed(() => asSupportedLocale(locale.value) ?? 'en')
const copy = computed(() => props.routeEntry.copy[language.value])
const content = computed(() => cultureContent[props.routeEntry.path]![language.value])
const breadcrumbs = computed(() => cultureTrail(props.routeEntry, language.value))
const related = computed(() => cultureLinks(content.value.related))
const featured = computed(() => {
  if (props.routeEntry.path === cultureHome.path) return [railwayCulture, steamHeritage]
  if (props.routeEntry.path === railwayCulture.path) return [steamHeritage]
  return []
})
const labels = {
  en: { home: 'Themes and featured reading', railway: 'Featured railway heritage' },
  ja: { home: 'テーマとおすすめの記事', railway: '特集記事' },
  'zh-TW': { home: '文化主題與精選文章', railway: '精選鐵道文化專題' },
}
const featuredLabel = computed(() => labels[language.value][props.routeEntry.path === cultureHome.path ? 'home' : 'railway'])
const photo = computed(() => props.routeEntry.kind === 'article' ? getRailPhoto('sl-yamaguchi', language.value) : undefined)
</script>
