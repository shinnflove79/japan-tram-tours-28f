import './assets/main.css'

import { createApp, createSSRApp } from 'vue'
import App from './App.vue'
import router from './router'
import i18n from './i18n'
import { asSupportedLocale } from './utils/localeRouting'

const root = document.querySelector<HTMLElement>('#app')!
const { pathname, search } = window.location
const hasLanguageRedirect = asSupportedLocale(new URLSearchParams(search).get('lang'))
const hasMatchingHtml = root.dataset.prerenderedPath === pathname && !hasLanguageRedirect
const app = (hasMatchingHtml ? createSSRApp : createApp)(App)
app.use(i18n)
app.use(router)
void router.isReady().then(() => app.mount(root))
