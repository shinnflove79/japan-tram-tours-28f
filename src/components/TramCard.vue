<template>
  <router-link :to="buildLocalizedRoute(`/tram/${tram.id}`, locale)" class="group block h-full" @click="trackTramDetailClick">
    <div
      class="flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
    >
      <div class="relative h-64 overflow-hidden bg-gray-200">
        <img
          :src="photo?.variants.card.src ?? tram.illustration?.src ?? tram.imageUrl"
          :alt="photo?.alt ?? imageNotice ?? tram.name"
          :width="photo?.variants.card.width"
          :height="photo?.variants.card.height"
          :loading="lazyImage ? 'lazy' : undefined"
          @error="handleImageError"
          class="h-full w-full transition-transform duration-300"
          :class="photo ? 'object-contain' : 'object-cover group-hover:scale-110'"
        />
        <div
          class="absolute inset-0 flex items-end bg-gradient-to-t from-black/60 to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        >
          <p class="text-sm font-body text-white">{{ t('tramCard.learnMore') }}</p>
        </div>
        <p v-if="imageNotice && !photo" class="absolute left-2 top-2 rounded bg-black/75 px-2 py-1 text-xs text-white">
          {{ imageNotice }}
        </p>
      </div>

      <div class="flex flex-grow flex-col p-6">
        <h3 class="mb-1 font-heading text-xl font-bold text-primary transition-colors group-hover:text-accent">
          {{ tram.name }}
        </h3>
        <p class="mb-3 text-sm font-body font-semibold text-accent">{{ tram.nameJa }}</p>
        <p class="mb-2 text-xs font-body text-primary/80">{{ categoryLabel }}</p>
        <p v-if="photo" class="mb-2 text-xs text-gray-700">
          {{ photo.caption }} · {{ photo.author }} · {{ photo.licenseName }}
        </p>
        <p class="mb-4 text-sm font-body text-gray-600">Location: {{ tram.location }}</p>
        <p class="mb-4 flex-grow line-clamp-3 text-sm font-body text-gray-700">
          {{ tram.description }}
        </p>
        <div class="flex items-center justify-between border-t border-gray-200 pt-4">
          <span class="text-xs font-body text-gray-500">
            {{ t(dateLabel) }} {{ tram.currentNameSince ?? tram.yearEstablished }}
          </span>
          <span class="text-sm font-heading font-bold text-accent transition-colors group-hover:text-accent-light">
            {{ t('tramCard.learnMore') }}
          </span>
        </div>
      </div>
    </div>
  </router-link>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { getRailPhoto } from '@/data/railPhotos'
import type { Tram } from '@/types/tram'
import { buildLocalizedRoute } from '@/utils/localeRouting'
import { trackTramCard } from '@/utils/pageView'

interface Props {
  tram: Tram
  lazyImage?: boolean
}

const props = defineProps<Props>()
const { t, locale } = useI18n()
const photo = computed(() => getRailPhoto(props.tram.id, locale.value))
const isConan = computed(() => props.tram.id === 'detective-conan-train')
const imageNotice = computed(() =>
  props.tram.illustration?.notice ??
  (isConan.value ? t('trams.detectiveConanTrain.imageNotice') : props.tram.tripGuide?.imageNotice),
)
const dateLabel = computed(() => {
  if (props.tram.currentNameSince) return 'tramDetails.currentNameSince'
  return isConan.value ? 'trams.detectiveConanTrain.themeLaunchLabel' : 'tramDetails.established'
})

const fallbackCardImage = '/images/tram-placeholder.svg'

const handleImageError = (event: Event) => {
  const img = event.target as HTMLImageElement
  if (img.dataset.fallbackApplied === 'true') {
    return
  }

  img.dataset.fallbackApplied = 'true'
  img.src = fallbackCardImage
}

const categoryKeyMap: Record<Tram['category'], string> = {
  luxury_train: 'home.filters.categories.luxuryTrain',
  sightseeing_train: 'home.filters.categories.sightseeingTrain',
  local_railway: 'home.filters.categories.localRailway',
  streetcar: 'home.filters.categories.streetcar',
  themed_train: 'home.filters.categories.themedTrain',
  limited_express: 'home.filters.categories.limitedExpress',
}

const categoryLabel = computed(() => t(categoryKeyMap[props.tram.category]))

const trackTramDetailClick = () => {
  trackTramCard({
    tram_id: props.tram.id,
    tram_name: props.tram.name,
    tram_name_ja: props.tram.nameJa,
    tram_category: props.tram.category,
    locale: locale.value,
    target_path: `/tram/${props.tram.id}`,
  })
}
</script>
