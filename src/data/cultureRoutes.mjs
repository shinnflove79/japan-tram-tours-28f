export const cultureHome = {
  path: '/culture',
  name: 'CultureHome',
  parent: null,
  kind: 'collection',
  copy: {
    en: { title: 'Japanese Culture', description: 'Explore Japanese culture by rail, from everyday journeys to the trains and places that preserve railway history.' },
    ja: { title: '日本文化', description: '日常の移動を支える鉄道から、昔の車両や駅を守り伝える取り組みまで。鉄道の旅を通して日本の文化に触れてみましょう。' },
    'zh-TW': { title: '日本文化', description: '從日常通勤的路面電車，到保存至今的蒸汽機車與車站，循著鐵道認識日本的生活與歷史。' },
  },
}

export const railwayCulture = {
  path: '/culture/railway',
  name: 'RailwayCulture',
  parent: cultureHome,
  kind: 'collection',
  copy: {
    en: { title: 'Japanese Railway Culture', description: 'See how city trams, sightseeing trains and preserved railways reflect everyday life and local history in Japan.' },
    ja: { title: '日本の鉄道文化', description: '路面電車、観光列車、保存された車両から、鉄道と日本の暮らしや地域の歴史とのつながりをたどります。' },
    'zh-TW': { title: '日本鐵道文化', description: '從路面電車、觀光列車與保存車輛，理解日本鐵道如何連結日常生活、地方風景與歷史。' },
  },
}

export const steamHeritage = {
  path: '/culture/railway/steam-railway-preservation',
  name: 'SteamRailwayHeritage',
  parent: railwayCulture,
  kind: 'article',
  copy: {
    en: { title: 'Japan’s Steam Railway Heritage', description: 'Trace Japan’s steam railway history, compare museum displays and heritage rides, and plan a visit to Kyoto or the SL Yamaguchi route.' },
    ja: { title: '日本の蒸気機関車と鉄道遺産', description: '蒸気機関車の歴史をたどり、静態保存・展示運転・観光列車の違いを京都鉄道博物館とSLやまぐち号の例から紹介します。' },
    'zh-TW': { title: '日本蒸汽機車與鐵道遺產', description: '從日本蒸汽鐵道的歷史出發，以京都鐵道博物館與 SL 山口號為例，比較靜態展示、館內試乘與觀光運行。' },
  },
}

export const ekibenCulture = {
  path: '/culture/ekiben',
  name: 'EkibenCulture',
  parent: cultureHome,
  kind: 'collection',
  textOnlyShare: true,
  copy: {
    en: { title: 'Japan’s Ekiben Culture', description: 'Discover how Japanese station lunches tell the story of regional food and railway travel.' },
    ja: { title: '日本の駅弁文化', description: '地域の食材や郷土料理から、鉄道の旅とともに育ってきた駅弁文化を紹介します。' },
    'zh-TW': { title: '日本鐵路便當文化', description: '從各地的食材與料理，認識伴隨日本鐵道旅行發展的便當文化。' },
  },
}

export const buyingEkiben = {
  path: '/culture/ekiben/buying-and-eating-ekiben',
  name: 'BuyingAndEatingEkiben',
  parent: ekibenCulture,
  kind: 'article',
  textOnlyShare: true,
  copy: {
    en: { title: 'How to Buy and Enjoy Ekiben in Japan', description: 'Find station lunch shops, order a meal separately from a seat, and check food labels and dining etiquette before travelling.' },
    ja: { title: '駅弁の買い方と車内での楽しみ方', description: '改札内外の売り場、観光列車での食事予約と受け取り、食品表示や車内でのマナーを紹介します。' },
    'zh-TW': { title: '日本鐵路便當怎麼買？從車站選購到車上用餐', description: '查找閘門內外的便當店，分別預訂座位和餐食，並了解領餐、食品標示與車上用餐禮儀。' },
  },
}

export const cultureRoutes = [cultureHome, railwayCulture, steamHeritage, ekibenCulture, buyingEkiben]
export const getCultureRoute = (path) => cultureRoutes.find((route) => route.path === path)

export const cultureTrail = (route, locale) => [
  ...(route.parent ? cultureTrail(route.parent, locale) : []),
  { path: route.path, title: route.copy[locale].title },
]
