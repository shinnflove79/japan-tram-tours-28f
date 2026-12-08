import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMemoryHistory, createRouter } from 'vue-router'
import App from './App.vue'
import { createSiteI18n } from './i18n'
import { routes } from './router'
import { stripLocalePrefix } from './utils/localeRouting'

export async function renderStaticPage(path: string) {
  const { locale } = stripLocalePrefix(path)
  const app = createSSRApp(App)
  const router = createRouter({ history: createMemoryHistory(), routes })
  app.use(createSiteI18n(locale))
  app.use(router)
  await router.push(path)
  await router.isReady()
  return renderToString(app)
}
