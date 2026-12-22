export const reservationPolicies = ['required', 'recommended', 'optional', 'none', 'varies', 'unknown'] as const
export type ReservationPolicy = typeof reservationPolicies[number]

// Explorer policies describe ordinary individual travel, independent of ticket sales channels.
// Evidence and service exceptions are recorded in the Phase 8-C reservation inventory.
export const reservationByEntry: Readonly<Record<string, ReservationPolicy>> = {
  'hakone-tozan': 'none',
  'arashiyama-tram': 'none',
  'nagasaki-streetcar': 'none',
  'hiroshima-electric': 'none',
  'matsumoto-tram': 'none',
  'jr-east-holiday-express': 'none',
  'enoden': 'none',
  'eizan-rail': 'none',
  'izukyu-resort21': 'none',
  'kotoden': 'none',
  'toyama-chiho': 'unknown',
  'hakodate-tram': 'none',
  'sapporo-streetcar': 'none',
  'kagoshima-tram': 'none',
  'okayama-tram': 'none',
  'toden-arakawa': 'none',
  'kumamoto-tram': 'none',
  'toyohashi-tram': 'none',
  'izukyu-saphir-odoriko': 'required',
  'kurama-railway': 'none',
  'tateyama-kurobe': 'recommended',
  'aso-railway': 'varies',
  'sakurajima-railway': 'none',
  'kochi-tram': 'none',
  'tokushima-tram': 'varies',
  'jr-hitachi-tokiwa': 'recommended',
  'jr-azusa-kaiji-fuji': 'recommended',
  'jr-nikko-kinugawa': 'required',
  'jr-odoriko': 'recommended',
  'jr-sazanami-wakashio': 'recommended',
  'jr-kusatsu-shima': 'required',
  'jr-inaho-shirayuki': 'varies',
  'sagano-romantic-train': 'recommended',
  'panda-kuroshio': 'required',
  'sl-yamaguchi': 'required',
  'detective-conan-train': 'required',
  'kitaro-train': 'none',
  'west-express-ginga': 'required',
  'twilight-express-mizukaze': 'required',
  'hello-kitty-haruka': 'optional',
  'berumonta-train': 'required',
  'jr-hokkaido-akai-hoshi': 'required',
  'luna-azul': 'required',
  'jr-hokkaido-aoi-hoshi': 'required',
  'jr-east-satono': 'required',
}

export function matchesReservationPolicy(id: string, filter: ReservationPolicy | 'all') {
  return filter === 'all' || (reservationByEntry[id] ?? 'unknown') === filter
}
