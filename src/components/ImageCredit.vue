<template>
  <p class="break-words text-sm">
    <span :class="compact ? 'block' : undefined">
      {{ copy.photoBy }} <ExternalLink class="underline" :href="photo.authorUrl">{{ photo.author }}</ExternalLink>
      · <ExternalLink class="underline" rel="license" :href="photo.licenseUrl">{{ photo.licenseName }}</ExternalLink>
      · <ExternalLink class="underline" :href="photo.source"><template v-if="shortSourceLabel">{{ shortSourceLabel }}<span class="sr-only"> · {{ photo.title }}</span></template><template v-else>{{ showSourceTitle || ('showTitleInCredit' in photo && photo.showTitleInCredit) ? photo.title : compact ? sourceLabel : copy.source }}<template v-if="'creditSourceName' in photo && photo.creditSourceName"> · {{ photo.creditSourceName }}</template></template></ExternalLink>.
    </span>
    {{ changes ?? ('uncropped' in photo && photo.uncropped ? copy.uncropped : copy.changes) }}
    <span v-if="'framed' in photo && photo.framed">{{ copy.frame }}</span>
    <span v-if="'faceAnonymized' in photo && photo.faceAnonymized">{{ copy.faceAnonymized }}</span>
  </p>
</template>

<script setup lang="ts">
import ExternalLink from '@/components/ExternalLink.vue'
import type { GuidePhoto } from '@/data/guideCovers'
import type homeHero from '@/data/homeHero.json'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { imageCreditsCopy, type RailPhoto } from '@/data/railPhotos'
import { asSupportedLocale } from '@/utils/localeRouting'

defineProps<{ photo: RailPhoto | GuidePhoto | typeof homeHero; compact?: boolean; showSourceTitle?: boolean; shortSourceLabel?: string; changes?: string }>()

const { locale } = useI18n()
const compactSource = { en: 'Original', ja: '原典', 'zh-TW': '原作' }
const sourceLabel = computed(() => compactSource[asSupportedLocale(locale.value) ?? 'en'])
const copy = computed(() => imageCreditsCopy[asSupportedLocale(locale.value) ?? 'en'])
</script>
