import {
  createRouter,
  createMemoryHistory,
  createWebHistory,
  type RouteRecordRaw,
  type RouteRecordSingleView,
} from 'vue-router'
import HomePage from '@/pages/HomePage.vue'
import i18n from '@/i18n'
import { cultureRoutes } from '@/data/cultureRoutes.mjs'
import { getInsightBySlug } from '@/data/insights'
import { hakoneTripRoute, enodenTripRoute, saganoTripRoute } from '@/data/railTripRoute.mjs'
import { getPageMetadata } from '@/seo/pageMetadata.mjs'
import { updateDocumentHead } from '@/seo/documentHead'
import { updateAnalyticsPage } from '@/utils/pageView'
import { writePreference } from '@/utils/browserStorage'
import { getRailContentWithTranslations } from '@/utils/tramHelper'
import {
  DEFAULT_LOCALE,
  asSupportedLocale,
  buildCanonicalPath,
  buildLocalizedPath,
  stripLocalePrefix,
  type SupportedLocale,
} from '@/utils/localeRouting'

type RouteDefinition = {
  path: string
  name: string
  component: RouteRecordSingleView['component']
  props?: RouteRecordSingleView['props']
}

const routeDefinitions: RouteDefinition[] = [
  {
    path: '/',
    name: 'Home',
    component: HomePage,
  },
  {
    path: '/railways',
    name: 'RailwayDirectory',
    component: () => import('@/pages/RailwayDirectoryPage.vue'),
  },
  {
    path: '/tram/:id',
    name: 'TramDetails',
    component: () => import('@/pages/TramDetailsPage.vue'),
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('@/pages/AboutPage.vue'),
  },
  {
    path: '/gallery',
    name: 'Gallery',
    component: () => import('@/pages/PlaceholderPage.vue'),
    props: { title: 'Gallery', description: 'Explore our complete photo collection' },
  },
  {
    path: '/insights',
    name: 'Insights',
    component: () => import('@/pages/InsightsPage.vue'),
  },
  {
    path: '/travel-guides',
    name: 'TravelGuides',
    component: () => import('@/pages/TravelGuidesPage.vue'),
  },
  {
    path: hakoneTripRoute.path,
    name: 'RailTrip',
    component: () => import('@/pages/HakoneTripRoute.vue'),
  },
  {
    path: enodenTripRoute.path,
    name: 'EnodenTrip',
    component: () => import('@/pages/EnodenTripRoute.vue'),
  },
  {
    path: saganoTripRoute.path,
    name: 'SaganoTrip',
    component: () => import('@/pages/SaganoTripRoute.vue'),
  },
  {
    path: '/insights/:slug',
    name: 'InsightDetail',
    component: () => import('@/pages/InsightDetailPage.vue'),
  },
  ...cultureRoutes.map((routeEntry) => ({
    path: routeEntry.path,
    name: routeEntry.name,
    component: () => import('@/pages/CulturePage.vue'),
    props: { routeEntry },
  })),
  {
    path: '/disclaimer',
    name: 'Disclaimer',
    component: () => import('@/pages/DisclaimerPage.vue'),
  },
  {
    path: '/privacy',
    name: 'Privacy',
    component: () => import('@/pages/PrivacyPage.vue'),
  },
  {
    path: '/image-credits',
    name: 'ImageCredits',
    component: () => import('@/pages/ImageCreditsPage.vue'),
  },
]


const buildLocalizedRoutes = (locale: SupportedLocale) => {
  const pathPrefix = locale === DEFAULT_LOCALE ? '' : `/${locale === 'zh-TW' ? 'zh-tw' : locale}`

  return routeDefinitions.map<RouteRecordSingleView>((definition) => ({
    path: `${pathPrefix}${definition.path === '/' ? '' : definition.path}` || '/',
    name: locale === DEFAULT_LOCALE ? definition.name : `${definition.name}-${locale}`,
    component: definition.component,
    props: definition.props,
    meta: {
      pageName: definition.name,
      locale,
    },
  }))
}

export const routes: RouteRecordRaw[] = [
  ...buildLocalizedRoutes(DEFAULT_LOCALE),
  ...buildLocalizedRoutes('ja'),
  ...buildLocalizedRoutes('zh-TW'),
  {
    path: '/en/:pathMatch(.*)*',
    redirect: (to) => {
      const suffix = Array.isArray(to.params.pathMatch) ? to.params.pathMatch.join('/') : to.params.pathMatch || ''
      const basePath = suffix ? `/${suffix}` : '/'
      return {
        path: basePath,
        query: to.query,
        hash: to.hash,
        replace: true,
      }
    },
  },
  { path: '/:pathMatch(.*)*', component: () => import('@/pages/NotFoundPage.vue') },
]

const router = createRouter({
  history: import.meta.env.SSR ? createMemoryHistory() : createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }

    if (stripLocalePrefix(to.path).basePath === '/' &&
        ['#route-explorer', '#rail-directory', '#featured-routes', '#featured-itineraries', '#featured-guides', '#home-core-links', '#faq'].includes(to.hash)) {
      return { el: to.hash, top: 16, behavior: 'auto' }
    }

    return { top: 0, left: 0, behavior: 'auto' }
  },
})

router.beforeEach((to) => {
  const routeLocale = (to.meta.locale as SupportedLocale | undefined) || stripLocalePrefix(to.path).locale
  const canonicalPath = buildCanonicalPath(to.path, routeLocale)

  if (to.path !== canonicalPath) {
    return {
      path: canonicalPath,
      query: to.query,
      hash: to.hash,
      replace: true,
    }
  }

  const queryLocale = asSupportedLocale(to.query.lang)

  if (queryLocale) {
    const nextQuery = { ...to.query }
    delete nextQuery.lang

    return {
      path: buildLocalizedPath(stripLocalePrefix(canonicalPath).basePath, queryLocale),
      query: nextQuery,
      hash: to.hash,
      replace: true,
    }
  }

  return true
})

router.afterEach((to, _from, failure) => {
  if (failure) return

  const { locale, basePath } = stripLocalePrefix(to.path)
  i18n.global.locale.value = locale
  writePreference('app-language', locale)

  let content
  if (to.meta.pageName === 'TramDetails' && typeof to.params.id === 'string') {
    const entry = getRailContentWithTranslations(to.params.id, locale)
    if (entry) content = { title: entry.name, description: entry.description, image: entry.imageUrl }
  } else if (to.meta.pageName === 'InsightDetail' && typeof to.params.slug === 'string') {
    const insight = getInsightBySlug(to.params.slug, locale)
    if (insight) content = { title: insight.content.title, description: insight.content.excerpt }
  }

  const page = getPageMetadata(basePath, locale, content)
  updateDocumentHead(page, locale)
  updateAnalyticsPage(page ? { title: page.title, path: to.path } : null)
})

export default router
