<template>
  <article class="content-card" :class="{ 'self-start': featured && !photo }" data-guide-card>
    <GuideCoverImage v-if="photo" :photo="photo" />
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
import GuideCoverImage from '@/components/GuideCoverImage.vue'
import ImageCredit from '@/components/ImageCredit.vue'
import { getGuideCover } from '@/data/guideCovers'
import { buildLocalizedRoute } from '@/utils/localeRouting'

const props = defineProps<{ slug: string; title: string; summary: string; heading?: 'h2' | 'h3'; featured?: boolean }>()
const { locale, t } = useI18n()
const photo = computed(() => getGuideCover(props.slug, locale.value))
</script>
