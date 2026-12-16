<template>
  <p class="break-words text-sm">
    <span :class="compact ? 'block' : undefined">
      {{ copy.photoBy }} <a class="underline" :href="photo.authorUrl">{{ photo.author }}</a>
      · <a class="underline" rel="license" :href="photo.licenseUrl">{{ photo.licenseName }}</a>
      · <a class="underline" :href="photo.source">{{ 'showTitleInCredit' in photo && photo.showTitleInCredit ? photo.title : compact ? sourceLabel : copy.source }}</a>.
    </span>
    {{ 'uncropped' in photo && photo.uncropped ? copy.uncropped : copy.changes }}
    <span v-if="'framed' in photo && photo.framed">{{ copy.frame }}</span>
    <span v-if="'faceAnonymized' in photo && photo.faceAnonymized">{{ copy.faceAnonymized }}</span>
  </p>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { imageCreditsCopy, type RailPhoto } from '@/data/railPhotos'
import { asSupportedLocale } from '@/utils/localeRouting'

defineProps<{ photo: RailPhoto; compact?: boolean }>()

const { locale } = useI18n()
const compactSource = { en: 'Original', ja: '原典', 'zh-TW': '原作' }
const sourceLabel = computed(() => compactSource[asSupportedLocale(locale.value) ?? 'en'])
const copy = computed(() => imageCreditsCopy[asSupportedLocale(locale.value) ?? 'en'])
</script>
