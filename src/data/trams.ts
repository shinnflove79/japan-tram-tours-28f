import type { BookingType, TramCategory } from '@/types/tram'

export const tramIds = [
  'hakone-tozan',
  'arashiyama-tram',
  'nagasaki-streetcar',
  'hiroshima-electric',
  'matsumoto-tram',
  'jr-east-holiday-express',
  'enoden',
  'eizan-rail',
  'izukyu-resort21',
  'kotoden',
  'toyama-chiho',
  'hakodate-tram',
  'sapporo-streetcar',
  'kagoshima-tram',
  'okayama-tram',
  'toden-arakawa',
  'kumamoto-tram',
  'toyohashi-tram',
  'izukyu-saphir-odoriko',
  'kurama-railway',
  'tateyama-kurobe',
  'aso-railway',
  'sakurajima-railway',
  'kochi-tram',
  'tokushima-tram',
  'jr-hitachi-tokiwa',
  'jr-azusa-kaiji-fuji',
  'jr-nikko-kinugawa',
  'jr-odoriko',
  'jr-sazanami-wakashio',
  'jr-kusatsu-shima',
  'jr-inaho-shirayuki',
  'sagano-romantic-train',
  'panda-kuroshio',
  'sl-yamaguchi',
  'detective-conan-train',
  'kitaro-train',
  'west-express-ginga',
  'twilight-express-mizukaze',
  'hello-kitty-haruka',
  'berumonta-train',
  'jr-hokkaido-akai-hoshi',
  'luna-azul',
  'jr-hokkaido-aoi-hoshi',
  'jr-east-satono',
]

export interface TramBasic {
  kind?: 'train'
  id: string
  yearEstablished?: number
  currentNameSince?: string
  imageUrl: string
  useIllustration?: true
  region: string
  category?: TramCategory
  bookingType?: BookingType
  bookingUrl?: string
  company?: string
  sourceUrl?: string
}

type RailContentBasic =
  | TramBasic
  | (Pick<TramBasic, 'id' | 'imageUrl' | 'region'> & { kind: 'transport_guide' })

const luxuryTrainIds = new Set([
  'izukyu-saphir-odoriko',
  'west-express-ginga',
  'twilight-express-mizukaze',
])

const themedTrainIds = new Set([
  'panda-kuroshio',
  'detective-conan-train',
  'kitaro-train',
  'hello-kitty-haruka',
  'sl-yamaguchi',
])

const streetcarIds = new Set([
  'nagasaki-streetcar',
  'hiroshima-electric',
  'enoden',
  'hakodate-tram',
  'sapporo-streetcar',
  'kagoshima-tram',
  'okayama-tram',
  'toden-arakawa',
  'kumamoto-tram',
  'toyohashi-tram',
  'kochi-tram',
  'arashiyama-tram',
])

const limitedExpressIds = new Set([
  'jr-hitachi-tokiwa',
  'jr-azusa-kaiji-fuji',
  'jr-nikko-kinugawa',
  'jr-odoriko',
  'jr-sazanami-wakashio',
  'jr-kusatsu-shima',
  'jr-inaho-shirayuki',
])

const agencyBookingIds = new Set(['twilight-express-mizukaze'])

const localOperatorBookingIds = new Set([
  'hakone-tozan',
  'nagasaki-streetcar',
  'hiroshima-electric',
  'enoden',
  'eizan-rail',
  'kotoden',
  'toyama-chiho',
  'hakodate-tram',
  'sapporo-streetcar',
  'kagoshima-tram',
  'okayama-tram',
  'toden-arakawa',
  'kumamoto-tram',
  'tateyama-kurobe',
  'kochi-tram',
  'sagano-romantic-train',
])

export const getTramCategory = (id: string): TramCategory => {
  if (luxuryTrainIds.has(id)) return 'luxury_train'
  if (id === 'kotoden') return 'local_railway'
  if (themedTrainIds.has(id)) return 'themed_train'
  if (streetcarIds.has(id)) return 'streetcar'
  if (limitedExpressIds.has(id)) return 'limited_express'
  return 'sightseeing_train'
}

export const getTramBookingType = (id: string): BookingType => {
  if (limitedExpressIds.has(id)) return 'jr_site'
  if (agencyBookingIds.has(id)) return 'travel_agency'
  if (localOperatorBookingIds.has(id)) return 'local_operator'
  return 'official_site'
}

const bookingUrlById: Partial<Record<string, string>> = {
  'jr-hitachi-tokiwa': 'https://www.eki-net.com/',
  'jr-azusa-kaiji-fuji': 'https://www.eki-net.com/',
  'jr-nikko-kinugawa': 'https://www.eki-net.com/',
  'jr-odoriko': 'https://www.eki-net.com/',
  'jr-sazanami-wakashio': 'https://www.eki-net.com/',
  'jr-inaho-shirayuki': 'https://www.eki-net.com/',
  'west-express-ginga': 'https://www.jr-odekake.net/railroad/westexginga/reservation_sanyo/',
  'twilight-express-mizukaze': 'https://www.twilightexpress-mizukaze.jp/application/',
}

export const getTramBookingUrl = (id: string, sourceUrl?: string): string | undefined => {
  return bookingUrlById[id] ?? sourceUrl
}

export const trams: RailContentBasic[] = [
  {
    id: 'hakone-tozan',
    yearEstablished: 1919,
    imageUrl: '/images/trams/hakone-tozan.jpg',
    region: 'Kanto',
    company: 'Odakyu Hakone',
    sourceUrl: 'https://www.hakonenavi.jp/hakone-tozan/',
  },
  {
    id: 'arashiyama-tram',
    yearEstablished: 1910,
    imageUrl: '/images/trams/rail-illustration.png',
    region: 'Kansai',
    company: 'Keifuku Electric Railroad',
    bookingType: 'not_required',
    sourceUrl: 'https://www.keifuku.co.jp/randen_timetable.php',
  },
  {
    id: 'nagasaki-streetcar',
    yearEstablished: 1915,
    imageUrl: '/images/trams/nagasaki-streetcar.jpg',
    region: 'Kyushu',
    company: 'Nagasaki Electric Tramway',
    sourceUrl: 'https://www.naga-den.com/',
    bookingType: 'not_required',
  },
  {
    id: 'hiroshima-electric',
    yearEstablished: 1912,
    imageUrl: '/images/trams/hiroshima-electric.jpg',
    useIllustration: true,
    region: 'Chugoku',
    company: 'Hiroshima Electric Railway',
    sourceUrl: 'https://www.hiroden.co.jp/train/route-guide/route-all.html',
    bookingType: 'not_required',
  },
  {
    id: 'matsumoto-tram',
    yearEstablished: 1921,
    imageUrl: '/images/trams/matsumoto-illustration.png',
    region: 'Chubu',
    category: 'local_railway',
    company: 'Alpico Kotsu',
    bookingType: 'not_required',
    sourceUrl: 'https://www.alpico.co.jp/traffic/rail/',
  },
  {
    id: 'jr-east-holiday-express',
    kind: 'transport_guide',
    imageUrl: '/images/trams/rail-illustration.png',
    region: 'Kanto',
  },
  {
    id: 'enoden',
    yearEstablished: 1902,
    imageUrl: '/images/trams/enoden.jpg',
    region: 'Kanto',
    company: 'Enoshima Electric Railway',
    sourceUrl: 'https://www.enoden.co.jp/',
    bookingType: 'not_required',
  },
  {
    id: 'eizan-rail',
    yearEstablished: 1925,
    imageUrl: '/images/trams/eizan-rail.jpg',
    useIllustration: true,
    region: 'Kansai',
    company: 'Eizan Electric Railway',
    sourceUrl: 'https://eizandensha.co.jp/',
  },
  {
    id: 'izukyu-resort21',
    yearEstablished: 1985,
    imageUrl: '/images/trams/resort21-illustration.png',
    region: 'Kanto',
    company: 'Izukyu Corporation',
    bookingType: 'not_required',
    sourceUrl: 'https://www.izukyu.co.jp/resort21/',
  },
  {
    id: 'kotoden',
    yearEstablished: 1948,
    imageUrl: '/images/trams/kotoden.jpg',
    useIllustration: true,
    region: 'Shikoku',
    company: 'Takamatsu-Kotohira Electric Railroad',
    sourceUrl: 'https://www.kotoden.co.jp/',
  },
  {
    id: 'toyama-chiho',
    yearEstablished: 1923,
    imageUrl: '/images/trams/toyama-chiho.jpg',
    useIllustration: true,
    region: 'Hokuriku',
    company: 'Toyama Chiho Railway',
    sourceUrl: 'https://www.chitetsu.co.jp/',
  },
  {
    id: 'hakodate-tram',
    yearEstablished: 1913,
    imageUrl: '/images/trams/hakodate-tram.jpg',
    useIllustration: true,
    region: 'Hokkaido',
    company: 'Hakodate City Transportation Bureau',
    sourceUrl: 'https://www.city.hakodate.hokkaido.jp/',
  },
  {
    id: 'sapporo-streetcar',
    yearEstablished: 1918,
    imageUrl: '/images/trams/sapporo-streetcar.jpg',
    useIllustration: true,
    region: 'Hokkaido',
    company: 'Sapporo City Transportation Bureau',
    sourceUrl: 'https://www.city.sapporo.jp/st/',
  },
  {
    id: 'kagoshima-tram',
    yearEstablished: 1912,
    imageUrl: '/images/trams/kagoshima-tram.jpg',
    useIllustration: true,
    region: 'Kyushu',
    company: 'Kagoshima City Transportation Bureau',
    sourceUrl: 'https://www.kotsu-city-kagoshima.jp/wp/timesearch/rosen_list.php?syubetuId=1',
    bookingType: 'not_required',
  },
  {
    id: 'okayama-tram',
    yearEstablished: 1912,
    imageUrl: '/images/trams/okayama-tram.jpg',
    useIllustration: true,
    region: 'Chugoku',
    company: 'Okayama Electric Tramway',
    sourceUrl: 'https://okayama-kido.co.jp/tram/route-map/',
    bookingType: 'not_required',
  },
  {
    id: 'toden-arakawa',
    yearEstablished: 1913,
    imageUrl: '/images/trams/toden-arakawa.jpg',
    useIllustration: true,
    region: 'Kanto',
    company: 'Tokyo Metropolitan Bureau of Transportation',
    sourceUrl: 'https://www.kotsu.metro.tokyo.jp/eng/services/rail/arakawa.html',
  },
  {
    id: 'kumamoto-tram',
    yearEstablished: 1924,
    imageUrl: '/images/trams/kumamoto-tram.jpg',
    useIllustration: true,
    region: 'Kyushu',
    company: 'Kumamoto City Transportation Bureau',
    sourceUrl: 'https://www.kotsu-kumamoto.jp/',
    bookingType: 'not_required',
  },
  {
    id: 'toyohashi-tram',
    yearEstablished: 1925,
    imageUrl: '/images/trams/rail-illustration.png',
    region: 'Chubu',
    company: 'Toyohashi Railroad',
    bookingType: 'not_required',
    sourceUrl: 'https://www.toyotetsu.com/shinaisen/timetable.html',
  },
  {
    id: 'izukyu-saphir-odoriko',
    yearEstablished: 2020,
    imageUrl: '/images/trams/saphir-odoriko-illustration.png',
    region: 'Kanto',
    company: 'JR East',
    bookingType: 'jr_site',
    sourceUrl: 'https://www.jreast.co.jp/saphir/',
  },
  {
    id: 'kurama-railway',
    yearEstablished: 1928,
    imageUrl: '/images/trams/rail-illustration.png',
    region: 'Kansai',
    category: 'local_railway',
    company: 'Eizan Electric Railway',
    bookingType: 'not_required',
    sourceUrl: 'https://eizandensha.co.jp/guide/station/',
  },
  {
    id: 'tateyama-kurobe',
    yearEstablished: 1971,
    imageUrl: '/images/trams/tateyama-kurobe.jpg',
    useIllustration: true,
    region: 'Hokuriku',
    company: 'Tateyama Kurobe Alpine Route',
    sourceUrl: 'https://www.alpen-route.com/en/',
    bookingType: 'local_operator',
  },
  {
    id: 'aso-railway',
    yearEstablished: 1986,
    imageUrl: '/images/trams/rail-illustration.png',
    region: 'Kyushu',
    category: 'local_railway',
    company: 'Minamiaso Railway',
    bookingType: 'not_required',
    sourceUrl: 'https://www.mt-torokko.com/information/timetable/',
  },
  {
    id: 'sakurajima-railway',
    kind: 'transport_guide',
    imageUrl: '/images/trams/sakurajima-transport-illustration.png',
    region: 'Kyushu',
  },
  {
    id: 'kochi-tram',
    yearEstablished: 1904,
    imageUrl: '/images/trams/kochi-tram.jpg',
    useIllustration: true,
    region: 'Shikoku',
    company: 'Tosaden Traffic',
    sourceUrl: 'https://www.tosaden.co.jp/train/rosen/',
    bookingType: 'not_required',
  },
  {
    id: 'tokushima-tram',
    kind: 'transport_guide',
    imageUrl: '/images/trams/tokushima-transport-illustration.png',
    region: 'Shikoku',
  },
  {
    id: 'jr-hitachi-tokiwa',
    yearEstablished: 1986,
    imageUrl: '/images/trams/jr-hitachi-tokiwa.jpg',
    useIllustration: true,
    region: 'Kanto',
    company: 'JR East',
    sourceUrl: 'https://www.jreast.co.jp/en/multi/traininformation/hitachi/',
    bookingType: 'jr_site',
  },
  {
    id: 'jr-azusa-kaiji-fuji',
    yearEstablished: 1988,
    imageUrl: '/images/trams/jr-azusa-kaiji-fuji.jpg',
    useIllustration: true,
    region: 'Chubu',
    company: 'JR East',
    sourceUrl: 'https://www.jreast.co.jp/en/multi/traininformation/azusa_kaiji/',
  },
  {
    id: 'jr-nikko-kinugawa',
    yearEstablished: 2006,
    imageUrl: '/images/trams/jr-nikko-kinugawa.jpg',
    useIllustration: true,
    region: 'Kanto',
    company: 'JR East',
    sourceUrl: 'https://www.jreast.co.jp/en/multi/traininformation/nikko_kinugawa/',
    bookingType: 'jr_site',
  },
  {
    id: 'jr-odoriko',
    yearEstablished: 1981,
    imageUrl: '/images/trams/jr-odoriko-illustration.png',
    region: 'Kanto',
    company: 'JR East',
    sourceUrl: 'https://www.jreast.co.jp/en/multi/traininformation/odoriko/',
  },
  {
    id: 'jr-sazanami-wakashio',
    yearEstablished: 2001,
    imageUrl: '/images/trams/jr-sazanami-wakashio.jpg',
    useIllustration: true,
    region: 'Kanto',
    company: 'JR East',
    sourceUrl: 'https://www.jreast.co.jp/en/multi/traininformation/sazanami_wakashio/',
  },
  {
    id: 'jr-kusatsu-shima',
    currentNameSince: '2023-03-18',
    imageUrl: '/images/trams/kusatsu-shima-illustration.png',
    region: 'Kanto',
    company: 'JR East',
    sourceUrl: 'https://www.jreast.co.jp/en/multi/traininformation/kusatsu_shima/',
  },
  {
    id: 'jr-inaho-shirayuki',
    yearEstablished: 1988,
    imageUrl: '/images/trams/jr-inaho-shirayuki.jpg',
    region: 'Hokuriku',
    company: 'JR East',
    sourceUrl: 'https://www.jreast.co.jp/en/train/express/inaho_shirayuki.html',
  },
  {
    id: 'sagano-romantic-train',
    yearEstablished: 1991,
    imageUrl: '/images/trams/sagano-romantic-train.jpg',
    useIllustration: true,
    region: 'Kansai',
    company: 'Sagano Scenic Railway',
    bookingUrl: 'https://www.sagano-kanko.co.jp/ticket/',
    sourceUrl: 'https://www.sagano-kanko.co.jp/en/',
    bookingType: 'local_operator',
  },
  {
    id: 'panda-kuroshio',
    yearEstablished: 2017,
    imageUrl: '/images/trams/panda-kuroshio.jpg',
    region: 'Kansai',
    company: 'JR West',
    sourceUrl: 'https://www.jr-odekake.net/railroad/kuroshio/pandakuroshio/',
  },
  {
    id: 'sl-yamaguchi',
    yearEstablished: 1979,
    imageUrl: '/images/trams/sl-yamaguchi.jpg',
    useIllustration: true,
    region: 'Chugoku',
    company: 'SL YAMAGUCHI',
    sourceUrl: 'https://www.c571.jp/render/index.html',
    bookingType: 'jr_site',
  },
  {
    id: 'detective-conan-train',
    yearEstablished: 2023,
    imageUrl: '/images/trams/rail-illustration.png',
    region: 'Chugoku',
    company: 'JR West',
    sourceUrl: 'https://www.jr-odekake.net/railroad/train/s-hakuto/',
    bookingType: 'jr_site',
  },
  {
    id: 'kitaro-train',
    yearEstablished: 1993,
    imageUrl: '/images/trams/kitaro-train.jpg',
    useIllustration: true,
    region: 'Chugoku',
    company: 'JR West',
    sourceUrl: 'https://timetable.jr-odekake.net/line-timetable/2413',
    bookingType: 'not_required',
  },
  {
    id: 'west-express-ginga',
    yearEstablished: 2020,
    imageUrl: '/images/trams/west-express-ginga.jpg',
    useIllustration: true,
    region: 'Chugoku',
    company: 'JR West',
    sourceUrl: 'https://www.jr-odekake.net/railroad/westexginga/course_sanyo/',
    bookingType: 'jr_site',
  },
  {
    id: 'twilight-express-mizukaze',
    yearEstablished: 2017,
    imageUrl: '/images/trams/twilight-express-mizukaze.jpg',
    useIllustration: true,
    region: 'Chugoku',
    company: 'JR West',
    sourceUrl: 'https://www.twilightexpress-mizukaze.jp/en/',
    bookingType: 'travel_agency',
  },
  {
    id: 'hello-kitty-haruka',
    yearEstablished: 2019,
    imageUrl: '/images/trams/hello-kitty-haruka.jpg',
    useIllustration: true,
    region: 'Kansai',
    company: 'JR West',
    sourceUrl: 'https://www.westjr.co.jp/global/en/travel/shopping/access/train.html',
    bookingType: 'jr_site',
  },
  {
    id: 'berumonta-train',
    yearEstablished: 2015,
    imageUrl: '/images/trams/berumonta-train.jpg',
    useIllustration: true,
    region: 'Hokuriku',
    company: 'JR West',
    sourceUrl: 'https://www.westjr.co.jp/global/tc/train/berumonta/',
    bookingType: 'jr_site',
  },
  {
    id: 'jr-hokkaido-akai-hoshi',
    imageUrl: '/images/trams/rail-illustration.png',
    region: 'Hokkaido',
    company: 'JR Hokkaido',
    sourceUrl: 'https://www.jrhokkaido.co.jp/startrain/plan/',
    category: 'luxury_train',
    bookingType: 'jr_site',
  },
  {
    id: 'luna-azul',
    imageUrl: '/images/trams/rail-illustration.png',
    region: 'Tohoku',
    company: 'JR East',
    sourceUrl: 'https://www.jreast.co.jp/railway/joyful/luna_azul.html/',
    category: 'luxury_train',
    bookingType: 'travel_agency',
  },
  {
    id: 'jr-hokkaido-aoi-hoshi',
    imageUrl: '/images/trams/rail-illustration.png',
    region: 'Hokkaido',
    company: 'JR Hokkaido',
    sourceUrl: 'https://www.jrhokkaido.co.jp/startrain/plan/',
    category: 'sightseeing_train',
    bookingType: 'jr_site',
  },
  {
    id: 'jr-east-satono',
    yearEstablished: 2024,
    imageUrl: '/images/trams/rail-illustration.png',
    region: 'Tohoku',
    company: 'JR East',
    sourceUrl: 'https://www.jreast.co.jp/railway/joyful/satono.html',
    category: 'sightseeing_train',
    bookingType: 'jr_site',
  },
]

export const getRailContentById = (id: string): RailContentBasic | undefined => {
  return trams.find((tram) => tram.id === id)
}

