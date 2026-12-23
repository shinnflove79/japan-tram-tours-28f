import type { SupportedLocale } from '../utils/localeRouting'

export const SITE_NAME: string
export const SITE_URL: string
export const HOME_HERO_IMAGE: string
export const HOME_HERO_MOBILE_IMAGE: string
export const HOME_HERO_MOBILE_MEDIA: string
export const STATIC_PAGE_PATHS: readonly string[]
export const SUPPORTED_LOCALES: readonly SupportedLocale[]
export function buildLocalizedPath(path: string, locale: SupportedLocale): string
export function isIndexablePath(path: string): boolean

export interface PageMetadata {
  twitterTitle?: string
  twitterDescription?: string
  title: string
  description: string
  image?: string
  shareImage?: { path: string; alt: string }
  language: string
  structuredData?: string
  indexable: boolean
  canonical: string
  alternates: { language: string; href: string }[]
}

export function getRailShareImage(path: string, locale: SupportedLocale): { path: string; alt: string } | undefined
export function shareImageAttributes(page: PageMetadata): ['name' | 'property', string, string | undefined][]

export function getPageMetadata(
  path: string,
  locale: SupportedLocale,
  content?: { title: string; description: string; image?: string },
): PageMetadata | null

export function getNotFoundMetadata(locale: SupportedLocale): {
  heading: string
  title: string
  description: string
  language: string
}
