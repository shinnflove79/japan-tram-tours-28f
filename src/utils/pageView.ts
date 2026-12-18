import { readonly, ref } from 'vue'
import { getInsightBySlug } from '@/data/insights'
import { tramIds } from '@/data/trams'
import { getRailTripRoute } from '@/data/railTripRoute.mjs'
import { SITE_URL, STATIC_PAGE_PATHS, buildLocalizedPath } from '@/seo/pageMetadata.mjs'
import { readPreference, writePreference } from './browserStorage'
import { stripLocalePrefix } from './localeRouting'

const measurementId = 'G-GVZ3TLJP5R'
const disableKey = `ga-disable-${measurementId}` as const
const preferenceKey = 'japanluxtrain.analytics.v1'
const denied = {
  analytics_storage: 'denied', ad_storage: 'denied',
  ad_user_data: 'denied', ad_personalization: 'denied',
}

type Choice = 'granted' | 'denied'
type Page = { title: string; path: string }
type AnalyticsWindow = Window & { dataLayer?: IArguments[]; [disableKey]?: boolean }

const choice = ref<Choice | null>(null)
export const analyticsChoice = readonly(choice)
export const analyticsAvailable = () =>
  import.meta.env.PROD && typeof window !== 'undefined' && window.location.origin === SITE_URL

let currentPage: (Page & { sent: boolean }) | null = null
let lastPageLocation = ''
let tag: 'idle' | 'loading' | 'ready' | 'failed' = 'idle'
let configured = false
let active = false

function command(..._args: unknown[]) {
  ((window as AnalyticsWindow).dataLayer ??= []).push(arguments)
}

function initialReferrer() {
  if (!document.referrer) return ''
  const url = new URL(document.referrer)
  if (url.protocol !== 'https:' || url.search || url.hash || url.username || url.password) return null
  if (url.origin !== SITE_URL) return url.pathname === '/' ? url.href : null

  const { basePath, locale } = stripLocalePrefix(url.pathname)
  const [section, slug, extra] = basePath.slice(1).split('/')
  const isKnown = STATIC_PAGE_PATHS.includes(basePath) || getRailTripRoute(basePath) !== undefined || (!extra && slug && (
    (section === 'tram' && (tramIds as readonly string[]).includes(slug)) ||
    (section === 'insights' && getInsightBySlug(slug, locale))
  ))
  return isKnown && buildLocalizedPath(basePath, locale) === url.pathname ? url.href : null
}

function sendCurrentPage(page: Page & { sent: boolean }, referrer: string) {
  const location = SITE_URL + page.path
  const context = { page_title: page.title, page_location: location, page_referrer: referrer }
  if (page.sent) return
  command('set', context)
  command('event', 'page_view', { ...context, page_path: page.path })
  page.sent = true
  lastPageLocation = location
}

function syncAnalytics() {
  if (!analyticsAvailable()) return
  const browser = window as AnalyticsWindow
  const page = currentPage
  const referrer = initialReferrer()
  const eligible = choice.value === 'granted' && page && page.path === window.location.pathname &&
    !window.location.search && !window.location.hash && referrer !== null

  if (!eligible) {
    browser[disableKey] = true
    active = false
    return
  }

  if (tag === 'idle') {
    tag = 'loading'
    browser[disableKey] = true
    command('consent', 'default', denied)
    command('set', { allow_google_signals: false, allow_ad_personalization_signals: false })
    const script = document.createElement('script')
    script.async = true
    script.referrerPolicy = 'no-referrer'
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
    script.addEventListener('load', () => {
      tag = 'ready'
      syncAnalytics()
    }, { once: true })
    script.addEventListener('error', () => { tag = 'failed' }, { once: true })
    document.head.append(script)
    return
  }
  if (tag !== 'ready') return

  browser[disableKey] = false
  if (!active) command('consent', 'update', { ...denied, analytics_storage: 'granted' })
  active = true
  if (!configured) {
    configured = true
    command('js', new Date())
    command('config', measurementId, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: SITE_URL + page.path,
      page_referrer: referrer,
    })
  }
  sendCurrentPage(page, lastPageLocation || referrer)
}

function applyChoice(value: string | null) {
  choice.value = value === 'granted' || value === 'denied' ? value : null
  syncAnalytics()
  if (choice.value === 'granted') return

  lastPageLocation = ''
  for (const name of ['_ga', '_ga_GVZ3TLJP5R']) {
    const cookie = `${name}=; Max-Age=0; Path=/; Secure; SameSite=Lax`
    try {
      document.cookie = cookie
      document.cookie = `${cookie}; Domain=${window.location.hostname}`
    } catch {
      // The tag remains disabled even if cookie access is restricted.
    }
  }
}

export function initializeAnalytics() {
  if (!analyticsAvailable()) return
  const restore = () => applyChoice(readPreference(preferenceKey))
  const onStorage = (event: StorageEvent) => {
    if (event.key === preferenceKey || event.key === null) restore()
  }
  const onPageShow = (event: PageTransitionEvent) => {
    if (event.persisted) restore()
  }
  restore()
  window.addEventListener('storage', onStorage)
  window.addEventListener('pageshow', onPageShow)
  window.addEventListener('hashchange', syncAnalytics)
  return () => {
    window.removeEventListener('storage', onStorage)
    window.removeEventListener('pageshow', onPageShow)
    window.removeEventListener('hashchange', syncAnalytics)
  }
}

export function setAnalyticsChoice(value: Choice) {
  if (!analyticsAvailable()) return
  writePreference(preferenceKey, value)
  applyChoice(value)
}

export function updateAnalyticsPage(page: Page | null) {
  if (!analyticsAvailable()) return
  if (page?.path !== currentPage?.path) currentPage = page && { ...page, sent: false }
  syncAnalytics()
}

export function trackTramCard(params: Record<string, string>) {
  syncAnalytics()
  if (active) command('event', 'view_tram_detail', params)
}
