import { cultureHome, railwayCulture, steamHeritage } from './cultureRoutes.mjs'

const history = 'https://www.ejrcf.or.jp/english/cultures.html'
const roundhouse = 'https://www.westjr.co.jp/company/info/issue/bsignal/16_vol_166/bunkazai/'
const yamaguchiHistory = 'https://www.c571.jp/slinfo/index.html'
const yamaguchiNotice = 'https://www.pref.yamaguchi.lg.jp/press/374031.html'
const yamaguchiService = 'https://www.c571.jp/'
const kyotoExperience = {
  en: 'https://www.kyotorailwaymuseum.jp/en/enjoy/experience/',
  ja: 'https://www.kyotorailwaymuseum.jp/enjoying/experiencing/',
  'zh-TW': 'https://www.kyotorailwaymuseum.jp/en/enjoy/experience/',
}

const destinations = {
  railways: '/railways',
  trips: '/travel-guides',
  history: '/insights/history-of-japan-streetcars',
  manners: '/insights/tram-etiquette-in-japan',
  enoden: '/insights/enoden-one-day',
  sagano: '/insights/sagano-romantic-train-one-day',
  yamaguchi: '/tram/sl-yamaguchi',
}

type Destination = keyof typeof destinations
type Related = [Destination, string][]
type Section = { title: string; paragraphs: string[] }
type Source = [url: string, label: string]
type CultureCopy = {
  sections: Section[]
  relatedTitle: string
  related: Related
  sources?: { title: string; checked: string; links: Source[] }
}

export const cultureContent: Record<string, Record<'en' | 'ja' | 'zh-TW', CultureCopy>> = {
  [cultureHome.path]: {
    en: {
      sections: [{ title: 'Start with the railways', paragraphs: ['A tram that shares a city street and a steam locomotive kept in working order tell different stories about Japan. Start with what you can see on a journey: how a railway fits into everyday life, how a train introduces a region, or what it takes to preserve a piece of transport history.'] }],
      relatedTitle: 'From reading to travelling',
      related: [['history', 'Read a short history of streetcars and sightseeing trains'], ['railways', 'Find a railway to explore'], ['trips', 'Plan a rail itinerary']],
    },
    ja: {
      sections: [{ title: '鉄道から見えてくる日本', paragraphs: ['街の通りを走る路面電車と、いまも動くように手入れされている蒸気機関車。それぞれが違う時代や土地の姿を伝えています。旅先では、駅が暮らしの中で果たす役割や、車両のつくりに表れた地域らしさにも目を向けてみてください。'] }],
      relatedTitle: '読んだあとに、旅へ',
      related: [['history', '路面電車と観光列車の歴史を読む'], ['railways', '乗ってみたい鉄道を探す'], ['trips', '鉄道旅のモデルコースを見る']],
    },
    'zh-TW': {
      sections: [{ title: '從鐵道讀懂日本', paragraphs: ['穿行街道的路面電車，以及仍需定期保養才能開動的蒸汽機車，記錄了不同年代的生活。旅行時不妨留意車站怎麼融入街區、觀光列車怎麼呈現地方特色，以及一輛老車能如何保留下來。'] }],
      relatedTitle: '讀完之後，規劃下一趟旅程',
      related: [['history', '閱讀路面電車與觀光列車的簡史'], ['railways', '探索值得搭乘的特色鐵道'], ['trips', '查看鐵道旅遊攻略']],
    },
  },
  [railwayCulture.path]: {
    en: {
      sections: [
        { title: 'A railway is part of the street', paragraphs: ['At a city tram stop, look at where people wait, how they board and how the tracks fit into the street. Those details help explain how a local railway serves everyday journeys. Watch from a safe place and follow the operator’s boarding instructions.'] },
        { title: 'Sightseeing trains frame a landscape', paragraphs: ['On the Sagano Romantic Train, the railway is itself part of the visit. Start by looking at the relationship between the tracks and the Hozu Gorge. Then compare that experience with a local journey on the Enoden, where the railway also connects ordinary destinations.'] },
        { title: 'Preservation has more than one form', paragraphs: ['An exhibit gives you time to study a locomotive. A roundhouse shows where engines were stored and looked after. A ride shows how the machine and the route work together. Each reveals a different part of railway history.'] },
      ],
      relatedTitle: 'Keep exploring the railway',
      related: [['history', 'A short history of Japanese streetcars and sightseeing trains'], ['manners', 'Tram etiquette for visitors'], ['yamaguchi', 'The SL Yamaguchi route and travel information'], ['sagano', 'Explore the Hozu Gorge and Arashiyama by rail'], ['enoden', 'Ride the Enoden between Kamakura and Enoshima']],
    },
    ja: {
      sections: [
        { title: '街の一部としての鉄道', paragraphs: ['路面電車の停留場では、利用者がどこで待ち、どの扉から乗るか、線路が通りのどこを通るかに注目すると、鉄道と日常の移動との関係が見えてきます。安全な場所から観察し、乗降方法は事業者の案内に従いましょう。'] },
        { title: '車窓から見る沿線', paragraphs: ['嵯峨野トロッコ列車では、移動そのものが旅の目的になります。線路と保津峡の位置関係を意識して眺めてみましょう。江ノ電にも乗ると、観光地を結びながら沿線の暮らしを支える鉄道との違いを感じられます。'] },
        { title: '鉄道を残す、いくつかの方法', paragraphs: ['展示車両なら機関車の細部をじっくり観察できます。扇形車庫では車両の収容や整備の仕組みを、実際の乗車では車両と路線の関わりを知ることができます。見学先を選ぶときは、何を見たいかを考えてみましょう。'] },
      ],
      relatedTitle: '鉄道文化をさらに知る',
      related: [['history', '日本の路面電車と観光列車の歴史'], ['manners', '旅行者向けの路面電車マナー'], ['yamaguchi', 'SLやまぐち号のルートと乗車案内'], ['sagano', '嵯峨野トロッコ列車と嵐山の日帰り旅'], ['enoden', '江ノ電で鎌倉から江の島へ']],
    },
    'zh-TW': {
      sections: [
        { title: '街道上的鐵道', paragraphs: ['在路面電車站，可以留意乘客在哪裡候車、從哪扇門上下車，以及軌道如何穿過街道。這些細節能幫助你理解電車怎麼支撐在地居民的日常移動。請站在安全區域觀察，並依照營運業者當地的乘車指示。'] },
        { title: '從車窗看一條路線', paragraphs: ['搭乘嵯峨野小火車時，移動本身就是旅遊的一部分。試著從車窗觀察軌道與保津峽的關係。再搭一段江之電，比較一條既服務居民、也串連景點的路線，如何融入沿線生活。'] },
        { title: '鐵道保存有不同做法', paragraphs: ['靜態展示讓你慢慢看清機車的構造；扇形車庫能說明車輛如何停放和維修；實際乘車則能感受車輛與路線的關係。安排行程前，可以先想想最想了解哪一部分。'] },
      ],
      relatedTitle: '延伸認識日本鐵道',
      related: [['history', '日本路面電車與觀光列車的簡史'], ['manners', '旅客必知的路面電車禮儀'], ['yamaguchi', 'SL 山口號路線與乘車資訊'], ['sagano', '搭嵯峨野小火車遊保津峽與嵐山'], ['enoden', '搭江之電從鎌倉前往江之島']],
    },
  },
  [steamHeritage.path]: {
    en: {
      sections: [
        { title: 'Steam and the beginnings of railway travel', paragraphs: ['In 1872, Japan formally opened its first railway between Shimbashi and Yokohama. Steam locomotives were part of that beginning. At the Railway Museum in Saitama, Locomotive No. 1 provides a tangible way to connect that opening with the machinery of early railway travel.', 'At a display, look for the rods beside the wheels and the space for fuel and water. These details help explain why a steam locomotive needed a network of facilities and crews to keep it moving.'] },
        { title: 'What it means to keep a locomotive', paragraphs: ['A stationary exhibit lets you study the machine without waiting for a departure. The roundhouse at the Kyoto Railway Museum adds the story of storage and maintenance. Its tracks radiate from a turntable, which was used to move locomotives between the tracks.', 'The museum also lists a short SL Steam ride pulled by a real steam locomotive. Check the museum’s calendar and ticket information before visiting. A museum ride has different arrangements from a journey on a public railway.'] },
        { title: 'SL Yamaguchi on the Yamaguchi Line', paragraphs: ['Steam service disappeared from the line in 1973 and returned in 1979 as a heritage attraction. The SL Yamaguchi experience links Shin-Yamaguchi with Tsuwano, where the destination is part of the visit.', 'At the 23 December 2026 check, Yamaguchi Prefecture had identified 20 December as the final SL Yamaguchi operating date of that fiscal year. This was an announcement for that season. For a future trip, check the operator’s latest dates, locomotive and seat availability before booking.'] },
        { title: 'Choose the experience before choosing a date', paragraphs: ['For a close look at the machinery, start with a museum and check which exhibits are accessible. For a ride, confirm whether you are looking at a museum demonstration or a running day on the line. Check seats and the return trip separately, and photograph only from public areas where it is permitted.'] },
      ],
      relatedTitle: 'Plan the next part of your trip',
      related: [['yamaguchi', 'Explore the SL Yamaguchi route and booking information'], ['history', 'Put steam railway heritage in context with our railway history guide'], ['sagano', 'Try a different kind of sightseeing journey in Arashiyama']],
      sources: { title: 'Sources and operating information', checked: 'Checked 23 December 2026 (JST).', links: [[history, 'East Japan Railway Culture Foundation: the first railway'], ['https://www.railway-museum.jp/e/', 'The Railway Museum: Locomotive No. 1'], [roundhouse, 'JR West: Umekoji roundhouse'], [kyotoExperience.en, 'Kyoto Railway Museum: SL Steam ride'], [yamaguchiHistory, 'SL Yamaguchi: service history'], [yamaguchiNotice, 'Yamaguchi Prefecture: 2026 fiscal-year final run notice'], [yamaguchiService, 'SL Yamaguchi: current official announcements']] },
    },
    ja: {
      sections: [
        { title: '蒸気機関車と日本の鉄道の始まり', paragraphs: ['1872年、新橋と横浜を結ぶ日本最初の鉄道が正式に開業しました。蒸気機関車はその幕開けを担いました。さいたま市の鉄道博物館では、開業当時に走った1号機関車を見学できます。', '展示車両を見るときは、車輪の脇のロッドや水・燃料を積む部分に注目してみましょう。一両の機関車を走らせるにも、乗務員とさまざまな設備が必要だったことが分かります。'] },
        { title: '車両を保存するということ', paragraphs: ['静態展示なら、発車時刻を気にせず車両の細部を見られます。京都鉄道博物館の梅小路扇形車庫では、転車台を中心に広がる線路が、蒸気機関車を収容し整備する仕組みを伝えています。', '京都鉄道博物館には、蒸気機関車が客車を引く短い乗車体験「SLスチーム号」もあります。見学前に実施日ときっぷの案内を確認しましょう。館内の体験展示と、鉄道路線を走る観光列車では、乗車の段取りが異なります。'] },
        { title: '山口線のSLやまぐち号', paragraphs: ['山口線の蒸気機関車は1973年に姿を消し、1979年に観光列車として復活しました。新山口から津和野へ向かうSLやまぐち号では、目的地の町も旅の楽しみの一つです。', '2026年12月23日確認時点で、山口県は同年度の最終運転日を12月20日と発表していました。次の旅行を計画するときは、過年度の運転日を目安にせず、公式サイトで運転日、けん引機関車、空席を確認してください。'] },
        { title: '体験を選んでから日付を決める', paragraphs: ['機関車を間近で見たいなら、まず博物館で見学できる展示を確認しましょう。乗車したい場合は、館内での体験か、路線での運転かを確認します。座席と帰りの交通手段も別々に確かめ、撮影は許可された一般の場所から行いましょう。'] },
      ],
      relatedTitle: '次の鉄道旅へ',
      related: [['yamaguchi', 'SLやまぐち号の運転区間と予約案内'], ['history', '日本の路面電車と観光列車の歴史を読む'], ['sagano', '嵯峨野トロッコ列車で別の観光鉄道を体験する']],
      sources: { title: '参考資料・運転案内', checked: '確認日：2026年12月23日（日本時間）', links: [[history, '東日本鉄道文化財団：鉄道開業の歴史（英語）'], ['https://www.railway-museum.jp/', '鉄道博物館：1号機関車'], [roundhouse, 'JR西日本：梅小路扇形車庫'], [kyotoExperience.ja, '京都鉄道博物館：SLスチーム号'], [yamaguchiHistory, 'SLやまぐち号：これまでの歩み'], [yamaguchiNotice, '山口県：2026年度最終運転の発表'], [yamaguchiService, 'SLやまぐち号：最新のお知らせ']] },
    },
    'zh-TW': {
      sections: [
        { title: '蒸汽機車與日本鐵道的起點', paragraphs: ['1872 年，新橋至橫濱的日本首條鐵路正式開通，當時由蒸汽機車牽引列車。埼玉市的鐵道博物館展示曾在開業初期行駛的 1 號機車，可以從實物認識早期鐵道旅行的模樣。', '參觀時，可以留意車輪旁的連桿，以及儲存燃料與用水的部位。這些機械細節也能幫助理解，要讓一輛蒸汽機車上路，需要人員與各種設施配合。'] },
        { title: '一輛蒸汽機車如何被保存', paragraphs: ['靜態展示不受發車時間限制，適合慢慢看機車構造。京都鐵道博物館的梅小路扇形車庫，以轉車台為中心向外延伸出多條軌道，讓人看見當年機車如何進出車庫、停放與維修。', '京都鐵道博物館也有由蒸汽機車牽引客車的短程「SL Steam」試乘體驗。出發前請查閱館方公布的開行與購票資訊；館內試乘和觀光列車的搭乘安排不同。'] },
        { title: '山口線上的 SL 山口號', paragraphs: ['山口線在 1973 年告別蒸汽機車，1979 年以觀光列車的形式復駛。SL 山口號連接新山口與津和野，沿線旅程也可以結合抵達後的城鎮散步。', '截至 2026 年 12 月 23 日查核時，山口縣公告的該會計年度最後開行日為 12 月 20 日。規劃下一次旅行時，請到官方網站確認最新開行日、牽引機車與座位，不要沿用往年的時刻安排。'] },
        { title: '先選體驗，再決定出發日', paragraphs: ['若想近距離觀察機械構造，可以先找博物館並查詢可參觀的範圍。若想搭車，請先確認是館內試乘還是鐵路觀光班次，並另外查好座位及回程交通。拍照時只在允許的公共區域停留。'] },
      ],
      relatedTitle: '接著規劃鐵道旅行',
      related: [['yamaguchi', '查看 SL 山口號路線與預約資訊'], ['history', '閱讀日本路面電車與觀光列車的簡史'], ['sagano', '在嵐山體驗另一種觀光鐵道']],
      sources: { title: '參考資料與最新運行資訊', checked: '資料查核日期：2026 年 12 月 23 日（日本時間）。', links: [[history, '東日本鐵道文化財團：鐵路開通歷史（英文）'], ['https://www.railway-museum.jp/e/', '鐵道博物館：1 號機車（英文）'], [roundhouse, 'JR 西日本：梅小路扇形車庫'], [kyotoExperience['zh-TW'], '京都鐵道博物館：SL Steam 試乘（英文）'], [yamaguchiHistory, 'SL 山口號：歷史沿革'], [yamaguchiNotice, '山口縣：2026 會計年度最後開行公告'], [yamaguchiService, 'SL 山口號：最新官方公告']] },
    },
  },
}

export function cultureLinks(links: Related) {
  return links.map(([destination, title]) => ({ path: destinations[destination], title }))
}
