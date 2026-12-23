<template>
  <nav :aria-label="t('travelIA.breadcrumb')" class="text-sm leading-relaxed">
    <ol class="flex flex-wrap gap-x-2">
      <li><router-link :to="buildLocalizedRoute('/', locale)" class="rounded-sm underline focus-visible:outline">{{ t('nav.home') }}</router-link></li>
      <template v-if="items">
        <li v-for="(item, index) in items" :key="item.path">
          <span aria-hidden="true" class="mr-2">/</span>
          <router-link v-if="index < items.length - 1" :to="buildLocalizedRoute(item.path, locale)" class="rounded-sm underline focus-visible:outline">{{ item.title }}</router-link>
          <span v-else aria-current="page">{{ item.title }}</span>
        </li>
      </template>
      <li v-else>
        <span aria-hidden="true" class="mr-2">/</span>
        <router-link v-if="title" :to="buildLocalizedRoute('/travel-guides', locale)" class="rounded-sm underline focus-visible:outline">{{ t('nav.itineraries') }}</router-link>
        <span v-else aria-current="page">{{ t('nav.itineraries') }}</span>
      </li>
      <li v-if="!items && title"><span aria-hidden="true" class="mr-2">/</span><span aria-current="page">{{ title }}</span></li>
    </ol>
  </nav>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { buildLocalizedRoute } from '@/utils/localeRouting'

defineProps<{ title?: string; items?: { path: string; title: string }[] }>()
const { locale, t } = useI18n()
</script>
