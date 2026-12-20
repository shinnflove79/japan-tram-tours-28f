<template>
  <div class="bg-background px-4 py-16 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-7xl">
      <header class="mb-10">
        <h1 class="mb-4 font-heading text-4xl font-bold text-primary">{{ t('nav.guides') }}</h1>
        <p class="font-body text-lg text-gray-700">{{ t('travelIA.guideIntro') }}</p>
      </header>

      <div class="content-card-grid">
        <RailGuideCard v-for="article in localizedInsights" :key="article.slug" :slug="article.slug"
          :title="article.content.title" :summary="article.content.excerpt" heading="h2" />
      </div>
      <router-link :to="buildLocalizedRoute('/travel-guides', locale)" class="mt-8 inline-flex rounded-sm py-2 font-semibold text-primary underline focus-visible:outline focus-visible:outline-2">
        {{ t('travelIA.all') }} <span aria-hidden="true" class="ml-1">→</span>
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import RailGuideCard from '@/components/RailGuideCard.vue'
import { getInsightsForLocale, type InsightsLocale } from '@/data/insights'
import { buildLocalizedRoute } from '@/utils/localeRouting'

const { locale, t } = useI18n()
const localizedInsights = computed(() => getInsightsForLocale(locale.value as InsightsLocale))
</script>
