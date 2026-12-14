<template>
  <section
    class="relative w-full overflow-hidden bg-cover bg-center"
    :class="photo ? 'aspect-video min-h-[320px] max-h-[600px]' : 'h-96 sm:h-500 lg:h-600'"
    :style="photo || mobileBackground ? undefined : heroBackgroundStyle"
  >
    <template v-if="photo">
      <img
        :src="photo.variants.detail.src"
        :srcset="photoSrcset"
        sizes="(min-width: 1067px) 1067px, 100vw"
        :alt="photo.alt"
        :width="photo.variants.detail.width"
        :height="photo.variants.detail.height"
        loading="eager"
        fetchpriority="high"
        class="absolute inset-0 h-full w-full bg-primary-dark object-contain"
      />
      <div aria-hidden="true" class="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/85 to-transparent"></div>
    </template>
    <template v-else-if="mobileBackground">
      <picture class="absolute inset-0 bg-primary-dark">
        <source :media="mobileBackground.media" :srcset="mobileBackground.src" />
        <img
          :src="imageUrl"
          alt=""
          width="1600"
          height="900"
          fetchpriority="high"
          class="absolute inset-0 h-full w-full object-cover"
        />
      </picture>
      <div aria-hidden="true" class="absolute inset-0" :style="{ backgroundImage: heroOverlay }"></div>
    </template>
    <div
      class="absolute inset-0 flex flex-col items-center px-4 text-center"
      :class="photo ? 'justify-start bg-black/10 pt-5 sm:pt-8' : 'justify-center'"
    >
      <h1 class="mb-4 font-heading text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
        {{ title }}
      </h1>
      <p v-if="subtitle" class="mb-8 max-w-2xl font-body text-lg text-gray-200 sm:text-xl">
        {{ subtitle }}
      </p>
      <button
        v-if="ctaText && ctaLink"
        @click="navigateTo"
        class="rounded-lg bg-accent px-6 py-3 font-heading text-sm font-bold text-primary-dark transition-colors duration-200 hover:bg-accent-light sm:px-8 sm:py-4 sm:text-base"
      >
        {{ ctaText }}
      </button>
    </div>
    <p v-if="imageNotice && !photo" class="absolute bottom-3 left-3 rounded bg-black/75 px-2 py-1 text-xs text-white">
      {{ imageNotice }}
    </p>
  </section>
  <div v-if="photo" class="px-4 py-3 text-center text-gray-700">
    <p class="mb-1 text-sm font-semibold">{{ photo.caption }}</p>
    <ImageCredit :photo="photo" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import ImageCredit from '@/components/ImageCredit.vue'
import type { RailPhoto } from '@/data/railPhotos'

interface Props {
  title: string
  subtitle?: string
  imageUrl: string
  mobileBackground?: { src: string; media: string }
  imageNotice?: string
  photo?: RailPhoto
  ctaText?: string
  ctaLink?: string
}

const props = withDefaults(defineProps<Props>(), {
  subtitle: undefined,
  ctaText: undefined,
  ctaLink: undefined,
})

const photoSrcset = computed(() => props.photo && Object.values(props.photo.variants)
  .map(({ src, width }) => src + ' ' + width + 'w').join(', '))

const fallbackHeroImage = '/images/hero-placeholder.svg'
const heroOverlay = 'linear-gradient(rgba(15, 15, 15, 0.5), rgba(15, 15, 15, 0.6))'

const heroBackgroundStyle = computed(() => ({
  backgroundImage:
    `${heroOverlay}, ` +
    `url('${props.imageUrl}'), ` +
    `url('${fallbackHeroImage}')`,
}))

const router = useRouter()

const navigateTo = () => {
  if (props.ctaLink) {
    router.push(props.ctaLink)
  }
}
</script>
