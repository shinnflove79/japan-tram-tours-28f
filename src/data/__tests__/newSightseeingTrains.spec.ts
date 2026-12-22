import { describe, expect, it } from 'vitest'
import { getRailPhoto } from '@/data/railPhotos'
import { matchesReservationPolicy } from '@/data/reservationPolicies'
import { tramIds } from '@/data/trams'
import { getPageMetadata } from '@/seo/pageMetadata.mjs'
import { getTramWithTranslations } from '@/utils/tramHelper'

const entries = [
  ['jr-hokkaido-akai-hoshi', 'luxury_train', 'jr-hokkaido-aoi-hoshi', '2008'],
  ['luna-azul', 'luxury_train', 'west-express-ginga', '2014'],
  ['jr-hokkaido-aoi-hoshi', 'sightseeing_train', 'jr-hokkaido-akai-hoshi', '2017'],
] as const

const locales = ['en', 'ja', 'zh-TW'] as const

describe('new sightseeing train entries', () => {
  it('registers all three routes once, in editorial order', () => {
    expect(new Set(tramIds).size).toBe(tramIds.length)
    const first = tramIds.indexOf(entries[0][0])
    expect(first).toBeGreaterThanOrEqual(0)
    expect(tramIds.slice(first, first + entries.length)).toEqual(entries.map(([id]) => id))
  })

  it.each(locales)('publishes localized content, related routes and distinct share assets in %s', (locale) => {
    for (const [id, category, relatedId, year] of entries) {
      const entry = getTramWithTranslations(id, locale)!
      expect(entry.category).toBe(category)
      expect(entry.tripGuide?.relatedTram?.id).toBe(relatedId)
      expect(entry.tripGuide?.sections?.map(section => section.paragraphs.length)).toHaveLength(3)
      expect(entry.tripGuide?.sections?.flatMap(section => section.paragraphs).join(' ')).toContain('2027')
      expect(matchesReservationPolicy(id, 'required')).toBe(true)
      expect(getRailPhoto(id, locale)?.caption).toContain(year)
      const metadata = getPageMetadata(`/tram/${id}`, locale, { title: entry.name, description: entry.description })!
      expect(metadata.title).not.toBe(`${entry.name} | Japan Lux Train`)
      expect(metadata.description).not.toBe(entry.description)
      expect(metadata.alternates).toHaveLength(4)
      expect(metadata.shareImage?.path).toContain('rail-illustration-')
    }
  })
})
