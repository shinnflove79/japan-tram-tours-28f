<template>
  <article class="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
    <h1 class="mb-3 font-heading text-4xl font-bold text-primary">{{ copy.title }}</h1>
    <p class="mb-8 font-body text-gray-700">{{ copy.description }}</p>
    <section v-for="photo in photos" :id="photo.id" :key="photo.id" class="mb-8 scroll-mt-24 border-b border-gray-200 pb-6">
      <h2 class="mb-2 font-heading text-2xl font-semibold text-primary">{{ photo.caption }}</h2>
      <p class="mb-2 text-sm text-gray-700">{{ photo.title }}</p>
      <ImageCredit :photo="photo" />
      <ul class="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
        <li><a class="text-primary underline" :href="photo.variants.card.src">{{ copy.card }}</a></li>
        <li><a class="text-primary underline" :href="photo.variants.medium.src">{{ copy.medium }}</a></li>
        <li><a class="text-primary underline" :href="photo.variants.detail.src">{{ copy.detail }}</a></li>
      </ul>
    </section>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import ImageCredit from '@/components/ImageCredit.vue'
import { imageCreditsCopy, railPhotos } from '@/data/railPhotos'
import { asSupportedLocale } from '@/utils/localeRouting'

const { locale } = useI18n()
const language = computed(() => asSupportedLocale(locale.value) ?? 'en')
const copy = computed(() => imageCreditsCopy[language.value])
const photos = computed(() => railPhotos.map((photo) => ({ ...photo, ...photo.copy[language.value] })))
</script>
