<template>
  <nav :aria-label="t('travelIA.breadcrumb')" class="text-sm leading-relaxed">
    <ol class="flex flex-wrap gap-x-2">
      <li><router-link :to="buildLocalizedRoute('/', locale)" class="rounded-sm underline focus-visible:outline">{{ t('nav.home') }}</router-link></li>
      <li>
        <span aria-hidden="true" class="mr-2">/</span>
        <router-link v-if="title" :to="buildLocalizedRoute('/travel-guides', locale)" class="rounded-sm underline focus-visible:outline">{{ t('nav.itineraries') }}</router-link>
        <span v-else aria-current="page">{{ t('nav.itineraries') }}</span>
      </li>
      <li v-if="title"><span aria-hidden="true" class="mr-2">/</span><span aria-current="page">{{ title }}</span></li>
    </ol>
  </nav>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { buildLocalizedRoute } from '@/utils/localeRouting'

defineProps<{ title?: string }>()
const { locale, t } = useI18n()
</script>
