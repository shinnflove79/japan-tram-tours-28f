<template>
  <div class="flex flex-col bg-background">
    <HeroSection
      :title="slogan"
      :subtitle="subtitle"
      :image-url="homeHero.desktop.src"
      :mobile-background="homeHero.mobile"
      :background-size="homeHero.desktop"
      :background-overlay="homeHero.overlay"
    >
      <template #title>
        <template v-if="sloganFirstLine"><span class="max-sm:block">{{ sloganFirstLine }}</span><span class="max-sm:block">{{ slogan.slice(sloganFirstLine.length) }}</span></template>
        <span v-else class="max-sm:[text-wrap:balance]">{{ slogan }}</span>
      </template>
      <template v-if="subtitleLines.length" #subtitle>
        <span v-for="(line, index) in subtitleLines" :key="index" class="lg:block"><span v-for="phrase in line" :key="phrase" class="inline-block whitespace-nowrap">{{ phrase }}</span></span>
      </template>
      <template #actions>
        <div class="flex max-w-full flex-wrap justify-center gap-2" data-hero-quick-links>
          <a
            v-for="(section, index) in coreSections"
            :key="section.path"
            :href="section.anchor"
            class="rounded-lg border px-3 py-3 text-sm font-bold leading-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-5"
            :class="index === 0 ? 'border-accent bg-accent text-primary-dark hover:bg-accent-light' : 'border-accent-light bg-primary-dark/90 text-white hover:bg-primary-dark'"
          >
            {{ t(section.label) }} <span aria-hidden="true">↓</span>
          </a>
        </div>
      </template>
      <template #location>
        <router-link
          data-hero-location
          :to="buildLocalizedRoute(homeHero.railPath, locale)"
          class="absolute bottom-2.5 left-3 inline-flex min-h-8 max-w-[calc(100%-1.5rem)] items-center rounded bg-[rgb(11_18_15_/_0.66)] px-2 py-1 text-xs font-semibold leading-tight text-white underline underline-offset-2 hover:bg-primary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white"
        >
          {{ homeHero.labels[language] }}
        </router-link>
      </template>
    </HeroSection>
    <div class="container mx-auto px-4 py-2 text-center text-gray-700">
      <ImageCredit :photo="homeHero" :short-source-label="homeHero.creditShort[language]" :changes="homeHero.changes[language]" />
    </div>

    <section class="border-y border-gray-200 bg-white px-4 py-5 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <h2 class="font-heading text-3xl font-bold text-primary sm:text-4xl">{{ $t('home.seo.introTitle') }}</h2>
        <p class="mt-4 max-w-4xl font-body text-base leading-relaxed text-gray-700 sm:text-lg">
          {{ $t('home.seo.introBody') }}
        </p>
      </div>
    </section>

    <section id="featured-routes" tabindex="-1" aria-labelledby="featured-routes-title" class="featured-section">
      <div id="home-core-links" tabindex="-1" class="mx-auto max-w-7xl scroll-mt-4">
        <header class="featured-section-heading">
          <h2 id="featured-routes-title" class="featured-section-title">{{ t('home.featuredTitle') }}</h2>
          <p class="featured-section-summary">{{ t('home.featuredDescription') }}</p>
        </header>
        <div class="content-card-grid">
          <TramCard v-for="tram in featuredTrams" :key="tram.id" :tram="tram" lazy-image />
        </div>
        <div id="route-explorer" tabindex="-1" class="mt-5 scroll-mt-4">
          <router-link id="rail-directory" :to="buildLocalizedRoute('/railways', locale)" class="featured-section-link">
            {{ t('railwayDirectory.viewAll') }} <span aria-hidden="true">→</span>
          </router-link>
        </div>
      </div>
    </section>

    <section id="featured-itineraries" tabindex="-1" aria-labelledby="featured-itineraries-title" class="featured-section">
      <div class="mx-auto max-w-7xl">
        <header class="featured-section-heading">
          <h2 id="featured-itineraries-title" class="featured-section-title">{{ t('travelIA.featured') }}</h2>
          <p class="featured-section-summary">{{ t('travelIA.featuredItineraryIntro') }}</p>
        </header>
        <div class="content-card-grid">
          <RailItineraryCard v-for="trip in featuredRailTrips" :key="trip.path" :trip="trip" />
        </div>
        <router-link :to="buildLocalizedRoute('/travel-guides', locale)" class="featured-section-link mt-5">
          {{ t('travelIA.all') }} <span aria-hidden="true">→</span>
        </router-link>
      </div>
    </section>

    <section id="featured-guides" tabindex="-1" aria-labelledby="featured-guides-title" class="featured-section">
      <div class="mx-auto max-w-7xl">
        <header class="featured-section-heading">
          <h2 id="featured-guides-title" class="featured-section-title">{{ t('travelIA.featuredGuides') }}</h2>
          <p class="featured-section-summary">{{ t('travelIA.featuredGuideIntro') }}</p>
        </header>
        <div class="content-card-grid">
          <RailGuideCard v-for="guide in featuredGuides" :key="guide.slug" :slug="guide.slug"
            :title="guide.content.title" :summary="guide.content.excerpt" featured />
        </div>
        <router-link :to="buildLocalizedRoute('/insights', locale)" class="featured-section-link mt-5">
          {{ t('travelIA.readGuides') }} <span aria-hidden="true">→</span>
        </router-link>
      </div>
    </section>

    <section id="featured-culture" aria-labelledby="featured-culture-title" class="featured-section">
      <div class="mx-auto max-w-7xl">
        <header class="featured-section-heading">
          <h2 id="featured-culture-title" class="featured-section-title">{{ t('home.culture.title') }}</h2>
        </header>
        <div class="grid gap-5" :class="featuredCultureThemes.length === 1 ? 'max-w-[832px]' : 'md:grid-cols-2'">
          <CultureFeatureCard
            v-for="theme in featuredCultureThemes"
            :key="theme.path"
            :entry="theme"
            :language="language"
            :action="t('home.culture.exploreTheme')"
            :horizontal="featuredCultureThemes.length === 1"
          />
        </div>
        <router-link :to="buildLocalizedRoute(cultureHome.path, locale)" class="featured-section-link mt-5">
          {{ t('home.culture.viewAll') }} <span aria-hidden="true">→</span>
        </router-link>
      </div>
    </section>

    <section id="faq" tabindex="-1" :aria-label="t('home.seo.faqTitle')" class="scroll-mt-4 px-4 pb-6 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-7xl">
        <details class="mt-4 rounded-lg border border-gray-200 px-4 py-3 text-primary">
          <summary class="cursor-pointer rounded-sm font-semibold focus-visible:outline">{{ t('home.seo.faqTitle') }}</summary>
          <p class="mt-3 text-gray-600">{{ t('home.seo.faqDesc') }}</p>
          <div class="mt-8 space-y-4">
            <details
              v-for="item in faqItems"
              :key="item.question"
              class="rounded-xl border border-gray-200 bg-white p-5"
            >
              <summary class="cursor-pointer list-none font-heading text-lg font-semibold text-primary">
                {{ item.question }}
              </summary>
              <p class="mt-3 font-body text-sm leading-relaxed text-gray-600">
                {{ item.answer }}
              </p>
            </details>
          </div>
        </details>
      </div>
    </section>

    <div class="mx-auto flex w-full max-w-7xl justify-end px-4 pb-6 sm:px-6 md:hidden">
      <a href="#main-content" class="rounded-full bg-primary px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
        {{ t('home.seo.backToTop') }}
      </a>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, watchEffect } from 'vue'
import { useI18n } from 'vue-i18n'
import HeroSection from '@/components/HeroSection.vue'
import TramCard from '@/components/TramCard.vue'
import RailItineraryCard from '@/components/RailItineraryCard.vue'
import RailGuideCard from '@/components/RailGuideCard.vue'
import CultureFeatureCard from '@/components/CultureFeatureCard.vue'
import { coreSections } from '@/data/coreNavigation'
import { cultureHome, railwayCulture, type CultureRoute } from '@/data/cultureRoutes.mjs'
import { getFeaturedGuides, type InsightsLocale } from '@/data/insights'
import { featuredRailTrips } from '@/data/railTripRoute.mjs'
import ImageCredit from '@/components/ImageCredit.vue'
import homeHero from '@/data/homeHero.json'
import { getTramWithTranslations } from '@/utils/tramHelper'
import { asSupportedLocale, buildLocalizedRoute } from '@/utils/localeRouting'

const { locale, t } = useI18n()
const language = computed(() => asSupportedLocale(locale.value) ?? 'en')
const slogan = computed(() => t('brand.slogan'))
const subtitle = computed(() => t('brand.homeSubtitle'))
const subtitlePhraseEndings = {
  en: [],
  ja: [['鉄道を', '探し、'], ['モデルコースと', '鉄道旅ガイドで', '次の旅を', 'しましょう。']],
  'zh-TW': [['鐵道，', '旅遊攻略', '行程，'], ['出發前', '旅行指南', '準備。']],
}

const subtitleLines = computed(() => {
  const lines: string[][] = []
  let start = 0
  for (const endings of subtitlePhraseEndings[language.value]) {
    const line: string[] = []
    for (const ending of endings) {
      const index = subtitle.value.indexOf(ending, start)
      if (index < 0) return []
      const end = index + ending.length
      line.push(subtitle.value.slice(start, end))
      start = end
    }
    lines.push(line)
  }
  return start === subtitle.value.length ? lines : []
})
const sloganFirstLine = computed(() => {
  const firstLine = homeHero.titleFirstLine[language.value]
  return slogan.value.startsWith(firstLine) ? firstLine : ''
})

const featuredGuides = computed(() => getFeaturedGuides(locale.value as InsightsLocale))
const featuredIds = [
  'twilight-express-mizukaze', 'izukyu-saphir-odoriko', 'west-express-ginga',
  'sagano-romantic-train', 'hakone-tozan', 'izukyu-resort21', 'enoden',
  'jr-east-satono', 'hakodate-tram',
]
const featuredTrams = computed(() => featuredIds.flatMap(id => {
  const tram = getTramWithTranslations(id, locale.value)
  return tram ? [tram] : []
}))

const featuredCultureThemes: readonly CultureRoute[] = [railwayCulture]

const faqItems = computed(() => [
  { question: t('home.seo.faqQ1'), answer: t('home.seo.faqA1') },
  { question: t('home.seo.faqQ2'), answer: t('home.seo.faqA2') },
  { question: t('home.seo.faqQ3'), answer: t('home.seo.faqA3') },
  { question: t('home.seo.faqQ4'), answer: t('home.seo.faqA4') },
  { question: t('home.seo.faqQ5'), answer: t('home.seo.faqA5') },
])

const faqSchema = computed(() => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.value.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
}))

watchEffect(() => {
  if (typeof document === 'undefined') return

  const scriptId = 'home-faq-jsonld'
  let script = document.getElementById(scriptId) as HTMLScriptElement | null

  if (!script) {
    script = document.createElement('script')
    script.id = scriptId
    script.type = 'application/ld+json'
    script.setAttribute('data-managed', 'faq-jsonld')
    document.head.appendChild(script)
  }

  script.textContent = JSON.stringify(faqSchema.value)
})

onBeforeUnmount(() => {
  const script = document.getElementById('home-faq-jsonld')
  if (script) {
    script.remove()
  }
})
</script>
