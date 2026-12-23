<template>
  <template v-if="photo || imageNotice">
    <section class="bg-primary-dark text-white">
      <div class="mx-auto max-w-5xl px-4 py-5 text-center sm:py-7">
        <h1 class="font-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">{{ title }}</h1>
        <p v-if="subtitle" class="mt-2 font-body text-lg text-gray-200 sm:text-xl">{{ subtitle }}</p>
      </div>
      <div class="mx-auto aspect-video max-w-[1067px] bg-[#203545]">
        <img
          v-if="photo"
          :src="photo.variants.detail.src"
          :srcset="photoSrcset"
          sizes="(min-width: 1067px) 1067px, 100vw"
          :alt="photo.alt"
          :width="photo.variants.detail.width"
          :height="photo.variants.detail.height"
          loading="eager"
          fetchpriority="high"
          class="h-full w-full object-contain"
        />
        <img v-else :src="imageUrl" :alt="imageNotice" class="h-full w-full object-contain" @error="handleIllustrationError" />
      </div>
    </section>
    <div class="mx-auto max-w-[1067px] px-4 py-3 text-center text-gray-700">
      <template v-if="photo">
        <p class="mb-1 text-sm font-semibold">{{ photo.caption }}</p>
        <ImageCredit :photo="photo" />
      </template>
      <p v-else class="mx-auto w-fit rounded bg-slate-100 px-2 py-1 text-sm leading-snug text-slate-700">{{ imageNotice }}</p>
    </div>
  </template>
  <section v-else-if="!imageUrl" class="bg-primary-dark px-4 py-10 text-white sm:px-6 sm:py-16">
    <div class="mx-auto max-w-4xl">
      <h1 class="font-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl"
        :class="balanceTitle && '[text-wrap:balance]'">{{ title }}</h1>
      <p v-if="subtitle" class="mt-4 max-w-2xl text-lg leading-relaxed text-gray-200" data-text-hero-subtitle>
        <slot name="subtitle">{{ subtitle }}</slot>
      </p>
    </div>
  </section>
  <section
    v-else
    class="relative w-full overflow-hidden bg-cover bg-center"
    :class="$slots.actions ? 'flex min-h-96 sm:min-h-[500px] lg:min-h-[600px]' : 'h-96 sm:h-500 lg:h-600'"
    :style="mobileBackground ? undefined : heroBackgroundStyle"
  >
    <template v-if="mobileBackground">
      <picture class="absolute inset-0 bg-primary-dark">
        <source :media="mobileBackground.media" :srcset="mobileBackground.src" />
        <img
          :src="imageUrl"
          alt=""
          :width="backgroundSize?.width ?? 1600"
          :height="backgroundSize?.height ?? 900"
          fetchpriority="high"
          class="absolute inset-0 h-full w-full object-cover object-center"
        />
      </picture>
      <div
        v-if="backgroundOverlay"
        aria-hidden="true"
        class="absolute inset-0 [background-image:var(--hero-mobile-overlay)] max-[339px]:[background-image:var(--hero-narrow-overlay)] sm:[background-image:var(--hero-tablet-overlay)] xl:[background-image:var(--hero-desktop-overlay)]"
        :style="{
          '--hero-desktop-overlay': backgroundOverlay.desktop,
          '--hero-tablet-overlay': backgroundOverlay.tablet,
          '--hero-mobile-overlay': backgroundOverlay.mobile,
          '--hero-narrow-overlay': backgroundOverlay.narrow,
        }"
      ></div>
      <div v-else aria-hidden="true" class="absolute inset-0" :style="{ backgroundImage: heroOverlay }"></div>
    </template>
    <div
      class="flex w-full flex-col items-center justify-center px-4 text-center"
      :class="$slots.actions ? ['relative py-5', $slots.location && 'max-[339px]:pb-11'] : 'absolute inset-0'"
    >
      <h1 class="mb-4 font-heading text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl" :class="$slots.title && 'max-sm:[text-wrap:balance]'">
        <slot name="title">{{ title }}</slot>
      </h1>
      <p
        v-if="subtitle"
        class="max-w-2xl font-body text-lg text-gray-200 sm:text-xl"
        :class="[$slots.actions ? 'mb-4' : 'mb-8', $slots.subtitle && 'max-lg:[text-wrap:balance]']"
      >
        <slot name="subtitle">{{ subtitle }}</slot>
      </p>
      <slot name="actions" />
      <button
        v-if="ctaText && ctaLink"
        @click="navigateTo"
        class="rounded-lg bg-accent px-6 py-3 font-heading text-sm font-bold text-primary-dark transition-colors duration-200 hover:bg-accent-light sm:px-8 sm:py-4 sm:text-base"
      >
        {{ ctaText }}
      </button>
    </div>
    <slot name="location" />
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import ImageCredit from '@/components/ImageCredit.vue'
import type { RailPhoto } from '@/data/railPhotos'

interface Props {
  title: string
  balanceTitle?: boolean
  subtitle?: string
  imageUrl?: string
  mobileBackground?: { src: string; media: string }
  backgroundOverlay?: { desktop: string; tablet: string; mobile: string; narrow: string }
  backgroundSize?: { width: number; height: number }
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

const handleIllustrationError = (event: Event) => {
  const image = event.target as HTMLImageElement
  if (image.getAttribute('src') !== fallbackHeroImage) image.src = fallbackHeroImage
}

const router = useRouter()

const navigateTo = () => {
  if (props.ctaLink) {
    router.push(props.ctaLink)
  }
}
</script>
