import { describe, expect, it } from 'vitest'
import { trams } from '@/data/trams'
import { matchesReservationPolicy, reservationByEntry, reservationPolicies } from '@/data/reservationPolicies'

describe('home reservation filters', () => {
  it('accounts for all 41 rail and guide entries', () => {
    expect(Object.keys(reservationByEntry).sort()).toEqual(trams.map(entry => entry.id).sort())
    expect(Object.values(reservationByEntry).every(policy => reservationPolicies.includes(policy))).toBe(true)
    expect(trams.every(entry => matchesReservationPolicy(entry.id, 'all'))).toBe(true)
  })

  it.each([
    ['sagano-romantic-train', 'recommended'],
    ['jr-hitachi-tokiwa', 'recommended'],
    ['jr-odoriko', 'recommended'],
    ['izukyu-saphir-odoriko', 'required'],
    ['jr-kusatsu-shima', 'required'],
    ['hakone-tozan', 'none'],
    ['enoden', 'none'],
    ['hello-kitty-haruka', 'optional'],
    ['detective-conan-train', 'required'],
    ['tokushima-tram', 'varies'],
    ['sakurajima-railway', 'none'],
    ['toyama-chiho', 'unknown'],
    ['unclassified-entry', 'unknown'],
  ] as const)('uses the supported rule for %s', (id, expected) => {
    expect(reservationPolicies.filter(policy => matchesReservationPolicy(id, policy))).toEqual([expected])
  })
})
