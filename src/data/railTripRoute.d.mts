import type { SupportedLocale } from '../utils/localeRouting'

export type RailTripRoute = {
  path: string
  railId: string
  insightsLabel: Record<SupportedLocale, string>
  copy: Record<SupportedLocale, { title: string; excerpt: string; cta: string }>
}

export const railTripRoutes: RailTripRoute[]
export const getRailTripRoute: (path: string) => RailTripRoute | undefined

export const hakoneTripRoute: RailTripRoute
export const enodenTripRoute: RailTripRoute
export const saganoTripRoute: RailTripRoute
export default hakoneTripRoute
