import type { SupportedLocale } from '../utils/localeRouting'

declare const route: {
  path: string
  railId: string
  insightsLabel: Record<SupportedLocale, string>
  copy: Record<SupportedLocale, { title: string; excerpt: string; cta: string }>
}

export default route
