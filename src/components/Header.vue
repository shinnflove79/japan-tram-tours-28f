<template>
  <header class="bg-primary-dark text-white shadow-lg">
    <nav class="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-3 gap-y-2 px-4 py-3 sm:px-6 lg:px-8">
      <router-link :to="buildLocalizedRoute('/', locale)" class="group flex w-fit items-center gap-3 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-light">
        <img src="/images/jlt-logo-mark.svg" alt="Japan Lux Train" class="h-8 w-8 shrink-0 rounded-lg" />
        <span aria-hidden="true" class="hidden font-heading text-xl font-semibold group-hover:text-accent-light sm:block sm:whitespace-nowrap">{{ t('footer.brand') }}</span>
      </router-link>
      <button ref="menuButton" type="button" aria-controls="site-navigation" :aria-expanded="menuOpen"
        :aria-label="t(menuOpen ? 'nav.closeMenu' : 'nav.menu')"
        class="inline-flex h-11 w-11 items-center justify-center rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-light xl:hidden"
        @click="menuOpen = !menuOpen"
        @keydown.esc="closeMenu(true)">
        <svg aria-hidden="true" viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path v-if="menuOpen" d="m6 6 12 12M18 6 6 18" />
          <path v-else d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      <ul id="site-navigation" :class="menuOpen ? 'grid' : 'hidden'"
        class="col-span-3 row-start-2 grid-cols-2 gap-2 border-t border-white/20 pt-2 xl:col-span-1 xl:col-start-2 xl:row-start-1 xl:flex xl:items-center xl:gap-6 xl:border-0 xl:pt-0"
        @keydown.esc="closeMenu(true)">
        <li v-for="item in siteNavigation" :key="item.path">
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
import { getCultureRoute } from '@/data/cultureRoutes.mjs'
import { getRailTripRoute } from '@/data/railTripRoute.mjs'
import { buildLocalizedRoute, stripLocalePrefix } from '@/utils/localeRouting'
import { siteNavigation } from '@/data/coreNavigation'
import LanguageSwitcher from './LanguageSwitcher.vue'

defineOptions({ name: 'AppHeader' })
const { t, locale } = useI18n()
const route = useRoute()
const menuOpen = ref(false)
const menuButton = ref<HTMLButtonElement>()
const basePath = computed(() => stripLocalePrefix(route.path).basePath)
const section = computed(() => {
  if (getCultureRoute(basePath.value)) return '/culture'
  if (getRailTripRoute(basePath.value)) return '/travel-guides'
  if (basePath.value.startsWith('/tram/')) return '/railways'
  return basePath.value.startsWith('/insights/') ? '/insights' : basePath.value
})
function closeMenu(restoreFocus = false) {
  if (menuOpen.value && restoreFocus) menuButton.value?.focus()
  menuOpen.value = false
}
watch(() => route.path, () => closeMenu())
</script>
