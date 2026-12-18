import { describe, expect, it } from 'vitest'
import { getTramWithTranslations } from '@/utils/tramHelper'
import { getPageMetadata } from '@/seo/pageMetadata.mjs'
import { matchesReservationPolicy } from '@/data/reservationPolicies'

const locales = ['en', 'ja', 'zh-TW'] as const
const places = ['Kochi, Nankoku and Ino, Kochi Prefecture', '高知県・高知市、南国市、いの町', '高知縣高知市、南國市及伊野町（いの町）']
const chiba = [/Kimitsu.*Awa-Kamogawa.*Choshi/, /君津.*安房鴨川.*銚子/, /君津.*安房鴨川.*銚子/]
const names = ['Azusa, Kaiji & FUJI EXCURSION', 'あずさ・かいじ・富士回遊', '梓號、甲斐號、富士回遊號']
const variablePanda = [/change daily.*short notice/, /日によって異なり.*急きょ変更/, /每日可能不同.*臨時更改/]
const rail = (id: string, locale: typeof locales[number]) => getTramWithTranslations(id, locale)!

describe.each(locales)('Phase 8-E facts in %s', (locale) => {
  const i = locales.indexOf(locale)

  it('places Kochi correctly and indexes the operator and coverage', () => {
    const tram = rail('kochi-tram', locale)
    expect(tram.location).toBe(places[i])
    expect(tram.aliases).toContain('Tosaden Traffic')
    expect([tram.name, tram.location, tram.description].join(' ')).not.toMatch(/土佐市|Tosa City/)
    const seo = getPageMetadata('/tram/kochi-tram', locale, { title: tram.name, description: tram.description, image: tram.imageUrl })
    expect(seo?.description).toBe(tram.description)
    expect(seo?.indexable).toBe(true)
  })

  it('distinguishes the names, corridors and seat-unspecified tickets', () => {
    expect(rail('jr-azusa-kaiji-fuji', locale).name).toBe(names[i])
    const tram = rail('jr-sazanami-wakashio', locale)
    expect(tram.route).toMatch(chiba[i])
    expect(tram.category).toBe('limited_express')
    expect(tram.tripGuide?.bookingNote).toMatch(/seat-unspecified|座席未指定/)
    expect(matchesReservationPolicy(tram.id, 'recommended')).toBe(true)
  })

  it('pairs classifications, reserved seats and official links with the actual service', () => {
    expect(rail('kotoden', locale).category).toBe('local_railway')
    expect(rail('berumonta-train', locale).category).toBe('sightseeing_train')
    expect(rail('kitaro-train', locale)).toMatchObject({
      bookingType: 'not_required',
      bookingUrl: 'https://timetable.jr-odekake.net/line-timetable/2413',
    })
    expect(rail('west-express-ginga', locale).bookingUrl).toContain('/westexginga/reservation_sanyo/')
    expect(matchesReservationPolicy('detective-conan-train', 'required')).toBe(true)
    expect(rail('panda-kuroshio', locale).operatingHours).toMatch(variablePanda[i])
    expect(rail('panda-kuroshio', locale).tripGuide?.scheduleUrl).toContain('/kuroshio/pandakuroshio/')
  })
})
