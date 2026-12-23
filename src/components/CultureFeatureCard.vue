<template>
  <article class="content-card" :class="{ 'md:grid md:grid-cols-2': horizontal && photo, 'self-start': !photo }" data-culture-feature>
    <figure v-if="photo">
      <GuideCoverImage :photo="photo"
        :sizes="horizontal ? '(min-width: 896px) 416px, (min-width: 768px) 45vw, calc(100vw - 2rem)' : '(min-width: 768px) 416px, calc(100vw - 2rem)'" />
      <figcaption class="content-card-credit">
        <p class="text-sm font-semibold">{{ photo.caption }}</p>
        <ImageCredit :photo="photo" :changes="getCulturePhotoChanges(entry.path, language)" compact />
      </figcaption>
    </figure>
    <div class="content-card-body flex-1 self-center p-5 sm:p-6">
      <h3 class="content-card-title">{{ entry.copy[language].title }}</h3>
      <p class="content-card-summary">{{ entry.copy[language].description }}</p>
      <RouterLink :to="buildLocalizedRoute(entry.path, language)" class="content-card-action mt-2"
        :aria-label="action + ' · ' + entry.copy[language].title">
        {{ action }} <span aria-hidden="true">→</span>
      </RouterLink>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import GuideCoverImage from '@/components/GuideCoverImage.vue'
import ImageCredit from '@/components/ImageCredit.vue'
import { getCulturePhoto, getCulturePhotoChanges } from '@/data/culturePhotos'
import type { CultureRoute } from '@/data/cultureRoutes.mjs'
import { buildLocalizedRoute, type SupportedLocale } from '@/utils/localeRouting'

const props = defineProps<{ entry: CultureRoute; language: SupportedLocale; action: string; horizontal: boolean }>()
const photo = computed(() => getCulturePhoto(props.entry.path, props.language, 'card'))
</script>