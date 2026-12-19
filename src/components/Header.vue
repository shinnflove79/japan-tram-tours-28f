<template>
  <header class="bg-primary-dark text-white shadow-lg">
    <nav class="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-3 gap-y-2 px-4 py-3 sm:px-6 lg:px-8">
      <router-link :to="buildLocalizedRoute('/', locale)" class="group flex w-fit items-center gap-3 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-light">
        <img src="/images/jlt-logo-mark.svg" alt="Japan Lux Train" class="h-8 w-8 shrink-0 rounded-lg" />
        <span aria-hidden="true" class="hidden font-heading text-xl font-semibold group-hover:text-accent-light sm:block">{{ t('footer.brand') }}</span>
      </router-link>
      <button ref="menuButton" type="button" aria-controls="site-navigation" :aria-expanded="menuOpen"
        class="rounded px-2 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-light md:hidden"
        @click="menuOpen = !menuOpen">
        {{ t('nav.menu') }}
      </button>
      <ul id="site-navigation" :class="menuOpen ? 'grid' : 'hidden'"
        class="col-span-3 row-start-2 grid-cols-2 gap-2 border-t border-white/20 pt-2 md:col-span-1 md:col-start-2 md:row-start-1 md:flex md:items-center md:gap-3 md:border-0 md:pt-0 lg:gap-6"
        @keydown.esc="closeMenu(true)">
        <li v-for="item in navigation" :key="item.path">
          <router-link :to="buildLocalizedRoute(item.path, locale)" :aria-current="section === item.path ? (basePath === item.path ? 'page' : 'location') : undefined"
            class="block whitespace-nowrap rounded-sm px-2 py-2 text-sm hover:text-accent-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-light"
            :class="{ 'font-bold text-accent-light underline underline-offset-4': section === item.path }" @click="closeMenu()">
            {{ t(item.label) }}
          </router-link>
        </li>
      </ul>
      <div class="col-start-3 row-start-1"><LanguageSwitcher /></div>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { getRailTripRoute } from '@/data/railTripRoute.mjs'
import { buildLocalizedRoute, stripLocalePrefix } from '@/utils/localeRouting'
import LanguageSwitcher from './LanguageSwitcher.vue'

defineOptions({ name: 'AppHeader' })
const { t, locale } = useI18n()
const route = useRoute()
const menuOpen = ref(false)
const menuButton = ref<HTMLButtonElement>()
const navigation = [
  { path: '/', label: 'nav.home' },
  { path: '/insights', label: 'nav.guides' },
  { path: '/travel-guides', label: 'nav.itineraries' },
  { path: '/about', label: 'nav.about' },
]
const basePath = computed(() => stripLocalePrefix(route.path).basePath)
const section = computed(() => {
  if (getRailTripRoute(basePath.value)) return '/travel-guides'
  return basePath.value.startsWith('/insights/') ? '/insights' : basePath.value
})
function closeMenu(restoreFocus = false) {
  if (menuOpen.value && restoreFocus) menuButton.value?.focus()
  menuOpen.value = false
}
watch(() => route.path, () => closeMenu())
</script>
