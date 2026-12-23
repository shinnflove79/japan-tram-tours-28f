import { cultureHome, railwayCulture, steamHeritage, ekibenCulture } from './cultureRoutes.mjs'
import { ekibenContent } from './ekibenCulture'

const history = 'https://www.ejrcf.or.jp/english/cultures.html'
const roundhouse = 'https://www.westjr.co.jp/company/info/issue/bsignal/16_vol_166/bunkazai/'
const yamaguchiHistory = 'https://www.c571.jp/slinfo/index.html'
const yamaguchiNotice = 'https://www.pref.yamaguchi.lg.jp/press/374031.html'
const lastPassenger = 'https://www.railway-museum.jp/news/pdf/20251205_2.pdf'
const preservationHistory = 'https://www.ejrcf.or.jp/jrtr/jrtr30/pdf/f16_aok.pdf'
const oigawaHistory = 'https://daitetsu.jp/eng/history'
const oigawaSchedule = 'https://daitetsu.jp/sl/schedule'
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
  satono: '/tram/jr-east-satono',
  ekiben: ekibenCulture.path,
}

type Destination = keyof typeof destinations
type Related = [Destination, string][]
type Section = { title: string; paragraphs: string[] }
type Source = [url: string, label: string]
export type CultureCopy = {
  sections: Section[]
  relatedTitle: string
  related: Related
  sources?: { title: string; checked: string; links: Source[] }
}

export const cultureContent: Record<string, Record<'en' | 'ja' | 'zh-TW', CultureCopy>> = {
  ...ekibenContent,
  [cultureHome.path]: {
    en: {
      sections: [{ title: 'Start with the railways', paragraphs: ['A streetcar stop shows how a city gets around, and a preserved locomotive offers a glimpse of earlier journeys. Look inside a station lunchbox and you’ll find another part of the story: the regional foods people carry with them on Japan’s railways.'] }],
      relatedTitle: 'Explore Japan by rail',
      related: [['history', 'Read a short history of streetcars and sightseeing trains'], ['railways', 'Find a railway to explore'], ['trips', 'Plan a rail itinerary']],
    },
    ja: {
      sections: [{ title: '鉄道から見えてくる日本', paragraphs: ['街角の停留場には日々の暮らしが、保存された機関車にはかつての旅の姿が見えてきます。駅弁を開けば、土地ならではの食材や料理にも出会えます。鉄道と駅弁の二つの文化から、日本の旅をたどってみましょう。'] }],
      relatedTitle: '鉄道に乗って、日本を知る',
      related: [['history', '路面電車と観光列車の歴史を読む'], ['railways', '乗ってみたい鉄道を探す'], ['trips', '鉄道旅のモデルコースを見る']],
    },
    'zh-TW': {
      sections: [{ title: '從鐵道讀懂日本', paragraphs: ['街角的電車站讓人看見居民如何移動，保存下來的機車則留著過去的旅行方式。打開一份鐵路便當，也能從地方食材與料理認識一個地區。從鐵道與便當兩個主題，看看日本的旅行如何連結日常生活、歷史與飲食。'] }],
      relatedTitle: '搭乘鐵道，探索日本',
      related: [['history', '閱讀路面電車與觀光列車的簡史'], ['railways', '探索值得搭乘的特色鐵道'], ['trips', '查看鐵道旅遊攻略']],
    },
  },
  [railwayCulture.path]: {
    en: {
      sections: [
        { title: 'A railway is part of the street', paragraphs: ['At a city tram stop, look at where people wait, how they board and how the tracks fit into the street. Those details help explain how a local railway serves everyday journeys. Watch from a safe place and follow the operator’s boarding instructions.'] },
        { title: 'Sightseeing trains frame a landscape', paragraphs: ['On the Sagano Romantic Train, the railway is itself part of the visit. Start by looking at the relationship between the tracks and the Hozu Gorge. Then compare that experience with a local journey on the Enoden, where the railway also connects ordinary destinations.'] },
        { title: 'Preservation has more than one form', paragraphs: ['An exhibit gives you time to study a locomotive. A roundhouse shows where engines were stored and looked after. A ride shows how the machine and the route work together. Each reveals a different part of railway history. At a preserved tram, notice the doors and windows as well as the paintwork: the layout can help you imagine how passengers boarded and what kind of streets the vehicle once served.'] },
      ],
      relatedTitle: 'Keep exploring the railway',
      related: [['history', 'A short history of Japanese streetcars and sightseeing trains'], ['manners', 'Tram etiquette for visitors'], ['yamaguchi', 'The SL Yamaguchi route and travel information'], ['sagano', 'Explore the Hozu Gorge and Arashiyama by rail'], ['enoden', 'Ride the Enoden between Kamakura and Enoshima']],
    },
    ja: {
      sections: [
        { title: '街の一部としての鉄道', paragraphs: ['路面電車の停留場では、利用者がどこで待ち、どの扉から乗るか、線路が通りのどこを通るかに注目すると、鉄道と日常の移動との関係が見えてきます。安全な場所から観察し、乗降方法は事業者の案内に従いましょう。'] },
        { title: '車窓から見る沿線', paragraphs: ['嵯峨野トロッコ列車では、移動そのものが旅の目的になります。線路と保津峡の位置関係を意識して眺めてみましょう。江ノ電にも乗ると、観光地を結びながら沿線の暮らしを支える鉄道との違いを感じられます。'] },
        { title: '鉄道を残す、いくつかの方法', paragraphs: ['展示車両なら機関車の細部をじっくり観察できます。扇形車庫では車両の収容や整備の仕組みを、実際の乗車では車両と路線の関わりを知ることができます。保存された路面電車なら、塗装だけでなく、扉や窓の配置にも注目してみましょう。当時の乗り降りや街の風景を想像する手がかりになります。'] },
      ],
      relatedTitle: '鉄道文化をさらに知る',
      related: [['history', '日本の路面電車と観光列車の歴史'], ['manners', '旅行者向けの路面電車マナー'], ['yamaguchi', 'SLやまぐち号のルートと乗車案内'], ['sagano', '嵯峨野トロッコ列車と嵐山の日帰り旅'], ['enoden', '江ノ電で鎌倉から江の島へ']],
    },
    'zh-TW': {
      sections: [
        { title: '街道上的鐵道', paragraphs: ['在路面電車站，可以留意乘客在哪裡候車、從哪扇門上下車，以及軌道如何穿過街道。這些細節能幫助你理解電車怎麼支撐在地居民的日常移動。請站在安全區域觀察，並依照營運業者當地的乘車指示。'] },
        { title: '從車窗看一條路線', paragraphs: ['搭乘嵯峨野小火車時，移動本身就是旅遊的一部分。試著從車窗觀察軌道與保津峽的關係。再搭一段江之電，比較一條既服務居民、也串連景點的路線，如何融入沿線生活。'] },
        { title: '鐵道保存有不同做法', paragraphs: ['靜態展示讓你慢慢看清機車的構造；扇形車庫能說明車輛如何停放和維修；實際乘車則能感受車輛與路線的關係。看保存的市電時，除了塗裝，也可以留意車門、車窗的位置，想想它當年怎麼載客、又會穿過什麼樣的街道。'] },
      ],
      relatedTitle: '延伸認識日本鐵道',
      related: [['history', '日本路面電車與觀光列車的簡史'], ['manners', '旅客必知的路面電車禮儀'], ['yamaguchi', 'SL 山口號路線與乘車資訊'], ['sagano', '搭嵯峨野小火車遊保津峽與嵐山'], ['enoden', '搭江之電從鎌倉前往江之島']],
    },
  },
  [steamHeritage.path]: {
    en: {
      sections: [
        { title: 'Steam and the beginnings of railway travel', paragraphs: ['In 1872, Japan formally opened its first railway between Shimbashi and Yokohama. Steam locomotives were part of that beginning. At the Railway Museum in Saitama, Locomotive No. 1 provides a tangible way to connect that opening with the machinery of early railway travel.', 'At a display, look for the rods beside the wheels and the space for fuel and water. These details help explain why a steam locomotive needed a network of facilities and crews to keep it moving.'] },
        { title: 'When regular steam service ended', paragraphs: ['As Japanese National Railways electrified routes and adopted diesel traction, steam gradually lost its everyday role. Its last regular steam-hauled passenger train ran on Hokkaido’s Muroran Main Line in December 1975. The date refers to regular passenger service on the national railway: preservation was already underway.', 'The former Umekoji Steam Locomotive Museum opened in Kyoto in 1972 with a focus on keeping locomotives in working order. In Shizuoka, Oigawa Railway introduced tourist steam services in 1976. These approaches preserved the skills to maintain the machinery and the experience of riding behind it on a railway.'] },
        { title: 'What it means to keep a locomotive', paragraphs: ['A stationary exhibit lets you study the machine without waiting for a departure. The roundhouse at the Kyoto Railway Museum adds the story of storage and maintenance. Its tracks radiate from a turntable, which was used to move locomotives between the tracks.', 'The museum also lists a short SL Steam ride pulled by a real steam locomotive. Check the museum’s calendar and ticket information before visiting. A museum ride has different arrangements from a journey on a public railway.'] },
        { title: 'SL Yamaguchi on the Yamaguchi Line', paragraphs: ['Steam service disappeared from the line in 1973 and returned in 1979 as a heritage attraction. The SL Yamaguchi experience links Shin-Yamaguchi with Tsuwano, where the destination is part of the visit.', 'At the 23 December 2026 check, Yamaguchi Prefecture had identified 20 December as the final SL Yamaguchi operating date of that fiscal year. This was an announcement for that season. For a future trip, check the operator’s latest dates, locomotive and seat availability before booking.'] },
        { title: 'Choose the experience before choosing a date', paragraphs: ['For a close look at the machinery, start with a museum and check which exhibits are accessible. For a ride, confirm whether you are looking at a museum demonstration or a running day on the line. For a museum visit, check whether entry and the ride need separate tickets. For the SL Yamaguchi or an Oigawa Railway trip, confirm the locomotive type, boarding station, seats and return connection on the official timetable before paying. An electric locomotive can haul a heritage train, so check the traction if steam is the reason for your trip. If steam is unavailable, make the visit about the exhibits or the destination. Photograph from permitted public areas.'] },
      ],
      relatedTitle: 'Plan the next part of your trip',
      related: [['yamaguchi', 'Explore the SL Yamaguchi route and booking information'], ['history', 'Put steam railway heritage in context with our railway history guide'], ['sagano', 'Try a different kind of sightseeing journey in Arashiyama']],
      sources: { title: 'Sources and operating information', checked: 'Checked 23 December 2026 (JST).', links: [[history, 'East Japan Railway Culture Foundation: the first railway'], [preservationHistory, 'Japan Railway & Transport Review: heritage railways'], [lastPassenger, 'The Railway Museum: last regular steam passenger service (Japanese)'], [oigawaHistory, 'Oigawa Railway: history'], [oigawaSchedule, 'Oigawa Railway: operating schedule (Japanese)'], ['https://www.railway-museum.jp/e/', 'The Railway Museum: Locomotive No. 1'], [roundhouse, 'JR West: Umekoji roundhouse'], [kyotoExperience.en, 'Kyoto Railway Museum: SL Steam ride'], [yamaguchiHistory, 'SL Yamaguchi: service history'], [yamaguchiNotice, 'Yamaguchi Prefecture: 2026 fiscal-year final run notice'], [yamaguchiService, 'SL Yamaguchi: current official announcements']] },
    },
    ja: {
      sections: [
        { title: '蒸気機関車と日本の鉄道の始まり', paragraphs: ['1872年、新橋と横浜を結ぶ日本最初の鉄道が正式に開業しました。蒸気機関車はその幕開けを担いました。さいたま市の鉄道博物館では、開業当時に走った1号機関車を見学できます。', '展示車両を見るときは、車輪の脇のロッドや水・燃料を積む部分に注目してみましょう。一両の機関車を走らせるにも、乗務員とさまざまな設備が必要だったことが分かります。'] },
        { title: '日常の運転から保存へ', paragraphs: ['国鉄で電化やディーゼル化が進むにつれ、蒸気機関車は日常の輸送から姿を消していきました。国鉄最後の定期蒸気旅客列車は、1975年12月に北海道の室蘭本線を走りました。これは国鉄の定期旅客運転の節目で、車両を残す取り組みはすでに始まっていました。', '京都では1972年に、動態保存を重視した旧梅小路蒸気機関車館が開館しました。静岡の大井川鐵道では1976年に観光向けのSL運転が始まりました。車両を整備する技術と、蒸気機関車に引かれて路線を旅する体験が、それぞれ受け継がれています。'] },
        { title: '車両を保存するということ', paragraphs: ['静態展示なら、発車時刻を気にせず車両の細部を見られます。京都鉄道博物館の梅小路扇形車庫では、転車台を中心に広がる線路が、蒸気機関車を収容し整備する仕組みを伝えています。', '京都鉄道博物館には、蒸気機関車が客車を引く短い乗車体験「SLスチーム号」もあります。見学前に実施日ときっぷの案内を確認しましょう。館内の体験展示と、鉄道路線を走る観光列車では、乗車の段取りが異なります。'] },
        { title: '山口線のSLやまぐち号', paragraphs: ['山口線の蒸気機関車は1973年に姿を消し、1979年に観光列車として復活しました。新山口から津和野へ向かうSLやまぐち号では、目的地の町も旅の楽しみの一つです。', '2026年12月23日確認時点で、山口県は同年度の最終運転日を12月20日と発表していました。次の旅行を計画するときは、過年度の運転日を目安にせず、公式サイトで運転日、けん引機関車、空席を確認してください。'] },
        { title: '体験を選んでから日付を決める', paragraphs: ['機関車を間近で見たいなら、まず博物館で見学できる展示を確認しましょう。乗車したい場合は、館内での体験か、路線での運転かを確認します。博物館では入館券と体験乗車券の扱いを、山口線や大井川鐵道へ行くなら公式時刻表で乗車駅、けん引機関車、空席、帰りの接続を確認しましょう。昔の客車でも電気機関車が引くことがあります。蒸気機関車が走らない日なら、展示や目的地の町を旅の中心にできます。撮影は許可された一般の場所から行いましょう。'] },
      ],
      relatedTitle: '次の鉄道旅へ',
      related: [['yamaguchi', 'SLやまぐち号の運転区間と予約案内'], ['history', '日本の路面電車と観光列車の歴史を読む'], ['sagano', '嵯峨野トロッコ列車で別の観光鉄道を体験する']],
      sources: { title: '参考資料・運転案内', checked: '確認日：2026年12月23日（日本時間）', links: [[history, '東日本鉄道文化財団：鉄道開業の歴史（英語）'], [preservationHistory, 'Japan Railway & Transport Review：鉄道保存の歴史（英語）'], [lastPassenger, '鉄道博物館：国鉄最後の定期蒸気旅客列車'], [oigawaHistory, '大井川鐵道：沿革（英語）'], [oigawaSchedule, '大井川鐵道：運行スケジュール'], ['https://www.railway-museum.jp/', '鉄道博物館：1号機関車'], [roundhouse, 'JR西日本：梅小路扇形車庫'], [kyotoExperience.ja, '京都鉄道博物館：SLスチーム号'], [yamaguchiHistory, 'SLやまぐち号：これまでの歩み'], [yamaguchiNotice, '山口県：2026年度最終運転の発表'], [yamaguchiService, 'SLやまぐち号：最新のお知らせ']] },
    },
    'zh-TW': {
      sections: [
        { title: '蒸汽機車與日本鐵道的起點', paragraphs: ['1872 年，新橋至橫濱的日本首條鐵路正式開通，當時由蒸汽機車牽引列車。埼玉市的鐵道博物館展示曾在開業初期行駛的 1 號機車，可以從實物認識早期鐵道旅行的模樣。', '參觀時，可以留意車輪旁的連桿，以及儲存燃料與用水的部位。這些機械細節也能幫助理解，要讓一輛蒸汽機車上路，需要人員與各種設施配合。'] },
        { title: '從日常運輸走向鐵道保存', paragraphs: ['隨著日本國鐵推進電氣化並引進柴油動力，蒸汽機車逐步退出日常運輸。國鐵最後一班定期蒸汽旅客列車於 1975 年 12 月在北海道室蘭本線行駛。這是國鐵定期客運的時間點；當時保存工作已經開始。', '京都舊梅小路蒸汽機車館在 1972 年開館，重視讓保存機車維持可運行的狀態。靜岡的大井川鐵道則於 1976 年開辦觀光蒸汽列車。前者讓檢修機車的技術得以延續，後者讓旅客仍有機會體驗由蒸汽機車牽引的沿線旅程。'] },
        { title: '一輛蒸汽機車如何被保存', paragraphs: ['靜態展示不受發車時間限制，適合慢慢看機車構造。京都鐵道博物館的梅小路扇形車庫，以轉車台為中心向外延伸出多條軌道，讓人看見當年機車如何進出車庫、停放與維修。', '京都鐵道博物館也有由蒸汽機車牽引客車的短程「SL Steam」試乘體驗。出發前請查閱館方公布的開行與購票資訊；館內試乘和觀光列車的搭乘安排不同。'] },
        { title: '山口線上的 SL 山口號', paragraphs: ['山口線在 1973 年告別蒸汽機車，1979 年以觀光列車的形式復駛。SL 山口號連接新山口與津和野，沿線旅程也可以結合抵達後的城鎮散步。', '截至 2026 年 12 月 23 日查核時，山口縣公告的該會計年度最後開行日為 12 月 20 日。規劃下一次旅行時，請到官方網站確認最新開行日、牽引機車與座位，不要沿用往年的時刻安排。'] },
        { title: '先選體驗，再決定出發日', paragraphs: ['若想近距離觀察機械構造，可以先找博物館並查詢可參觀的範圍。若想搭車，請先確認是館內試乘還是鐵路觀光班次，並確認博物館門票與試乘票是否分開購買。安排山口線或大井川鐵道行程時，先查官方時刻表的上車站、牽引機車、座位與回程接駁。懷舊客車也可能由電力機車牽引；若當天沒有蒸汽機車，可把重點放在博物館或目的地。拍照時請留在允許的公共區域。'] },
      ],
      relatedTitle: '接著規劃鐵道旅行',
      related: [['yamaguchi', '查看 SL 山口號路線與預約資訊'], ['history', '閱讀日本路面電車與觀光列車的簡史'], ['sagano', '在嵐山體驗另一種觀光鐵道']],
      sources: { title: '參考資料與最新運行資訊', checked: '資料查核日期：2026 年 12 月 23 日（日本時間）。', links: [[history, '東日本鐵道文化財團：鐵路開通歷史（英文）'], [preservationHistory, 'Japan Railway & Transport Review：鐵道保存史（英文）'], [lastPassenger, '鐵道博物館：國鐵最後一班定期蒸汽旅客列車（日文）'], [oigawaHistory, '大井川鐵道：沿革（英文）'], [oigawaSchedule, '大井川鐵道：營運時刻（日文）'], ['https://www.railway-museum.jp/e/', '鐵道博物館：1 號機車（英文）'], [roundhouse, 'JR 西日本：梅小路扇形車庫'], [kyotoExperience['zh-TW'], '京都鐵道博物館：SL Steam 試乘（英文）'], [yamaguchiHistory, 'SL 山口號：歷史沿革'], [yamaguchiNotice, '山口縣：2026 會計年度最後開行公告'], [yamaguchiService, 'SL 山口號：最新官方公告']] },
    },
  },
}

export function cultureLinks(links: Related) {
  return links.map(([destination, title]) => ({ path: destinations[destination], title }))
}
