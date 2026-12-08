<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { privacyCopy } from '@/data/privacy'
import { analyticsChoice, setAnalyticsChoice } from '@/utils/pageView'
import { asSupportedLocale, buildLocalizedRoute } from '@/utils/localeRouting'

const { locale } = useI18n()
const copy = computed(() => privacyCopy[asSupportedLocale(locale.value) ?? 'en'])
const settingsOpen = ref(false)
const panel = ref<HTMLElement>()
const heading = ref<HTMLElement>()
const visible = computed(() => settingsOpen.value || analyticsChoice.value === null)
let returnFocus: HTMLElement | null = null

watch(panel, (element, _previous, onCleanup) => {
  if (!element) return
  const update = () => document.body.style.setProperty('--analytics-panel-height', `${element.offsetHeight}px`)
  const resize = new ResizeObserver(update)
  resize.observe(element)
  update()
  onCleanup(() => {
    resize.disconnect()
    document.body.style.removeProperty('--analytics-panel-height')
  })
})

async function openSettings(event: MouseEvent) {
  returnFocus = event.currentTarget as HTMLElement
  settingsOpen.value = true
  await nextTick()
  heading.value?.focus({ preventScroll: true })
}

function closeSettings() {
  settingsOpen.value = false
  returnFocus?.focus({ preventScroll: true })
  returnFocus = null
}

function choose(value: 'granted' | 'denied') {
  const focusMain = !returnFocus && panel.value?.contains(document.activeElement)
  setAnalyticsChoice(value)
  closeSettings()
  if (focusMain) document.getElementById('main-content')?.focus({ preventScroll: true })
}

defineExpose({ openSettings, visible })
</script>

<template>
  <section
    v-if="visible"
    id="analytics-settings"
    ref="panel"
    aria-labelledby="analytics-title"
    class="fixed inset-x-0 bottom-0 z-40 max-h-[50dvh] overflow-y-auto border-t border-gray-300 bg-white px-4 pt-3 shadow-lg"
    style="padding-bottom: calc(0.75rem + env(safe-area-inset-bottom, 0px))"
  >
    <div class="mx-auto flex max-w-7xl flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div class="text-sm text-primary">
        <h2 id="analytics-title" ref="heading" tabindex="-1" class="font-semibold">{{ copy.notice }}</h2>
        <p>{{ copy.summary }}</p>
        <router-link :to="buildLocalizedRoute('/privacy', locale)" class="underline">{{ copy.title }}</router-link>
        <p v-if="settingsOpen && analyticsChoice" aria-live="polite">{{ copy[analyticsChoice] }}</p>
      </div>
      <div class="grid grid-cols-2 gap-2 md:min-w-64">
        <button type="button" class="analytics-choice" data-analytics-deny @click="choose('denied')">
          {{ settingsOpen && analyticsChoice === 'granted' ? copy.revoke : copy.deny }}
        </button>
        <button type="button" class="analytics-choice" data-analytics-allow @click="choose('granted')">
          {{ copy.allow }}
        </button>
        <button v-if="settingsOpen && analyticsChoice" type="button" class="col-span-2 min-h-11 text-sm underline" @click="closeSettings">
          {{ copy.close }}
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
:global(body) { padding-bottom: var(--analytics-panel-height, 0px); }
.analytics-choice {
  @apply min-h-11 rounded border border-primary bg-white px-2 text-sm font-semibold text-primary hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2;
}
</style>
