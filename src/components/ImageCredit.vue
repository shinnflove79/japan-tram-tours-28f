<template>
  <p class="break-words text-sm">
    {{ copy.photoBy }} <a class="underline" :href="photo.authorUrl">{{ photo.author }}</a>
    · <a class="underline" rel="license" :href="photo.licenseUrl">{{ photo.licenseName }}</a>
    · <a class="underline" :href="photo.source">{{ copy.source }}</a>.
    {{ copy.changes }}
    <span v-if="'framed' in photo && photo.framed">{{ copy.frame }}</span>
  </p>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { imageCreditsCopy, type RailPhoto } from '@/data/railPhotos'
import { asSupportedLocale } from '@/utils/localeRouting'

defineProps<{ photo: RailPhoto }>()

const { locale } = useI18n()
const copy = computed(() => imageCreditsCopy[asSupportedLocale(locale.value) ?? 'en'])
</script>
