<template>
  <div class="min-h-screen bg-background">
    <HeroSection
      :title="guide.name"
      :image-url="guide.imageUrl"
      :image-notice="guide.imageNotice"
      :photo="getRailPhoto(guide.id, locale)"
    />
    <article class="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <p class="mb-3 font-body text-sm font-semibold text-primary">{{ t('transportGuides.category') }} · {{ guide.location }}</p>
      <p class="mb-8 font-body leading-7 text-gray-700">{{ guide.intro }}</p>

      <section v-for="section in guide.sections" :key="section.heading" class="mb-8 border-b border-gray-200 pb-6">
        <h2 class="mb-3 font-heading text-2xl font-bold text-primary">{{ section.heading }}</h2>
        <p class="mb-3 font-body leading-7 text-gray-700">{{ section.text }}</p>
        <ul class="list-disc space-y-2 pl-5">
          <li v-for="link in section.links" :key="link.url">
            <ExternalLink :href="link.url" class="font-semibold text-primary underline">{{ link.label }}</ExternalLink>
          </li>
        </ul>
      </section>

      <p v-if="guide.relatedTram" class="mb-6">
        <router-link
          :to="buildLocalizedRoute(`/tram/${guide.relatedTram.id}`, locale)"
          class="font-semibold text-primary underline"
        >
          {{ guide.relatedTram.label }}
        </router-link>
      </p>
      <router-link :to="buildLocalizedRoute('/', locale)" class="font-semibold text-primary underline">
        {{ t('tramDetails.backToHome') }}
      </router-link>
    </article>
  </div>
</template>

<script setup lang="ts">
import ExternalLink from '@/components/ExternalLink.vue'
import { useI18n } from 'vue-i18n'
import HeroSection from '@/components/HeroSection.vue'
import { getRailPhoto } from '@/data/railPhotos'
import type { TransportGuide } from '@/types/tram'
import { buildLocalizedRoute } from '@/utils/localeRouting'

defineProps<{ guide: TransportGuide }>()
const { locale, t } = useI18n()
</script>
