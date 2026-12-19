import type { SupportedLocale } from '../utils/localeRouting'

export type RailTripRoute = {
  path: string
  railId: string
  featuredOrder?: number
  summary: Record<SupportedLocale, string>
  durationHours: number[]
  feeVariesByDate: boolean
  copy: Record<SupportedLocale, { title: string; excerpt: string; cta: string }>
}

export const railTripRoutes: RailTripRoute[]
export const featuredRailTrips: RailTripRoute[]
export const getRailTripForRail: (railId: string | undefined) => RailTripRoute | undefined
export const getRailTripRoute: (path: string) => RailTripRoute | undefined

export const hakoneTripRoute: RailTripRoute
export const enodenTripRoute: RailTripRoute
export const saganoTripRoute: RailTripRoute
export default hakoneTripRoute
