import { createI18n } from 'vue-i18n'
import enMessages from '@/locales/en.json' with { type: 'json' }
import zhTWMessages from '@/locales/zh-TW.json' with { type: 'json' }
import jaMessages from '@/locales/ja.json' with { type: 'json' }
import { DEFAULT_LOCALE, asSupportedLocale, type SupportedLocale } from '@/utils/localeRouting'
import { readPreference } from '@/utils/browserStorage'

export type MessageSchema = typeof enMessages

// message records use language codes we support (not forced to en-US)
const messages: Record<SupportedLocale, MessageSchema> = {
  en: enMessages,
  'zh-TW': zhTWMessages,
  ja: jaMessages,
}

// Get saved language from localStorage or default to English
const getSavedLanguage = (): SupportedLocale => {
  if (typeof window === 'undefined') return DEFAULT_LOCALE
  const saved = readPreference('app-language')
  return asSupportedLocale(saved) || DEFAULT_LOCALE
}

export const createSiteI18n = (locale: SupportedLocale) => createI18n<[MessageSchema], SupportedLocale, false>({
  legacy: false,
  locale,
  fallbackLocale: DEFAULT_LOCALE,
  messages,
})

export default createSiteI18n(getSavedLanguage())
