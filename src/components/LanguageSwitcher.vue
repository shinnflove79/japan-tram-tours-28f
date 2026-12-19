<template>
  <div class="relative">
    <button
      type="button"
      :aria-expanded="showDropdown"
      :aria-label="t('nav.language')"
      ref="trigger"
      @keydown.esc="closeDropdown()"
      @click="showDropdown = !showDropdown"
      class="flex items-center gap-2 rounded-lg bg-secondary px-3 py-2 transition-colors hover:bg-primary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-light"
    >
      <span class="text-sm font-semibold" aria-hidden="true">🌐</span>
      <span class="hidden text-sm font-body sm:inline">{{ currentLanguageName }}</span>
    </button>

    <div
      v-if="showDropdown"
      role="group"
      :aria-label="t('nav.language')"
      @keydown.esc="closeDropdown()"
      class="absolute right-0 z-50 mt-2 rounded-lg border border-gray-200 bg-white shadow-lg"
    >
      <button
        v-for="lang in languages"
        :key="lang.code"
        type="button"
        :aria-pressed="currentLocale === lang.code"
        @click="setLanguage(lang.code)"
        :class="[
          'block w-full px-4 py-2 text-left text-sm font-body transition-colors hover:bg-gray-100 focus-visible:outline focus-visible:-outline-offset-2 focus-visible:outline-primary',
          currentLocale === lang.code ? 'bg-accent/20 font-semibold text-accent' : 'text-gray-700',
        ]"
      >
        {{ lang.name }}
      </button>
    </div>

    <div v-if="showDropdown" class="fixed inset-0 z-40" @click="showDropdown = false" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { writePreference } from '@/utils/browserStorage'
import {
  buildLocalizedPath,
  stripLocalePrefix,
  type SupportedLocale,
} from '@/utils/localeRouting'

const { locale, t } = useI18n()
const route = useRoute()
const router = useRouter()
const showDropdown = ref(false)
const trigger = ref<HTMLButtonElement>()

function closeDropdown() {
  showDropdown.value = false
  trigger.value?.focus()
}

const languages: Array<{ code: SupportedLocale; name: string }> = [
  { code: 'en', name: 'English' },
  { code: 'zh-TW', name: '繁體中文' },
  { code: 'ja', name: '日本語' },
]

const currentLocale = computed(() => locale.value as SupportedLocale)

const currentLanguageName = computed(() => {
  const current = languages.find((entry) => entry.code === currentLocale.value)
  return current?.name ?? 'English'
})

const setLanguage = (code: SupportedLocale) => {
  const nextQuery = { ...route.query }
  delete nextQuery.lang

  writePreference('app-language', code)
  void router.push({
    path: buildLocalizedPath(stripLocalePrefix(route.path).basePath, code),
    query: nextQuery,
    hash: route.hash,
  })
  closeDropdown()
}
</script>
