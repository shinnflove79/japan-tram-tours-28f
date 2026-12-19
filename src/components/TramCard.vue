<template>
  <article class="group flex h-full min-w-0 flex-col overflow-hidden rounded-3xl bg-white shadow-md transition-shadow duration-300 hover:shadow-xl">
    <router-link
      :to="buildLocalizedRoute(`/tram/${tram.id}`, locale)"
      class="block flex-1 focus-visible:outline focus-visible:-outline-offset-2 focus-visible:outline-primary"
      @click="trackTramDetailClick"
    >
      <div class="aspect-video overflow-hidden bg-[#203545]">
        <img
          :src="photo?.variants.card.src ?? illustration?.src ?? tram.imageUrl"
          :alt="photo?.alt ?? imageNotice ?? tram.name"
          :width="photo?.variants.card.width"
          :height="photo?.variants.card.height"
          :loading="lazyImage ? 'lazy' : undefined"
          class="h-full w-full object-contain"
          @error="handleImageError"
        />
      </div>

      <div class="space-y-2 px-4 pb-4 pt-4 sm:px-5">
        <component :is="railway ? 'h3' : 'h4'" class="break-words font-heading text-xl font-bold leading-snug text-primary group-hover:text-accent">
          {{ tram.name }}
        </component>
        <p v-if="itinerary" class="w-fit rounded-md bg-accent/15 px-2 py-1 text-sm font-semibold text-primary">{{ t('travelIA.badge') }}</p>
        <p v-if="railway" class="break-words font-body text-sm font-semibold text-accent">{{ railway.nameJa }}</p>
        <p v-if="categoryLabel" class="font-body text-sm text-primary/80">{{ categoryLabel }}</p>
        <p v-if="railway" class="break-words font-body text-sm text-gray-600">{{ t('tramDetails.location') }}: {{ tram.location }}</p>
        <p class="break-words font-body text-sm leading-relaxed text-gray-700">{{ tram.description }}</p>
        <p v-if="imageNotice && !photo" class="w-fit rounded bg-slate-100 px-2 py-1 text-sm leading-snug text-slate-700">
          {{ imageNotice }}
        </p>
        <div v-if="railway" class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t border-gray-200 pt-3">
          <span v-if="railway.currentNameSince || railway.yearEstablished" class="font-body text-sm text-gray-600">
            {{ t(dateLabel) }} {{ railway.currentNameSince ?? railway.yearEstablished }}
          </span>
          <span class="font-heading text-sm font-bold text-primary underline underline-offset-4 group-hover:text-[#825321]">
            {{ t('travelIA.railDetails') }} <span aria-hidden="true">→</span>
          </span>
        </div>
      </div>
    </router-link>
    <div v-if="itinerary" class="px-4 pb-3 sm:px-5">
      <router-link :to="buildLocalizedRoute(itinerary.path, locale)" :aria-label="t('travelIA.railItinerary') + ' · ' + tram.name"
        class="inline-flex rounded-md border border-[#9c703e] bg-accent/10 px-3 py-2 text-sm font-bold leading-snug text-primary hover:bg-accent/20 focus-visible:outline focus-visible:outline-2">
        {{ t('travelIA.railItinerary') }} <span aria-hidden="true" class="ml-1">→</span>
      </router-link>
    </div>
    <div v-if="photo" class="space-y-1 border-t border-gray-200 bg-slate-50 px-4 py-3 leading-snug text-slate-700 sm:px-5">
      <p class="break-words text-sm font-semibold">{{ photo.caption }}</p>
      <ImageCredit :photo="photo" compact />
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import ImageCredit from '@/components/ImageCredit.vue'
import { getRailTripForRail } from '@/data/railTripRoute.mjs'
import { getRailPhoto } from '@/data/railPhotos'
import type { Tram, TransportGuide } from '@/types/tram'
import { buildLocalizedRoute } from '@/utils/localeRouting'
import { trackTramCard } from '@/utils/pageView'

interface Props {
  tram: Tram | TransportGuide
  lazyImage?: boolean
}

const props = defineProps<Props>()
const { t, locale } = useI18n()
const photo = computed(() => getRailPhoto(props.tram.id, locale.value))
const itinerary = computed(() => getRailTripForRail(props.tram.id))
const railway = computed(() => 'category' in props.tram ? props.tram : undefined)
const illustration = computed(() => railway.value?.illustration)
const isConan = computed(() => props.tram.id === 'detective-conan-train')
const imageNotice = computed(() =>
  illustration.value?.notice ??
  (isConan.value ? t('trams.detectiveConanTrain.imageNotice') : railway.value?.tripGuide?.imageNotice) ??
  ('kind' in props.tram ? props.tram.imageNotice : undefined),
)
const dateLabel = computed(() => {
  if (railway.value?.currentNameSince) return 'tramDetails.currentNameSince'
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

const categoryLabel = computed(() => railway.value && t(categoryKeyMap[railway.value.category]))

const trackTramDetailClick = () => {
  if (!railway.value) return

  trackTramCard({
    tram_id: props.tram.id,
    tram_name: props.tram.name,
    tram_name_ja: railway.value.nameJa,
    tram_category: railway.value.category,
    locale: locale.value,
    target_path: `/tram/${props.tram.id}`,
  })
}
</script>
