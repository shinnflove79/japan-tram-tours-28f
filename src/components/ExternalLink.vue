<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { asSupportedLocale } from '@/utils/localeRouting'

const props = defineProps<{ href: string; rel?: string }>()

const { locale } = useI18n()
const newTabHints = {
  en: '(opens in a new tab)',
  ja: '（新しいタブで開きます）',
  'zh-TW': '（於新分頁開啟）',
}
const hint = computed(() => newTabHints[asSupportedLocale(locale.value) ?? 'en'])
const safeRel = computed(() => {
  const existing = (props.rel ?? '').toLowerCase().split(/\s+/).filter(token => token && token !== 'opener')
  return [...new Set([...existing, 'noopener', 'noreferrer'])].join(' ')
})
</script>

<template>
  <a
    :href="href"
    target="_blank"
    :rel="safeRel"
    class="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
  ><slot /><span aria-hidden="true" class="ml-0.5 text-[0.8em] no-underline">↗</span><span class="sr-only"> {{ hint }}</span></a>
</template>

