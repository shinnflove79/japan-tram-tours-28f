<template>
  <footer class="border-t border-accent/20 bg-secondary text-gray-300">
    <div class="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div class="mb-8 grid grid-cols-1 gap-8 text-center md:grid-cols-3 md:text-left">
        <div>
          <div class="mb-2 inline-flex items-center gap-2">
            <img src="/images/jlt-logo-mark.svg" alt="Japan Lux Train logo" class="h-6 w-6 rounded-md" />
            <h3 class="font-heading text-lg font-bold text-white">{{ brandText }}</h3>
          </div>
          <p class="font-body text-sm text-gray-400">{{ brandDescText }}</p>
        </div>

        <div>
          <h4 class="mb-4 font-heading font-bold text-white">{{ quickLinksText }}</h4>
          <nav :aria-label="quickLinksText">
            <ul class="space-y-2 font-body text-sm md:flex md:items-center md:gap-4 md:space-y-0">
              <li>
                <router-link
                  :to="buildLocalizedRoute('/', locale)"
                  class="rounded-sm text-gray-400 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-secondary"
                >
                  {{ homeText }}
                </router-link>
              </li>
              <li>
                <router-link
                  :to="buildLocalizedRoute('/about', locale)"
                  class="rounded-sm text-gray-400 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-secondary"
                >
                  {{ aboutText }}
                </router-link>
              </li>
              <li>
                <router-link
                  :to="buildLocalizedRoute('/insights', locale)"
                  class="rounded-sm text-gray-400 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-secondary"
                >
                  {{ insightsText }}
                </router-link>
              </li>
              <li>
                <router-link
                  :to="buildLocalizedRoute('/disclaimer', locale)"
                  class="rounded-sm text-gray-400 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-secondary"
                >
                  {{ disclaimerText }}
                </router-link>
              </li>
            </ul>
          </nav>
        </div>

        <div>
          <h4 class="mb-4 font-heading font-bold text-white">{{ contactTitleText }}</h4>
          <p class="break-words font-body text-sm text-gray-400">
            <a
              :href="siteContactHref"
              class="rounded-sm transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-secondary"
            >
              {{ siteContactEmail }}
            </a>
          </p>
        </div>
      </div>

      <div class="border-t border-accent/20 pt-8">
        <div class="mb-2 flex flex-wrap items-center justify-center gap-x-4 font-body text-sm">
          <router-link :to="buildLocalizedRoute('/privacy', locale)" class="py-2 underline">{{ privacy.title }}</router-link>
          <router-link :to="buildLocalizedRoute('/image-credits', locale)" class="py-2 underline">{{ imageCreditsTitle }}</router-link>
          <button
            v-if="analyticsEnabled"
            type="button"
            data-analytics-settings
            aria-controls="analytics-settings"
            :aria-expanded="settingsOpen"
            class="py-2 underline"
            @click="$emit('openSettings', $event)"
          >{{ privacy.settings }}</button>
        </div>
        <p class="text-center font-body text-sm text-gray-500">{{ copyrightText }}</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { imageCreditsCopy } from '@/data/railPhotos'
import { privacyCopy } from '@/data/privacy'
import { siteContactEmail, siteContactHref } from '@/data/siteContact'
import { asSupportedLocale, buildLocalizedRoute } from '@/utils/localeRouting'

defineOptions({
  name: 'AppFooter',
})
defineProps<{ analyticsEnabled?: boolean; settingsOpen?: boolean }>()
defineEmits<{ openSettings: [event: MouseEvent] }>()

const { t, locale } = useI18n()
const language = computed(() => asSupportedLocale(locale.value) ?? 'en')
const privacy = computed(() => privacyCopy[language.value])
const imageCreditsTitle = computed(() => imageCreditsCopy[language.value].title)
const currentYear = new Date().getFullYear()

const asText = (value: unknown, fallback = ''): string => {
  if (typeof value === 'string') return value
  if (value == null) return fallback
  return String(value)
}

const brandText = computed(() => asText(t('footer.brand'), 'Japan Lux Train'))
const brandDescText = computed(() => asText(t('footer.brandDesc')))
const quickLinksText = computed(() => asText(t('footer.quickLinks'), 'Quick Links'))
const contactTitleText = computed(() => asText(t('footer.followUs'), 'Contact Us'))
const homeText = computed(() => asText(t('nav.home'), 'Home'))
const aboutText = computed(() => asText(t('nav.about'), 'About'))
const insightsText = computed(() => {
  if (locale.value === 'ja') return '知識'
  if (locale.value === 'zh-TW') return '知識'
  return 'Insights'
})
const disclaimerText = computed(() => {
  if (locale.value === 'ja') return '著作権・免責事項'
  if (locale.value === 'zh-TW') return '版權與免責聲明'
  return 'Copyright & Disclaimer'
})


const copyrightText = computed(() => {
  const raw = asText(t('footer.copyright'), `© ${currentYear} Japan Lux Train. All rights reserved.`)

  if (raw.includes('{year}')) {
    return raw.replace('{year}', String(currentYear))
  }

  const replaced = raw.replace(/\b20\d{2}\b/, String(currentYear))
  return replaced || `© ${currentYear} Japan Lux Train. All rights reserved.`
})
</script>

