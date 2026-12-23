import type { SupportedLocale } from '../utils/localeRouting'

export type CultureRoute = {
  path: string
  name: string
  parent: CultureRoute | null
  kind: 'collection' | 'article'
  textOnlyShare?: boolean
  copy: Record<SupportedLocale, { title: string; description: string }>
}

export const cultureHome: CultureRoute
export const railwayCulture: CultureRoute
export const steamHeritage: CultureRoute
export const ekibenCulture: CultureRoute
export const buyingEkiben: CultureRoute
export const cultureRoutes: CultureRoute[]
export function getCultureRoute(path: string): CultureRoute | undefined
export function cultureTrail(route: CultureRoute, locale: SupportedLocale): { path: string; title: string }[]
