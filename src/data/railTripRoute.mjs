// Metadata shared by the router, static rendering and contextual links.
export const hakoneTripRoute = {
  "path": "/insights/hakone-tozan-one-day",
  "railId": "hakone-tozan",
  summary: {"en":"See outdoor sculpture, then return to Hakone-Yumoto or stop for lunch in Gora.","ja":"彫刻の森美術館を訪ねて箱根湯本へ。強羅での昼食も選べます。","zh-TW":"到雕刻之森美術館看戶外雕刻，再返回箱根湯本，也可到強羅用午餐。"},
  "featuredOrder": 1,
  "durationHours": [4, 5],
  "feeVariesByDate": false,
  "copy": {
    "en": {
      "title": "Hakone Tozan Railway and Open-Air Museum day trip",
      "excerpt": "Ride the Hakone Tozan Railway to outdoor sculpture, with a simple return to Hakone-Yumoto and an optional lunch stop in Gora.",
      "cta": "Plan a Hakone Open-Air Museum day trip"
    },
    "ja": {
      "title": "箱根登山電車で行く 彫刻の森美術館の日帰り旅",
      "excerpt": "箱根登山電車で彫刻の森美術館を訪ね、箱根湯本に戻る日帰りプラン。時間があれば強羅で昼食を。",
      "cta": "彫刻の森美術館の日帰りモデルコース"
    },
    "zh-TW": {
      "title": "搭箱根登山電車一日遊：雕刻之森美術館",
      "excerpt": "搭箱根登山電車看戶外雕刻，再返回箱根湯本站。想多停一站，也可以到強羅用午餐。",
      "cta": "規劃雕刻之森美術館一日遊"
    }
  }
}

export const enodenTripRoute = {
  path: '/insights/enoden-one-day',
  railId: 'enoden',
  summary: {"en":"Visit Hase and Enoshima from Kamakura. Finish in Fujisawa or return via Shichirigahama.","ja":"鎌倉から長谷と江の島へ。藤沢で終えるか、七里ヶ浜を経由して鎌倉へ戻ります。","zh-TW":"從鎌倉走訪長谷與江之島，可在藤澤結束，或經七里濱返回鎌倉。"},
  featuredOrder: 2,
  durationHours: [6],
  feeVariesByDate: false,
  copy: {
    en: { title: 'Enoden day trip: Kamakura’s Great Buddha and Enoshima', excerpt: 'Start in Kamakura, visit the temples in Hase and walk across to Enoshima. Finish in Fujisawa or take a coastal detour back to Kamakura.', cta: 'Plan a day trip on the Enoden' },
    ja: { title: '江ノ電で行く 鎌倉大仏と江の島の日帰り旅', excerpt: '鎌倉から長谷の寺院を訪ね、歩いて江の島へ。藤沢で旅を終えるか、七里ヶ浜に立ち寄って鎌倉へ戻るコースです。', cta: '江ノ電の日帰りモデルコース' },
    'zh-TW': { title: '江之電一日遊：鎌倉大佛與江之島', excerpt: '從鎌倉站出發，先到長谷參訪寺院，再步行登上江之島。可在藤澤站結束行程，或經七里濱返回鎌倉站。', cta: '規劃江之電沿線一日遊' },
  },
}

export const saganoTripRoute = {
  path: '/insights/sagano-romantic-train-one-day',
  railId: 'sagano-romantic-train',
  summary: {"en":"Ride to Kameoka, then visit Arashiyama’s Bamboo Grove and Togetsukyo Bridge. An optional river boat replaces the JR return.","ja":"亀岡までトロッコ列車に乗り、嵐山の竹林や渡月橋へ。帰りはJRか保津川下りを選べます。","zh-TW":"搭車到龜岡，再到嵐山走訪竹林與渡月橋。可搭 JR 或預約保津川遊船返程。"},
  featuredOrder: 3,
  durationHours: [4],
  feeVariesByDate: true,
  copy: {
    en: { title: 'Sagano Romantic Train and Arashiyama day trip', excerpt: 'Ride from Saga to Kameoka, then return by JR for the Bamboo Grove and Togetsukyo Bridge, or book a Hozugawa River boat ride back.', cta: 'Plan a Sagano Romantic Train day trip' },
    ja: { title: '嵯峨野トロッコ列車と嵐山の日帰り旅', excerpt: '嵯峨から亀岡へ。JRで戻って竹林の小径や渡月橋を散策するか、保津川下りを予約して嵐山へ戻ります。', cta: '嵯峨野トロッコ列車の日帰り旅を計画する' },
    'zh-TW': { title: '嵯峨野遊覽小火車與嵐山一日遊', excerpt: '從嵯峨搭小火車到龜岡，返回嵐山後走訪竹林小徑及渡月橋，也可預約保津川遊船返程。', cta: '規劃嵯峨野小火車一日遊' },
  },
}

export const railTripRoutes = [hakoneTripRoute, enodenTripRoute, saganoTripRoute]
export const getRailTripRoute = (path) => railTripRoutes.find((route) => route.path === path)
export const getRailTripForRail = (railId) => railTripRoutes.find((route) => route.railId === railId)
export const featuredRailTrips = railTripRoutes.filter((route) => route.featuredOrder !== undefined)
  .sort((a, b) => a.featuredOrder - b.featuredOrder).slice(0, 3)
export default hakoneTripRoute
