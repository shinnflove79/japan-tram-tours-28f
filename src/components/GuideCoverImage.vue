<template>
  <div class="content-card-media">
    <img :src="photo.variants.card.src" :alt="photo.alt" :srcset="srcset" :sizes="sizes"
      :width="photo.variants.card.width" :height="photo.variants.card.height"
      loading="lazy" decoding="async" fetchpriority="low" class="content-card-image" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { RailPhoto } from '@/data/railPhotos'
import type { GuidePhoto } from '@/data/guideCovers'

const props = withDefaults(defineProps<{ photo: RailPhoto | GuidePhoto; sizes?: string }>(), {
  sizes: '(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, calc(100vw - 2rem)',
})

const srcset = computed(() => Object.values(props.photo.variants)
  .map(({ src, width }) => `${src} ${width}w`)
  .join(', '))
</script>
