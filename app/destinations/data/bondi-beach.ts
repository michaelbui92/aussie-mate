import type { Destination } from "./types.ts";

export const bondiBeach: Destination = {
  slug: "bondi-beach",
  name: { en: "Bondi Beach", ja: "ボンダイ・ビーチ", zh: "邦迪海滩", ko: "본다이 비치" },
  tagline: { en: "Sydney's iconic beach — surf, coastal walks & Sunday markets", ja: "シドニーを象徴するビーチ — サーフィン、海岸散歩、日曜マーケット", zh: "悉尼的标志性海滩 — 冲浪、海岸步道与周日市集", ko: "시드니의 상징적인 해변 — 서핑, 해안 산책, 선데이 마켓" },
  // Aerial view of Bondi Beach with Sydney CBD behind — Pexels (free license)
  heroImg: "/images/bondi_aerial.jpg",
  cardImg: "/images/bondi_aerial.jpg",
  accentColor: "bg-amber-500",
  region: "Eastern Suburbs, Sydney",
  lastUpdated: "2026-10-15",
  tripLength: "day",
  description: {
    en: "Bondi is Sydney's postcard beach — a golden crescent of sand 7km east of the CBD, famous worldwide for its surf lifesaving heritage, the Bondi to Coogee coastal walk, and the Icebergs ocean pool. It's touristy, yes, but even locals still swim here: catch it at 7am on a weekday and it's pure magic. Between the markets, the pavilion, and the coastal walk starting right at the sand, you can fill an entire day within sight of the water.", ja: "ボンダイはシドニーの絵はがきのようなビーチ——CBDの東7kmにある黄金の三日月形の砂浜で、サーフ・ライフセービングの伝統、Bondi to Coogee Coastal Walk、アイスバーグス・オーシャン・プールで世界的に知られています。観光地化されているのは確かですが、地元の人たちも今なおここで泳ぎます。平日の朝7時に来れば、まさに魔法のような時間です。マーケット、パビリオン、そして砂浜からすぐに始まる海岸ウォークがあれば、海を眺めながら丸一日を満喫できます。", zh: "邦迪是悉尼的明信片海滩——位于中央商务区以东7公里的一片金色新月形沙滩，以冲浪救生传统、Bondi to Coogee Coastal Walk和冰山海洋泳池闻名全球。这里确实游客众多，但就连本地人至今仍在此游泳:平日早上7点前来，简直妙不可言。集市、亭阁，以及从沙滩边便开始的步道，能让你在看得见海的地方度过充实的一整天。",
    ko: "본다이는 시드니의 엽서 같은 해변 — CBD 동쪽 7km에 위치한 황금빛 초승달 모래사장으로, 서프 구조대 전통, Bondi to Coogee Coastal Walk, 아이스버그스 오션 풀로 전 세계에 유명합니다. 관광객이 많은 것은 사실이지만, 현지인도 여전히 여기서 수영합니다: 평일 오전 7시에 오면 순수한 마법을 느낄 수 있어요. 마켓, 파빌리온, 해변에서 바로 시작하는 해안 산책로까지, 물이 보이는 곳에서 하루를 가득 채울 수 있습니다."
  },
  highlights: [
    { en: "Bondi to Coogee coastal walk", ja: "Bondi to Coogee Coastal Walk", zh: "Bondi to Coogee Coastal Walk", ko: "Bondi to Coogee Coastal Walk", icon: "hiking" },
    { en: "Icebergs ocean pool", ja: "アイスバーグス・オーシャン・プール", zh: "冰山海洋泳池", ko: "아이스버그스 오션 풀", icon: "swim" },
    { en: "Sunday markets & pavilion", ja: "サンデーマーケット＆パビリオン", zh: "周日集市与亭阁", ko: "선데이 마켓 & 파빌리온", icon: "utensils" },
    { en: "Surf lessons for beginners", ja: "初心者向けサーフレッスン", zh: "初学者冲浪课程", ko: "초보자 서핑 레슨", icon: "swim" },
  ],
  bestTime: { en: "Year-round; Nov–Mar for swimming, dawn for empty sand", ja: "通年;水泳は11〜3月、空いた砂浜は夜明けに", zh: "全年;11月至3月适合游泳，黎明时分沙滩空旷", ko: "연중; 수영은 11~3월, 한적한 모래사장은 새벽" },
  gettingThere: { en: "Bus 333 from Circular Quay (~30min) or train to Bondi Junction + bus 380. No direct train.", ja: "サーキュラー・キーから333番バス(約30分)、またはボンダイ・ジャンクション行きの電車+380番バス。直通電車はありません。", zh: "从环形码头搭乘333路巴士(约30分钟)，或乘火车至邦迪枢纽站换乘380路巴士。没有直达火车。", ko: "서큘러 키에서 333번 버스(~30분) 또는 본다이 정션행 기차 + 380번 버스. 직행 기차 없음." },
  suggestedDays: { en: "Half to full day (beach morning + coastal walk or markets)", ja: "半日〜一日(午前はビーチ+海岸ウォークまたはマーケット)", zh: "半天至一整天(上午海滩+海岸步道或集市)", ko: "반나절~하루 (오전 해변 + 해안 산책 또는 마켓)" },
  howToGetThere: {
    en: "**By bus:** The 333 runs from Circular Quay via the CBD and Woollahra straight to Bondi Beach ($3.30 Opal, ~30–40 min off-peak). The 380 and 381 run from Bondi Junction station through Bronte. Buses are frequent but can crawl through traffic on summer weekends.\n\n**Train + bus combo:** Train to Bondi Junction (T4 Eastern Suburbs line, ~15 min from Central), then transfer to bus 333 or 380 (~15 min). This is often faster than a direct bus during CBD peak hour.\n\n**By car:** Not recommended in summer — the beachfront car park fills by 9am and rates hit $8+/hr. There are cheaper residential spots 10 minutes' walk away in Bondi, but street parking has time limits.\n\n**From the airport:** Train + airport link to Bondi Junction, then bus 380. About an hour, $20 AUD total including the airport gate fee.", ja: "**バス:** 333番はサーキュラー・キーからCBDとWoollahraを経由してボンダイ・ビーチへ直行します($3.30Opal、オフピーク約30〜40分)。380番と381番はボンダイ・ジャンクション駅からブロンティ経由で運行しています。本数は多いものの、夏の週末は渋滞でノロノロ進むことがあります。\\n\\n**電車+バスの組み合わせ:** ボンダイ・ジャンクションまで電車(T4イースタン・サバーブ線、セントラルから約15分)、その後333番または380番バスに乗り換え(約15分)。CBDのピーク時は直通バスより速いことが多いです。\\n\\n**車:** 夏はおすすめしません——ビーチ前の駐車場は午前9時には満車になり、料金は1時間$8以上。ボンダイの住宅街に徒歩10分の安い駐車スペースもありますが、路上駐車には時間制限があります。\\n\\n**空港から:** エアポート・リンクでボンダイ・ジャンクションへ、その後380番バス。約1時間、空港のゲート料金を含めて合計$20 AUD。", zh: "**巴士:** 333路从环形码头经中央商务区和Woollahra直达邦迪海滩($3.30Opal，非高峰约30〜40分钟)。380路和381路从邦迪枢纽站经布朗特运行。班次频繁，但夏季周末可能堵在车流中缓慢前行。\\n\\n**火车+巴士组合:** 乘火车至邦迪枢纽站(T4东郊线，从中央车站约15分钟)，再换乘333路或380路巴士(约15分钟)。在中央商务区高峰时段，这往往比直达巴士更快。\\n\\n**自驾:** 夏季不推荐——海滨停车场上午9点就已满位，费率高达$8+/小时。邦迪住宅区有步行10分钟的便宜车位，但路边停车有时间限制。\\n\\n**从机场出发:** 乘机场线至邦迪枢纽站，再换乘380路巴士。约1小时，含机场闸口费总计$20 AUD。",
    ko: "**버스:** 333번이 서큘러 키에서 CBD와 Woollahra를 지나 본다이 비치로 직행($3.30 오팔, 피크 외 ~30~40분). 380번과 381번은 본다이 정션 역에서 브론티를 경유. 버스는 자주 있지만 여름 주말엔 정체가 심할 수 있음.\n\n**기차 + 버스 조합:** 본다이 정션까지 기차(T4 이스턴 서버스 선, 센트럴에서 ~15분), 이후 333번 또는 380번 버스 환승(~15분). CBD 피크 시간에는 직행 버스보다 보통 더 빠름.\n\n**자동차:** 여름에는 비추천 — 해변 주차장이 오전 9시면 만차, 요금 $8+/시간. 본다이 주거지역에 도보 10분 거리의 더 싼 자리가 있지만 주차 시간 제한 있음.\n\n**공항에서:** 공항 링크 + 본다이 정션행 기차, 이후 380번 버스. 약 1시간, 공항 요금 포함 총 $20 AUD."
  },
  bestTimeDetailed: {
    en: "**Summer (Dec–Feb):** 26–30°C, water ~22°C, everything open, and absolutely packed. Lifeguards patrol 8am–5pm. Arrive before 9am or after 4pm for personal space. This is also when the New Year's Eve street party draws the biggest crowds of the year.\n\n**Autumn (Mar–May):** Locals' secret. Water stays warm into April, crowds evaporate, and the coastal walk is at its best — golden light, no humidity.\n\n**Winter (Jun–Aug):** 8–17°C. Swimming is for wetsuit devotees and polar bear plunge crowds (first Sundays). But the walk is empty, cafes are cozy, and room rates at nearby hotels halve.\n\n**Spring (Sep–Nov):** Water warms by late October, September–October is the sweet spot: long days, wildflowers on the cliff path, moderate crowds. Easter and the Spring Racing carnival weekends spike local populations.", ja: "**夏 (12〜2月):** 26〜30°C、水温約22°C。すべての施設が営業し、とにかく混雑します。ライフガードの巡回は午前8時〜午後5時。自分のスペースを確保するなら午前9時前か午後4時以降に到着を。大晦日のストリートパーティーで年間最大の人出となる時期でもあります。\\n\\n**秋 (3〜5月):** 地元の人の秘密。4月まで海は暖かく、人混みは消え、海岸ウォークは最高の状態——黄金色の光、湿気なし。\\n\\n**冬 (6〜8月):** 8〜17°C。泳ぐのはウェットスーツ愛好家とポーラー・ベア・プランジ(毎月第一日曜)の群れ向け。しかしウォークは空いており、カフェは居心地よく、近隣ホテルの宿泊料は半額になります。\\n\\n**春 (9〜11月):** 10月下旬には水温が上がり、9〜10月がベストシーズン:長い日照、崖の道の野花、ほどほどの人出。イースターとスプリング・レーシング・カーニバルの週末は地元人口が急増します。", zh: "**夏季 (12〜2月):** 26〜30°C，水温约22°C，一切开放，人潮汹涌。救生员巡逻时间为上午8点至下午5点。想拥有私人空间，请在上午9点前或下午4点后到达。这也是除夕街头派对聚集全年最多人潮的时候。\\n\\n**秋季 (3〜5月):** 本地人的秘密。海水到4月依然温暖，人群消散，海岸步道正值最佳——金色光线，没有湿气。\\n\\n**冬季 (6〜8月):** 8〜17°C。游泳只适合穿湿衣的爱好者和冬泳人群(每月第一个周日)。但步道空无一人，咖啡馆温馨舒适，附近酒店房价减半。\\n\\n**春季 (9〜11月):** 10月底水温回暖，9月至10月是最佳时机:白天长，崖边小径野花盛开，人流适中。复活节和春季赛马嘉年华的周末会让本地人口激增。",
    ko: "**여름 (12~2월):** 26~30°C, 수온 ~22°C, 모든 시설 개방, 완전한 인파. 구조원 오전 8시~오후 5시 감시. 개인 공간을 원하면 오전 9시 전 또는 오후 4시 이후 도착. 새해 전야 거리 파티가 연중 최대 인파를 모은다.\n\n**가을 (3~5월):** 현지인의 비밀. 4월까지 바다가 따뜻하고, 인파는 사라지며, 해안 산책로는 최상 — 황금빛, 습기 없음.\n\n**겨울 (6~8월):** 8~17°C. 수영은 웻수트 마니아와 폴라 베어 플런지(매월 첫 일요일) 군중을 위한 것. 하지만 산책로는 한적하고, 카페는 아늑하며, 인근 호텔 요금은 절반.\n\n**봄 (9~11월):** 10월 말부터 수온 상승, 9~10월이 적기: 긴 낮, 절벽 길의 야생화, 적당한 인파. 부활절과 봄 경마 주말에는 인구 급증."
  },
  topThingsToDo: {
    ja: [
        { title: "\u30dc\u30f3\u30c0\u30a4\u304b\u3089\u30af\u30fc\u30b8\u30fc\u307e\u3067\u6b69\u304f", description: "\u30bf\u30de\u30e9\u30de\u3001\u30d6\u30ed\u30f3\u30c6\u3001\u30af\u30ed\u30d9\u30ea\u30fc\u3001\u30b4\u30fc\u30c9\u30f3\u30ba\u30fb\u30d9\u30a4\u3092\u901a\u308b6km\u306e\u5d16\u4e0a\u30a6\u30a9\u30fc\u30af\u306f\u3001\u9593\u9055\u3044\u306a\u304f\u30b7\u30c9\u30cb\u30fc\u3067\u6700\u9ad8\u306e\u4f53\u9a13\u3067\u3059\u3002\u7247\u90532\u20132.5\u6642\u9593\u3092\u898b\u8fbc\u307f\u3001\u65e9\u3081\u306b\u51fa\u767a\u3057\u3001\u30af\u30fc\u30b8\u30fc\u3067\u6cf3\u3044\u3067\u304b\u3089\u30d0\u30b9\u3067\u5e30\u308a\u307e\u3057\u3087\u3046\u3002" },
        { title: "\u30a2\u30a4\u30b9\u30d0\u30fc\u30b0\u30b9\u3067\u6cf3\u3050", description: "\u5357\u7aef\u306b\u3042\u308b\u8c61\u5fb4\u7684\u306a\u30aa\u30fc\u30b7\u30e3\u30f3\u30fb\u30d7\u30fc\u30eb\u3067\u3001\u30bf\u30b9\u30de\u30f3\u6d77\u306e\u6c34\u305d\u306e\u3082\u306e\u3067\u6e80\u305f\u3055\u308c\u3066\u3044\u307e\u3059\u3002\u5165\u5834\u306f$9 AUD\u3001\u7e41\u5fd9\u671f\u306f\u30aa\u30f3\u30e9\u30a4\u30f3\u4e88\u7d04\u5236\u3067\u3059\u3002\u6cf3\u304c\u306a\u304f\u3066\u3082\u3001\u5c55\u671b\u30c7\u30c3\u30ad\u3068\u30ec\u30b9\u30c8\u30e9\u30f3\u304c\u3042\u308b\u306e\u3067\u7acb\u3061\u5bc4\u308b\u4fa1\u5024\u304c\u3042\u308a\u307e\u3059\u3002" },
        { title: "\u30b5\u30fc\u30d5\u30a3\u30f3\u30ec\u30c3\u30b9\u30f3\u3092\u53d7\u3051\u308b", description: "\u30dc\u30f3\u30c0\u30a4\u306e\u30d3\u30fc\u30c1\u30d6\u30ec\u30a4\u30af\u306f\u672c\u5f53\u306b\u521d\u5fc3\u8005\u306b\u512a\u3057\u3044\u3067\u3059\u30022\u20133\u6642\u9593\u306e\u30b0\u30eb\u30fc\u30d7\u30ec\u30c3\u30b9\u30f3\u306f\u3001\u30dc\u30fc\u30c9\u3068\u30a6\u30a7\u30c3\u30c8\u30b9\u30fc\u30c4\u8fbc\u307f\u3067\u7d04$100\u2013$130 AUD\u3002\u5348\u524d\u306e\u67a0\u306a\u3089\u3001\u98a8\u304c\u5f37\u307e\u308b\u524d\u306e\u6700\u3082\u304d\u308c\u3044\u306a\u6ce2\u306b\u4e57\u308c\u307e\u3059\u3002" },
        { title: "\u65e5\u66dc\u3068\u706b\u66dc\u306e\u30de\u30fc\u30b1\u30c3\u30c8\u3092\u8997\u304f", description: "\u5317\u7aef\u306e\u30dc\u30f3\u30c0\u30a4\u30fb\u30de\u30fc\u30b1\u30c3\u30c8\u306f\u65e5\u66dc\u306e10\u6642\u201317\u6642\u3068\u706b\u66dc\uff0f\u6c34\u66dc\u306b\u958b\u50ac\u3055\u308c\u307e\u3059 \u2014 \u30b8\u30e5\u30a8\u30ea\u30fc\u3001\u30a2\u30fc\u30c8\u3001\u30f4\u30a3\u30f3\u30c6\u30fc\u30b8\u306e200\u4ee5\u4e0a\u306e\u5c4b\u53f0\u3002\u7a7a\u8179\u3067\u884c\u304d\u307e\u3057\u3087\u3046\u3002\u30d5\u30fc\u30c9\u30b3\u30fc\u30ca\u30fc\u3082\u9b45\u529b\u306e\u534a\u5206\u3067\u3059\u3002" },
        { title: "\u5317\u306e\u30d8\u30c3\u30c9\u30e9\u30f3\u30c9\u304b\u3089\u65e5\u306e\u51fa\u3092\u773a\u3081\u308b", description: "\u30db\u30ea\u30c7\u30fc\u30d1\u30fc\u30af\u3092\u904e\u304e\u3066\u3001\u5317\u7aef\u306e\u4e0a\u306e\u5c55\u671b\u53f0\u307e\u3067\u9053\u3092\u6b69\u3044\u3066\u767b\u308a\u307e\u3059\u3002\u590f\u306e\u591c\u660e\u3051\u306b\u306f\u4e09\u65e5\u6708\u5f62\u306e\u6d5c\u5168\u4f53\u304c\u30aa\u30ec\u30f3\u30b8\u306b\u8f1d\u304d\u3001\u80cc\u5f8c\u306b\u306fCBD\u306e\u30b9\u30ab\u30a4\u30e9\u30a4\u30f3\u304c\u5e83\u304c\u308a\u307e\u3059 \u2014 \u30dc\u30f3\u30c0\u30a4\u304c\u306a\u305c\u6709\u540d\u304b\u3092\u7269\u8a9e\u308b\u4e00\u679a\u3067\u3059\u3002" },
        { title: "\u30b5\u30a6\u30b9\u30fb\u30dc\u30f3\u30c0\u30a4\u306e\u6f6e\u3060\u307e\u308a\u3092\u8a2a\u308c\u308b", description: "\u6d77\u5cb8\u30a6\u30a9\u30fc\u30af\u3092\u5357\u307815\u5206\u305f\u3069\u308b\u3068\u3001\u30bf\u30de\u30e9\u30de\u306e\u6f6e\u3060\u307e\u308a\u304c\u3042\u308a\u307e\u3059 \u2014 \u3088\u308a\u5c0f\u3055\u304f\u9759\u304b\u3067\u3001\u5730\u5143\u306e\u4eba\u3060\u3051\u306e\u96f0\u56f2\u6c17\u3067\u3059\u3002\u305d\u306e\u5f8c\u30ad\u30aa\u30b9\u30af\u3067\u30b3\u30fc\u30d2\u30fc\u3092\u8cb7\u3046\u306e\u304c\u5b8c\u74a7\u3067\u3059\u3002" },
      ],
    zh: [
        { title: "\u4ece\u90a6\u8fea\u6b65\u884c\u5230\u5e93\u5409", description: "\u8fd9\u6761 6 \u516c\u91cc\u7684\u5d16\u9876\u6b65\u9053\u9014\u7ecf\u5854\u739b\u62c9\u739b\u3001\u5e03\u9f99\u8482\u3001\u514b\u6d1b\u592b\u5229\u548c\u6208\u767b\u6e7e\uff0c\u662f\u6089\u5c3c\u6700\u503c\u5f97\u505a\u7684\u4e00\u4ef6\u4e8b\uff0c\u6ca1\u6709\u4e4b\u4e00\u3002\u5355\u7a0b\u7559\u51fa 2\u20132.5 \u5c0f\u65f6\uff0c\u65e9\u70b9\u51fa\u53d1\uff0c\u6700\u540e\u5728\u5e93\u5409\u6536\u5c3e\uff0c\u6e38\u4e2a\u6cf3\u518d\u4e58\u5df4\u58eb\u56de\u5bb6\u3002" },
        { title: "\u5728\u51b0\u5c71\u6cf3\u6c60\u6e38\u6cf3", description: "\u4f4d\u4e8e\u5357\u7aef\u7684\u6807\u5fd7\u6027\u6d77\u6d0b\u6cf3\u6c60\uff0c\u7531\u5854\u65af\u66fc\u6d77\u7684\u6d77\u6c34\u76f4\u63a5\u6ce8\u5165\u3002\u95e8\u7968 $9 AUD\uff0c\u9ad8\u5cf0\u65f6\u6bb5\u9700\u5728\u7ebf\u9884\u8ba2\u3002\u5373\u4f7f\u4e0d\u4e0b\u6c34\uff0c\u89c2\u666f\u5e73\u53f0\u548c\u9910\u5385\u4e5f\u503c\u5f97\u4e00\u505c\u3002" },
        { title: "\u4e0a\u4e00\u5802\u51b2\u6d6a\u8bfe", description: "\u90a6\u8fea\u7684\u6d77\u6ee9\u6d6a\u70b9\u5bf9\u521d\u5b66\u8005\u786e\u5b9e\u53cb\u597d\u30022\u20133 \u5c0f\u65f6\u7684\u56e2\u4f53\u8bfe\u7a0b\u7ea6 $100\u2013130 AUD\uff0c\u542b\u51b2\u6d6a\u677f\u548c\u6f5c\u6c34\u670d\uff0c\u4e0a\u5348\u65f6\u6bb5\u80fd\u8d76\u5728\u8d77\u98ce\u524d\u9047\u5230\u6700\u5e72\u51c0\u7684\u6d6a\u3002" },
        { title: "\u901b\u901b\u5468\u65e5\u548c\u5468\u4e8c\u5e02\u96c6", description: "\u4f4d\u4e8e\u5317\u7aef\u7684\u90a6\u8fea\u5e02\u96c6\u5468\u65e5 10:00\u201317:00 \u5f00\u653e\uff0c\u5468\u4e8c\u548c\u5468\u4e09\u4e5f\u6709 \u2014 200 \u591a\u4e2a\u644a\u4f4d\uff0c\u552e\u5356\u9996\u9970\u3001\u827a\u672f\u54c1\u548c\u590d\u53e4\u7269\u4ef6\u3002\u7a7a\u7740\u809a\u5b50\u6765\uff0c\u7f8e\u98df\u5df7\u662f\u4e0d\u53ef\u9519\u8fc7\u7684\u4e00\u534a\u4e50\u8da3\u3002" },
        { title: "\u5728\u5317\u9762\u6d77\u5cac\u770b\u65e5\u51fa", description: "\u6cbf\u6b65\u9053\u7ecf\u8fc7\u5ea6\u5047\u516c\u56ed\uff0c\u8d70\u5230\u5317\u7aef\u4e0a\u65b9\u7684\u89c2\u666f\u70b9\u3002\u590f\u5b63\u9ece\u660e\u65f6\u5206\uff0c\u6574\u9053\u65b0\u6708\u5f62\u6d77\u6e7e\u6cdb\u7740\u6a59\u8272\uff0c\u8eab\u540e\u662f\u4e2d\u592e\u5546\u52a1\u533a\u7684\u5929\u9645\u7ebf \u2014 \u8fd9\u6b63\u662f\u90a6\u8fea\u95fb\u540d\u7684\u539f\u56e0\u3002" },
        { title: "\u53bb\u5357\u90a6\u8fea\u7684\u5ca9\u77f3\u6cf3\u6c60", description: "\u6cbf\u6d77\u5cb8\u6b65\u9053\u5411\u5357\u8d70 15 \u5206\u949f\uff0c\u5c31\u5230\u4e86\u5854\u739b\u62c9\u739b\u5ca9\u77f3\u6cf3\u6c60 \u2014 \u66f4\u5c0f\u3001\u66f4\u5b89\u9759\uff0c\u6ee1\u662f\u672c\u5730\u4eba\u7684\u6c14\u606f\u3002\u4e4b\u540e\u6765\u676f\u5c0f\u5356\u90e8\u7684\u5496\u5561\uff0c\u518d\u5408\u9002\u4e0d\u8fc7\u3002" },
      ],
    en: [
      { title: "Walk Bondi to Coogee", description: "The 6km clifftop walk past Tamarama, Bronte, Clovelly and Gordon's Bay is the single best thing to do in Sydney, full stop. Allow 2–2.5 hours one way, start early, and finish at Coogee for a swim and a tram-free bus home." },
      { title: "Swim at Icebergs", description: "The iconic ocean pool at the south end, filled by the Tasman itself. $9 AUD entry, booked online at peak times. Even if you don't swim, the viewing deck and the restaurant make it worth a stop." },
      { title: "Take a surf lesson", description: "Bondi's beach break is genuinely beginner-friendly. 2–3 hour group lessons run ~$100–130 AUD including board and wetsuit, morning slots catch the cleanest waves before the wind picks up." },
      { title: "Browse the Sunday & Tuesday markets", description: "The Bondi Markets on the north end run Sunday 10am–5pm and Tuesday/Wednesday — 200+ stalls of jewellery, art and vintage. Come hungry; the food alley is half the attraction." },
      { title: "Watch sunrise from the north headland", description: "Walk up the track past the holiday park to the lookout above the north end. At dawn in summer the whole crescent glows orange with the CBD skyline behind you — the photo that explains why Bondi is famous." },
      { title: "Do the South Bondi rock pools", description: "Follow the coastal walk 15 minutes south to the Tamarama rock pools — smaller, quieter, locals-only feel. Perfect with a coffee from the kiosk afterwards." },
    ],
    ko: [
      { title: "본다이~쿠지 산책", description: "타마라마, 브론티, 클로벌리, 고든스 베이를 지나는 6km 절벽 산책로는 시드니 최고의 활동입니다. 편도 2~2.5시간, 일찍 시작해서 쿠지에서 수영 후 집으로 버스." },
      { title: "아이스버그스 수영", description: "남쪽 끝의 상징적 오션 풀, 태즈먼 바다가 직접 채움. 입장 $9 AUD, 피크 시간 온라인 예약. 수영 안 해도 전망대와 레스토랑 가치 있음." },
      { title: "서핑 레슨", description: "본다이 비치는 초보자에게 진정으로 친화적. 2~3시간 그룹 레슨 ~$100~130 AUD(보드+웻수트 포함), 오전 슬롯이 바람 불기 전 가장 깨끗한 파도." },
      { title: "선데이·화요일 마켓 구경", description: "본다이 마켓은 북쪽 끝에서 일요일 오전 10시~오후 5시, 화/수요일도 운영 — 200+ 부스의 보석, 예술, 빈티지. 배고프게 오세요; 푸드 골목이 절반의 즐길거리." },
      { title: "북쪽 헤드랜드에서 일출 감상", description: "홀리데이 파크 지나 북쪽 끝 위 전망대까지 도보. 여름 새벽 전체 초승달 해변이 주황빛으로 빛나고 뒤엔 CBD 스카이라인 — 본다이가 왜 유명한지 설명하는 사진." },
      { title: "남본다이 바위 풀", description: "산책로를 남쪽 15분 따라가면 타마라마 바위 풀 — 더 작고 조용한 현지인 느낌. 이후 키오스크 커피와 완벽." },
    ],
  },
  proTips: {
    ja: [
        { tip: "\u8d64\u3068\u9ec4\u8272\u306e\u65d7\u306e\u9593\u3067\u6cf3\u3050", detail: "\u30dc\u30f3\u30c0\u30a4\u3067\u306f\u7d76\u5bfe\u306e\u6c7a\u307e\u308a\u3067\u3059 \u2014 \u3053\u3053\u3067\u306f\u96e2\u5cb8\u6d41\u304c\u5b9f\u969b\u306b\u3042\u308a\u3001\u72b6\u6cc1\u304c\u60aa\u5316\u3059\u308b\u3068\u30e9\u30a4\u30d5\u30ac\u30fc\u30c9\u304c\u533a\u57df\u3092\u9589\u9396\u3057\u307e\u3059\u3002\u4eba\u6df7\u307f\u3067\u306f\u306a\u304f\u65d7\u3092\u898b\u3066\u304f\u3060\u3055\u3044\u3002" },
        { tip: "\u5e30\u308a\u306f333\u756a\u3088\u308a380\u756a\u306e\u30d0\u30b9\u304c\u901f\u3044", detail: "CBD\u65b9\u9762\u306e333\u756a\u306f\u30e9\u30c3\u30b7\u30e5\u30a2\u30ef\u30fc\u3067\u52d5\u3051\u306a\u304f\u306a\u308a\u307e\u3059\u3002\u30dc\u30f3\u30c0\u30a4\u30fb\u30b8\u30e3\u30f3\u30af\u30b7\u30e7\u30f3\u99c5\u884c\u304d\u306e380\u756a\u306f\u3001\u5e73\u65e515\u6642\u4ee5\u964d\u306f\u307b\u307c\u3044\u3064\u3082\u901f\u3044\u3067\u3059\u3002" },
        { tip: "\u30d3\u30fc\u30c1\u306e\u30b7\u30e3\u30ef\u30fc\u306f4\u5206\u3067$2", detail: "\u786c\u8ca8\u304b\u30bf\u30c3\u30c1\u6c7a\u6e08\u3092\u7528\u610f\u3057\u307e\u3057\u3087\u3046 \u2014 \u66f4\u8863\u5ba4\u306f\u7121\u6599\u3067\u3059\u304c\u3001\u590f\u306f15\u5206\u4ee5\u4e0a\u4e26\u3073\u307e\u3059\u3002\u30d3\u30fc\u30c1\u3067\u3055\u3063\u3068\u6d41\u305b\u3070\u6642\u9593\u306e\u7bc0\u7d04\u306b\u306a\u308a\u307e\u3059\u3002" },
        { tip: "\u30ad\u30aa\u30b9\u30af\u306e\u4fa1\u683c\u306f\u624b\u9803\u3001\u30ec\u30b9\u30c8\u30e9\u30f3\u306f\u305d\u306e\u500d", detail: "\u5317\u7aef\u306e\u30dc\u30f3\u30c0\u30a4\u30fb\u30ad\u30aa\u30b9\u30af\u306f$9 AUD\u306e\u30d0\u30fc\u30ac\u30fc\u3068\u7d20\u6674\u3089\u3057\u3044\u30b3\u30fc\u30d2\u30fc\u3092\u51fa\u3057\u3066\u3044\u307e\u3059\u3002\u30d7\u30ed\u30e0\u30ca\u30fc\u30c9\u306e\u30ec\u30b9\u30c8\u30e9\u30f3\u306f\u7d20\u6575\u3067\u3059\u304c\u3001\u30e1\u30a4\u30f3\u306f$25 AUD\u4ee5\u4e0a\u3092\u898b\u8fbc\u3093\u3067\u304f\u3060\u3055\u3044" },
      ],
    zh: [
        { tip: "\u5728\u7ea2\u9ec4\u65d7\u4e4b\u95f4\u6e38\u6cf3", detail: "\u5728\u90a6\u8fea\u6ca1\u5f97\u5546\u91cf \u2014 \u8fd9\u91cc\u7684\u79bb\u5cb8\u6d41\u662f\u771f\u7684\uff0c\u60c5\u51b5\u4e00\u53d8\u6551\u751f\u5458\u5c31\u4f1a\u5c01\u95ed\u90e8\u5206\u533a\u57df\u3002\u770b\u65d7\u5b50\uff0c\u522b\u968f\u7740\u4eba\u6f6e\u8d70\u3002" },
        { tip: "\u56de\u7a0b\u5750 380 \u8def\u5df4\u58eb\u6bd4 333 \u8def\u66f4\u5feb", detail: "\u5f00\u5f80\u4e2d\u592e\u5546\u52a1\u533a\u7684 333 \u8def\u4f1a\u5835\u5728\u9ad8\u5cf0\u65f6\u6bb5\uff1b\u5de5\u4f5c\u65e5\u4e0b\u5348 3 \u70b9\u4ee5\u540e\uff0c\u5f00\u5f80\u90a6\u8fea\u67a2\u7ebd\u7ad9\u7684 380 \u8def\u51e0\u4e4e\u603b\u662f\u66f4\u5feb\u3002" },
        { tip: "\u6c99\u6ee9\u4e0a\u7684\u6dcb\u6d74 4 \u5206\u949f $2 AUD", detail: "\u5e26\u786c\u5e01\u6216\u7528\u62cd\u5361\u652f\u4ed8 \u2014 \u66f4\u8863\u5ba4\u514d\u8d39\uff0c\u4f46\u590f\u5b63\u6392\u961f\u5e38\u8d85\u8fc7 15 \u5206\u949f\u3002\u5728\u6c99\u6ee9\u4e0a\u5feb\u901f\u51b2\u4e00\u4e0b\u66f4\u7701\u65f6\u95f4\u3002" },
        { tip: "\u5c0f\u5356\u90e8\u4ef7\u683c\u516c\u9053\uff0c\u9910\u5385\u8981\u8d35\u4e00\u500d", detail: "\u5317\u7aef\u7684\u90a6\u8fea\u5c0f\u5356\u90e8\u6709 $9 AUD \u7684\u6c49\u5821\u548c\u5f88\u68d2\u7684\u5496\u5561\u3002\u6ee8\u6d77\u6b65\u9053\u4e0a\u7684\u9910\u5385\u5f88\u4e0d\u9519\uff0c\u4f46\u4e3b\u83dc\u8981 $25 AUD \u4ee5\u4e0a\u3002" },
      ],
    en: [
      { tip: "Swim between the red and yellow flags", detail: "Non-negotiable at Bondi — the rips here are real and lifeguards close sections when conditions turn. Watch the flags, not the crowd." },
      { tip: "Bus 380 on the way back beats 333", detail: "The 333 into the CBD gets stuck in rush hour; the 380 to Bondi Junction train is almost always faster after 3pm on weekdays." },
      { tip: "Showers on the sand cost $2 for 4 minutes", detail: "Bring coins or tap — change rooms are free but the queues in summer are 15+ minutes. A quick rinse on the beach saves time." },
      { tip: "Kiosk prices are fair, restaurants double them", detail: "The Bondi kiosk at the north end does a $9 burger and great coffee. The promenade restaurants are lovely but expect $25+ mains." },
    ],
    ko: [
      { tip: "빨간색과 노란색 깃발 사이에서 수영", detail: "본다이에서는 협상 불가 — 여기 이안류는 실제이고, 구조원은 조건이 나빠지면 구간을 폐쇄합니다. 인파가 아니라 깃발을 보세요." },
      { tip: "돌아올 땐 380번이 333번보다 낫다", detail: "333번은 CBD 진입 시 퇴근 정체에 막힘; 평일 오후 3시 이후엔 본다이 정션행 380번이 거의 항상 빠름." },
      { tip: "모래 위 샤워는 4분에 $2", detail: "동전 또는 태핑 준비 — 탈의실은 무료지만 여름엔 15분+ 대기. 해변에서 빠르게 헹구는 게 시간 절약." },
      { tip: "키오스크 가격은 합리적, 레스토랑은 두 배", detail: "북쪽 끝 본다이 키오스크는 $9 버거와 훌륭한 커피. 산책로 레스토랑은 좋지만 메인 $25+ 예상." },
    ],
  },
  attractions: [
    {
      name: { en: "Icebergs Pool", ja: "アイスバーグス・プール", zh: "冰山泳池", ko: "아이스버그스 풀" },
      blurb: {
        en: "The famous heritage ocean pool at Bondi's south end, built into the rocks and filled by wave action. $9 AUD for adults, open daily except Christmas. The adjacent restaurant and viewing terrace are prime people-watching.", ja: "ボンダイ南端にある有名なヘリテージ・オーシャン・プールで、岩場に造られ波の力で水が入れ替わります。大人$9 AUD、クリスマスを除き毎日営業。隣接するレストランと展望テラスは人ウォッチングの特等席です。", zh: "位于邦迪南端的著名遗产海洋泳池，依岩石而建，靠海浪注水。成人$9 AUD，除圣诞节外每日开放。相邻的餐厅和观景露台是观察来往行人的绝佳位置。",
        ko: "본다이 남쪽 끝, 바위에 지어져 파도로 채워지는 유명한 헤리티지 오션 풀. 성인 $9 AUD, 크리스마스 제외 매일 운영. 인접 레스토랑과 전망 테라스는 구경의 명당.",
      },
      time: { en: "1–2 hrs", ja: "1〜2時間", zh: "1–2小时", ko: "1~2시간" },
      cost: { en: "$9 AUD adults, $5 children (some days free for locals)", ja: "大人$9 AUD、子供$5(一部の日は地元住民無料)", zh: "成人$9 AUD，儿童$5(部分日期本地居民免费)", ko: "성인 $9 AUD, 어린이 $5 (일부 날 지역민 무료)" },
    },
    {
      name: { en: "Bondi to Coogee Coastal Walk", ja: "Bondi to Coogee Coastal Walk", zh: "Bondi to Coogee Coastal Walk", ko: "Bondi to Coogee Coastal Walk" },
      blurb: {
        en: "6km of clifftop path linking five beaches and a dozen lookouts. Start at the south end of Bondi past Icebergs. Best done early morning with the sun behind you.", ja: "5つのビーチと十数の展望台を結ぶ6kmの崖上ルート。アイスバーグスの先、ボンダイ南端からスタート。太陽を背にした早朝が最高です。", zh: "连接五片海滩和十余处观景台的6公里崖顶步道。从邦迪南端、冰山泳池前方开始。清晨背对阳光而行最佳。",
        ko: "5개 해변과 수십 개 전망대를 잇는 6km 절벽 길. 아이스버그스 지나 본다이 남쪽 끝에서 시작. 해를 등지고 하는 이른 아침이 최고.",
      },
      time: { en: "2–2.5 hrs one way", ja: "片道2〜2.5時間", zh: "单程2〜2.5小时", ko: "편도 2~2.5시간" },
      cost: { en: "Free", ja: "無料", zh: "免费", ko: "무료" },
    },
    {
      name: { en: "Bondi Pavilion", ja: "ボンダイ・パビリオン", zh: "邦迪亭阁", ko: "본다이 파빌리온" },
      blurb: {
        en: "The 1929 art-deco community hub behind the beach: café, gallery, theatre, change rooms, and the famous blue-and-green bathing boxes on its roof terrace steps.", ja: "ビーチ後方にある1929年築アールデコ様式のコミュニティ拠点:カフェ、ギャラリー、劇場、更衣室、そして屋上テラスの階段にある有名な青緑色の海水浴用ボックス。", zh: "海滩后方1929年建成的装饰艺术风格社区中心:咖啡馆、画廊、剧院、更衣室，以及屋顶露台台阶上著名的蓝绿色更衣间。",
        ko: "해변 뒤 1929년 아르데코 커뮤니티 허브: 카페, 갤러리, 극장, 탈의실, 그리고 옥상 테라스 계단의 유명한 청록색 화장실 부스.",
      },
      time: { en: "30–60 mins", ja: "30〜60分", zh: "30〜60分钟", ko: "30~60분" },
      cost: { en: "Free (café and gallery donations)", ja: "無料(カフェとギャラリーへの寄付)", zh: "免费(咖啡馆与画廊接受捐赠)", ko: "무료 (카페와 갤러리 후원금)" },
    },
  ],
};

export default bondiBeach;
