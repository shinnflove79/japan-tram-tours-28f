<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { getNotFoundMetadata } from '@/seo/pageMetadata.mjs'
import { asSupportedLocale, buildLocalizedRoute, DEFAULT_LOCALE } from '@/utils/localeRouting'

const { locale, t } = useI18n()
const language = computed(() => asSupportedLocale(locale.value) ?? DEFAULT_LOCALE)
const copy = computed(() => getNotFoundMetadata(language.value))
</script>

<template>
  <div class="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
    <h1 class="mb-4 font-heading text-4xl font-bold text-primary">{{ copy.heading }}</h1>
    <p class="mb-8 text-lg font-body text-gray-600">{{ copy.description }}</p>
    <router-link
      :to="buildLocalizedRoute('/', language)"
      class="rounded-lg bg-accent px-8 py-3 font-heading font-bold text-primary-dark hover:bg-accent-light"
    >
      {{ t('nav.home') }}
    </router-link>
  </div>
</template>
