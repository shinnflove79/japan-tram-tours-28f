<template>
  <article class="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
    <h1 class="mb-3 font-heading text-4xl font-bold text-primary">{{ copy.title }}</h1>
    <p class="mb-8 font-body text-gray-700">{{ copy.description }}</p>
    <section :id="homeHero.id" class="mb-8 scroll-mt-24 border-b border-gray-200 pb-6">
      <h2 class="mb-2 font-heading text-2xl font-semibold text-primary">{{ homeHero.copy[language] }}</h2>
      <ImageCredit :photo="homeHero" :changes="homeHero.changes[language]" />
      <p class="mt-2 text-sm"><ExternalLink class="text-primary underline" :href="homeHero.originalSource">{{ copy.publishedSource }}</ExternalLink></p>
      <ul class="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
        <li v-for="variant in heroVariants" :key="variant.src">
          <a class="text-primary underline" :href="variant.src">WebP · {{ variant.width }} × {{ variant.height }}</a>
        </li>
      </ul>
    </section>
    <section v-for="photo in photos" :id="photo.id" :key="photo.id" class="mb-8 scroll-mt-24 border-b border-gray-200 pb-6">
      <h2 class="mb-2 font-heading text-2xl font-semibold text-primary">{{ photo.caption }}</h2>
      <p class="mb-2 text-sm text-gray-700">{{ photo.title }}</p>
      <ImageCredit :photo="photo" />
      <p v-if="'originalSource' in photo && photo.originalSource" class="mt-2 text-sm">
        <ExternalLink class="text-primary underline" :href="photo.originalSource">{{ copy.publishedSource }}</ExternalLink>
      </p>
      <ul class="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
        <li><a class="text-primary underline" :href="photo.variants.card.src">{{ copy.card }}</a></li>
        <li><a class="text-primary underline" :href="photo.variants.medium.src">{{ copy.medium }}</a></li>
        <li><a class="text-primary underline" :href="photo.variants.detail.src">{{ copy.detail }}</a></li>
        <li v-if="photo.sharePath"><a class="text-primary underline" :href="photo.sharePath">{{ copy.share }}</a></li>
      </ul>
      <p v-if="photo.sharePath" class="mt-2 text-sm text-gray-700">{{ copy.shareChanges }}</p>
    </section>
  </article>
</template>

<script setup lang="ts">
import ExternalLink from '@/components/ExternalLink.vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import ImageCredit from '@/components/ImageCredit.vue'
import { guidePhotos } from '@/data/guideCovers'
import homeHero from '@/data/homeHero.json'
import { imageCreditsCopy, railPhotos } from '@/data/railPhotos'
import { asSupportedLocale } from '@/utils/localeRouting'
import shareImages from '@/data/shareImages.json' with { type: 'json' }
import { getRailShareImage } from '@/seo/pageMetadata.mjs'

const { locale } = useI18n()
const heroVariants = [homeHero.desktop, homeHero.mobile]
const language = computed(() => asSupportedLocale(locale.value) ?? 'en')
const copy = computed(() => imageCreditsCopy[language.value])
const sharedPhotoIds = new Set<string>(Object.values(shareImages.photoIds))
const photos = computed(() => [...railPhotos, ...guidePhotos].map((photo) => ({
  ...photo,
  ...photo.copy[language.value],
  sharePath: sharedPhotoIds.has(photo.id) ? getRailShareImage(`/tram/${photo.entryId}`, language.value)?.path : undefined,
})))
</script>
