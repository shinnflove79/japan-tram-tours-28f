<template>
  <article class="content-card" :class="{ 'self-start': featured && !photo }" data-guide-card>
    <div v-if="photo" class="content-card-media">
      <img :src="photo.variants.card.src" :alt="photo.alt"
        :srcset="[`${photo.variants.card.src} ${photo.variants.card.width}w`, `${photo.variants.medium.src} ${photo.variants.medium.width}w`, `${photo.variants.detail.src} ${photo.variants.detail.width}w`].join(', ')"
        sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, calc(100vw - 2rem)"
        :width="photo.variants.card.width" :height="photo.variants.card.height"
        loading="lazy" decoding="async" fetchpriority="low" class="content-card-image" />
    </div>
    <div class="content-card-body flex-1 pb-4">
      <component :is="heading ?? 'h3'" class="content-card-title">{{ title }}</component>
      <p class="content-card-summary">{{ summary }}</p>
    </div>
    <div class="px-4 pb-4 sm:px-5">
      <router-link :to="buildLocalizedRoute('/insights/' + slug, locale)"
        :aria-label="t('travelIA.article') + ' · ' + title" class="content-card-action">
        {{ t('travelIA.article') }} <span aria-hidden="true">→</span>
      </router-link>
    </div>
    <div v-if="photo" class="content-card-credit">
      <p class="break-words text-sm font-semibold">{{ photo.caption }}</p>
      <ImageCredit :photo="photo" compact show-source-title />
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import ImageCredit from '@/components/ImageCredit.vue'
import { getGuideCover } from '@/data/guideCovers'
import { buildLocalizedRoute } from '@/utils/localeRouting'

const props = defineProps<{ slug: string; title: string; summary: string; heading?: 'h2' | 'h3'; featured?: boolean }>()
const { locale, t } = useI18n()
const photo = computed(() => getGuideCover(props.slug, locale.value, props.featured))
</script>
