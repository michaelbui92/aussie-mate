import type { Destination } from "./types.ts";

export const kiama: Destination = {
  slug: "kiama",
  name: { en: "Kiama", ja: "キアマ", zh: "基亚马", ko: "키아마" },
  tagline: { en: "The world's most powerful blowhole & a laid-back south coast town", ja: "世界で最も強力なブローホールと、のんびりしたサウス・コーストの町", zh: "世界上最强劲的海蚀喷水洞，与悠闲的南海岸小镇", ko: "세계에서 가장 강력한 블로우홀과 한가로운 사우스 코스트 타운" },
  // The Kiama Blowhole erupting — Wikimedia Commons (CC BY-SA), January 2025
  heroImg: "/images/kiama_blowhole.jpg",
  cardImg: "/images/kiama_blowhole.jpg",
  accentColor: "bg-teal-500",
  region: "South Coast, NSW",
  lastUpdated: "2026-10-15",
  tripLength: "day",
  description: {
    en: "A 2-hour train ride or drive southwest of Sydney, Kiama is the south coast's best day trip: the famous Blowhole — which can erupt 25 metres into the air when the swell is right — plus a lighthouse headland, a patrolled beach, a farmers market, and one of NSW's great short coastal walks to Jamberoo. The town itself is relaxed and genuinely pretty, all sandstone cottages and sea views, with fish-and-chips on the harbour jetty as the official postcard ending.", ja: "シドニーから南西へ電車または車で2時間。キアマはサウス・コースト随一の日帰り旅行先です。波が合えば25メートルまで噴き上がる有名なブローホール、灯台のあるヘッドランド、監視員付きのビーチ、ファーマーズマーケット、そしてジャンブルーへと続くNSW屈指の短い海岸ウォーク。町自体はのんびりとして本当に美しく、砂岩造りのコテージと海の眺めが並び、港の桟橋で食べるフィッシュ・アンド・チップスが公式の絵はがきのような締めくくりです。", zh: "从悉尼向西南乘火车或驾车2小时，基亚马是南海岸最棒的日间旅行地:著名的海蚀喷水洞(海浪合适时可喷至25米高)、灯塔海岬、有救生员巡逻的海滩、农夫市集，以及通往詹伯鲁的新南威尔士州顶级短途海岸步道。小镇本身悠闲而真正美丽，满是砂岩小屋与海景，在港口栈桥上吃炸鱼薯条便是官方明信片式的结尾。",
    ko: "시드니에서 남서쪽으로 기차 2시간 또는 운전, 키아마는 사우스 코스트 최고의 당일 여행지: 파도가 맞으면 25미터까지 치솟는 유명한 블로우홀, 등대 헤드랜드, 순찰 해변, 파머스 마켓, 그리고 잼브루오까지 NSW 최고의 짧은 해안 산책로. 타운 자체는 한가롭고 정말 예쁘고, 사암 코티지와 바다 전망에, 항구 제트티에서의 피쉬앤칩스가 공식적인 엽서 같은 마무리."
  },
  highlights: [
    { en: "The Kiama Blowhole", ja: "キアマ・ブローホール", zh: "基亚马海蚀喷水洞", ko: "키아마 블로우홀", icon: "swim" },
    { en: "Kiama Light & headland walk", ja: "キアマ灯台＆ヘッドランド・ウォーク", zh: "基亚马灯塔与海岬步道", ko: "키아마 등대 & 헤드랜드 산책", icon: "museum" },
    { en: "Kitty's Beach swimming", ja: "キティーズ・ビーチで泳ぐ", zh: "基蒂海滩游泳", ko: "키디스 비치 수영", icon: "swim" },
    { en: "Minnamurra Falls rainforest", ja: "ミナムラ・フォールズの熱帯雨林", zh: "米纳马拉瀑布雨林", ko: "민너머라 폭포 열대우림", icon: "hiking" },
  ],
  bestTime: { en: "Year-round; after big swell for blowhole drama", ja: "通年;ブローホールの迫力は大波の後に", zh: "全年;想看喷水洞的壮观场面，宜在大浪之后", ko: "연중; 블로우홀의 장관은 파도 큰 뒤" },
  gettingThere: { en: "Direct train from Central (~2hrs, South Coast line) or drive via M1/Hume (~2hrs).", ja: "セントラルから直通電車(約2時間、South Coast Line)、またはM1/ヒューム経由の車で約2時間。", zh: "从中央车站乘直达火车(约2小时，South Coast Line)，或经M1/休姆高速自驾(约2小时)。", ko: "센트럴에서 직행 기차(~2시간, South Coast Line) 또는 M1/흄 운전(~2시간)." },
  suggestedDays: { en: "Full day trip, or a relaxed weekend", ja: "日帰り一日、またはゆったりした週末", zh: "一日游，或悠闲的周末", ko: "당일 하루, 또는 여유로운 주말" },
  howToGetThere: {
    en: "**By train:** Kiama is the terminus of the electrified South Coast line — direct trains from Central run hourly (~2 hours, $18–20 AUD Opal off-peak). The station is a 10-minute walk from the blowhole. This is the easiest way: no driving, and the last 30 minutes of the trip hugs the coastline.\n\n**By car:** Take the M1 (Princes Motorway) south via Helensburgh, then the Old Hume Highway or M1 to Kiama. ~2 hours from Sydney, 120km. Exit at Kiama and follow signs to Blowhole Point — free parking at the headland car park and the foreshore carparks, though the blowhole lot fills on summer weekends.\n\n**As part of a tour:** Day tours from Sydney combine Kiama with the Nan Tien Temple in Wollongong (~$150–190 AUD). Good if you want the blowhole plus the Southern Highlands on one sweep, but independent trains are cheaper.\n\n**On foot/cycle in town:** Everything central — blowhole, lighthouse, library, jetty, shops — is walkable in 15 minutes. The Bombo headland and the coastal walks need a car or a solid bike.", ja: "**電車:** キアマはSouth Coast Lineの終点——セントラルからの直通電車が毎時運行(約2時間、オフピークのOpalで$18〜20 AUD)。駅からブローホールまで徒歩10分。これが最も簡単な方法です:運転不要で、旅の最後の30分は海岸線に沿って走ります。\\n\\n**車:** M1(プリンシズ・モーターウェイ)をヘレンボロー経由で南下し、旧ヒューム・ハイウェイまたはM1でキアマへ。シドニーから約2時間、120km。キアマで降り、ブローホール・ポイントの標識に従ってください——ヘッドランドの駐車場と海岸の駐車場は無料ですが、夏の週末はブローホールの駐車場が満車になります。\\n\\n**ツアーの一部として:** シドニー発の日帰りツアーはウロンゴンの南天寺とキアマを組み合わせます(約$150〜190 AUD)。ブローホールとサザン・ハイランズを一度に回りたい人には良いですが、電車で自分で行く方が安くつきます。\\n\\n**町中の徒歩/自転車:** 中心部のすべて——ブローホール、灯台、図書館、桟橋、商店——は徒歩15分圏内。ボンボ・ヘッドランドと海岸ウォークには車かしっかりした自転車が必要です。", zh: "**乘火车:** 基亚马是南海岸电气化线路的终点站——从中央车站有直达火车，每小时一班(约2小时，非高峰Opal$18〜20 AUD)。车站到喷水洞步行10分钟。这是最方便的方式:无需驾车，旅程最后30分钟紧贴海岸线行驶。\\n\\n**自驾:** 经赫伦斯堡沿M1(王子高速公路)南下，再走旧休姆公路或M1抵达基亚马。距悉尼约2小时，120公里。在基亚马下高速，循喷水洞角标志前往——海岬停车场和滨海停车场免费，但夏季周末喷水洞停车场会满位。\\n\\n**作为旅行团的一部分:** 悉尼出发的一日游会把基亚马与卧龙岗的南天寺结合起来(约$150〜190 AUD)。想一次看遍喷水洞和南部高地的话不错，但自行乘火车更省钱。\\n\\n**镇内步行/骑行:** 中心区的一切——喷水洞、灯塔、图书馆、栈桥、商店——步行15分钟内皆可达。邦博海岬和海岸步道则需要汽车或结实的自行车。",
    ko: "**기차:** 키아마는 South Coast Line의 종점 — 센트럴에서 직행 기차가 매시(~2시간, 피크 외 $18~20 AUD 오팔). 역에서 블로우홀까지 도보 10분. 가장 쉬운 방법: 운전 불필요, 여행 마지막 30분은 해안을 따라감.\n\n**자동차:** M1(프린세스 모터웨이)로 헬렌스버그 지나 구 흄 하이웨이 또는 M1로 키아마. 시드니에서 ~2시간, 120km. 키아마에서 빠져 블로우홀 포인트 표지 따라가면 — 헤드랜드 주차장과 해안 주차장은 무료지만 여름 주말엔 블로우홀 주차장 만차.\n**투어 일부로:** 시드니발 데이가이드는 울렁공의 난전 사원과 키아마를 결합(~$150~190 AUD). 블로우홀과 사우스던 하일랜즈를 한 번에 원하면 좋지만, 기차로 자유롭게 가는 게 더 쌉니다.\n**도보/자전거:** 중심부 모든 것 — 블로우홀, 등대, 도서관, 제트티, 상점 — 15분 안에 도보 가능. 봄보 헤드랜드와 해안 산책로는 차나 탄탄한 자전거 필요."
  },
  bestTimeDetailed: {
    en: "**Any season with a south-southeast swell (check Surf Life Saving forecasts):** The blowhole needs wave energy — calm days produce a dribble, a 2-metre swell produces a 25-metre column and a wet camera. Early morning after a big overnight swell is the money shot.\n\n**Summer (Dec–Feb):** Beach season. Kitty's Beach and Collins Beach are patrolled, the foreshore is alive, and the Blowhole Point café does good ice cream. Add the Tuesday farmers market. Weekends are busy with day-trippers; weekdays feel like a real town.\n\n**Autumn (Mar–May):** The locals' favourite: warm water lingering, humpback whales migrating past the headland (May–July, often visible from Blowhole Point), and the coastal walk colours turning.\n\n**Winter (Jun–Aug):** 8–16°C and grey-blue moody — which is exactly right for the blowhole. Whale watching peaks, the town is quiet, and pub fireplaces get their moment.\n\n**Spring (Sep–Nov):** Wildflowers on Bombo headland, warming water, and the Easter weekend food festival draws a big crowd.", ja: "**南南東のうねりがある時期ならいつでも(サーフ・ライフセービングの予報を確認):** ブローホールには波のエネルギーが必要です——穏やかな日はちょろちょろとしか噴きませんが、2メートルのうねりなら25メートルの水柱と濡れたカメラをもたらします。夜に大きなうねりが入った後の早朝が決定的な一枚。\\n\\n**夏 (12〜2月):** ビーチの季節。キティーズ・ビーチとコリンズ・ビーチは監視員付き、海岸は活気づき、ブローホール・ポイントのカフェのアイスクリームが美味。火曜日のファーマーズマーケットも。週末は日帰り客で賑わい、平日は本当の町の表情に。\\n\\n**秋 (3〜5月):** 地元の人の一番のお気に入り:暖かさの残る海、ヘッドランド沖を回遊するザトウクジラ(5〜7月、ブローホール・ポイントからよく見える)、海岸ウォークの色づき。\\n\\n**冬 (6〜8月):** 8〜16°Cの灰青色のムード——ブローホールにはまさに打ってつけ。ホエールウォッチングは最盛期、町は静か、パブの暖炉が主役の季節。\\n\\n**春 (9〜11月):** ボンボ・ヘッドランドの野花、水温の上昇、イースター週末のフードフェスティバルは大勢の人出。", zh: "**南南东方向涌浪出现的任何季节(请查看冲浪救生协会的预报):** 喷水洞需要海浪能量——风平浪静的日子只冒出一股细流，2米涌浪则造就25米高的水柱和湿透的相机。夜间大浪后的清晨是出大片的时机。\\n\\n**夏季 (12〜2月):** 海滩季节。基蒂海滩和柯林斯海滩有救生员巡逻，海滨生机勃勃，喷水洞角的咖啡馆冰淇淋不错。外加周二农夫市集。周末游客众多，平日则有真正小镇的气息。\\n\\n**秋季 (3〜5月):** 本地人的最爱:海水余温尚存，座头鲸从海岬外迁徙经过(5〜7月，常可从喷水洞角望见)，海岸步道色彩渐变。\\n\\n**冬季 (6〜8月):** 8〜16°C，灰蓝色的忧郁氛围——正适合喷水洞。观鲸进入高峰，小镇安静，酒吧壁炉迎来高光时刻。\\n\\n**春季 (9〜11月):** 邦博海岬野花盛开，水温回暖，复活节周末美食节引来大批人潮。",
    ko: "**남남동 파도가 있는 모든 계절 (서프 라이프 세이빙 예보 확인):** 블로우홀은 파도 에너지 필요 — 잔잔한 날은 조금 뿜고, 2미터 스웰은 25미터 기둥과 젖은 카메라를 만듦. 큰 밤 파도 뒤 이른 아침이 결정적 사진.\n\n**여름 (12~2월):** 해변 계절. 키디스 비치와 콜린스 비치는 순찰되고, 해안은 생기가 돌고, 블로우홀 포인트 카페의 아이스크림이 좋음. 화요일 파머스 마켓 추가. 주말은 당일 방문객으로 붐비고, 평일은 진짜 마을 느낌.\n\n**가을 (3~5월):** 현지인 최애: 남은 바닷물 온도, 혹등고래가 헤드랜드 앞 통과(5~7월, 블로우홀 포인트에서 자주 목격), 해안 산책로의 단풍.\n\n**겨울 (6~8월):** 8~16°C의 회청색 무드 — 블로우홀에 딱 맞음. 고래 관측 절정, 마을은 고요, 펍 벽난로의 순간.\n\n**봄 (9~11월):** 봄보 헤드랜드의 야생화, 오르는 수온, 부활절 주말 푸드 페스티벌은 큰 인파."
  },
  topThingsToDo: {
    ja: [
        { title: "\u30d6\u30ed\u30fc\u30db\u30fc\u30eb\u306e\u5674\u304d\u4e0a\u304c\u308a\u3092\u898b\u308b", description: "\u30d6\u30ed\u30fc\u30db\u30fc\u30eb\u30fb\u30dd\u30a4\u30f3\u30c8\u306e\u5c55\u671b\u53f0\u306f\u7121\u6599\u3067\u3044\u3064\u3082\u898b\u5fdc\u3048\u304c\u3042\u308a\u307e\u3059\u304c\u3001\u307e\u305a\u3046\u306d\u308a\u306e\u4e88\u5831\u3092\u78ba\u8a8d\u3057\u307e\u3057\u3087\u3046 \u2014 \u5468\u671f6\u20138\u79d2\u306e\u5357\u304b\u3089\u306e\u3046\u306d\u308a\u304c\u5c4a\u3044\u30661\u6642\u9593\u5f8c\u306b\u306f\u300125m\u306e\u672c\u683c\u7684\u306a\u5674\u304d\u4e0a\u304c\u308a\u304c\u898b\u3089\u308c\u3001\u6c34\u3057\u3076\u304d\u3092\u6d74\u3073\u308b\u3053\u3068\u306f\u9593\u9055\u3044\u3042\u308a\u307e\u305b\u3093\u3002\u30d8\u30c3\u30c9\u30e9\u30f3\u30c9\u306e\u30d4\u30af\u30cb\u30c3\u30af\u30a8\u30ea\u30a2\u306f\u773a\u3081\u306e\u826f\u3044\u663c\u98df\u30b9\u30dd\u30c3\u30c8\u3067\u3059\u3002" },
        { title: "\u30ad\u30a2\u30de\u6d77\u5cb8\u30c8\u30e9\u30c3\u30af\u3092\u30b8\u30e3\u30f3\u30d6\u30eb\u30fc\u307e\u3067\u6b69\u304f", description: "Sea Cliff Bridge\u98a8\u306e\u30c8\u30e9\u30c3\u30af\uff08\u30ad\u30a2\u30de\u6d77\u5cb8\u30a6\u30a9\u30fc\u30af\u306e\u4e00\u90e8\uff09\u306e\u30df\u30ca\u30e0\u30e9\u304b\u3089\u30dc\u30f3\u30dc\u307e\u3067\u306e\u533a\u9593\u306f\u3001\u3088\u304f\u6574\u5099\u3055\u308c\u305f\u30b7\u30f3\u30b0\u30eb\u30c8\u30e9\u30c3\u30af\u3067\u30017.5km\u306b\u308f\u305f\u308a\u30d8\u30c3\u30c9\u30e9\u30f3\u30c9\u3001\u5c55\u671b\u53f0\u3001\u5c0f\u3055\u306a\u30d3\u30fc\u30c1\u304c\u7d9a\u304d\u307e\u3059\u3002\u3044\u3061\u3070\u3093\u826f\u3044\u306e\u306f\u30dc\u30f3\u30dc\u3067\u59cb\u3081\u3001\u30df\u30ca\u30e0\u30e9\u30fb\u30d5\u30a9\u30fc\u30eb\u30ba\u3067\u7d42\u3048\u308b\u5f62\u3067\u3059\u3002" },
        { title: "\u30ad\u30a2\u30de\u706f\u53f0\u3078\u767b\u308b", description: "\u30d6\u30ed\u30fc\u30db\u30fc\u30eb\u30fb\u30dd\u30a4\u30f3\u30c8\u306b\u3042\u308b1887\u5e74\u7bc9\u306e\u706f\u53f0\u306f\u5185\u90e8\u304c\u958b\u653e\u3055\u308c\u3066\u3044\u307e\u305b\u3093\u304c\u3001\u305d\u306e\u5468\u308a\u306e\u30d8\u30c3\u30c9\u30e9\u30f3\u30c9\u306e\u5468\u56de\u8def\u306f30\u5206\u306e\u7f8e\u3057\u3044\u30eb\u30fc\u30d7\u3067\u3001\u30d6\u30ed\u30fc\u30db\u30fc\u30eb\u3001\u30db\u30a8\u30fc\u30eb\u30a6\u30a9\u30c3\u30c1\u30f3\u30b0\u5c55\u671b\u53f0\u3001\u305d\u3057\u3066\u753a\u3067\u6700\u9ad8\u306e\u5915\u65e5\u306e\u89d2\u5ea6\u3092\u697d\u3057\u3081\u307e\u3059\u3002" },
        { title: "\u685f\u6a4b\u3067\u30d5\u30a3\u30c3\u30b7\u30e5\u30fb\u30a2\u30f3\u30c9\u30fb\u30c1\u30c3\u30d7\u30b9", description: "\u30d3\u30fc\u30c1\u306e\u5357\u7aef\u306b\u3042\u308b\u30ad\u30a2\u30de\u6e2f\u306e\u685f\u6a4b\uff1a\u30ad\u30aa\u30b9\u30af\u3067\u30c6\u30a4\u30af\u30a2\u30a6\u30c8\u3092\u8cb7\u3044\u3001\u677f\u306e\u4e0a\u306b\u5ea7\u3063\u3066\u30a8\u30d3\u6f01\u8239\u3092\u773a\u3081\u307e\u3059\u30021\u4eba$15 AUD\u672a\u6e80\u3067\u3001\u672c\u7269\u306e\u30b5\u30a6\u30b9\u30fb\u30b3\u30fc\u30b9\u30c8\u306e\u5100\u5f0f\u3067\u3059\u3002" },
        { title: "\u30ad\u30c6\u30a3\u30fc\u30ba\u30fb\u30d3\u30fc\u30c1\u3067\u6cf3\u3050", description: "\u30d6\u30ed\u30fc\u30db\u30fc\u30eb\u304b\u3089\u5357\u30785\u5206\u306e\u3001\u76e3\u8996\u54e1\u306e\u3044\u308b\u5b88\u3089\u308c\u305f\u30d3\u30fc\u30c1\u3067\u3001\u5e72\u6f6e\u6642\u306b\u306f\u81ea\u7136\u306e\u6f6e\u3060\u307e\u308a\u304c\u73fe\u308c\u307e\u3059 \u2014 \u30dc\u30f3\u30c0\u30a4\u3088\u308a\u7a4f\u3084\u304b\u3067\u6e05\u6f54\u306a\u5370\u8c61\u3067\u3059\u3002\u96a3\u306e\u30ea\u30c8\u30eb\u30fb\u30d6\u30ed\u30fc\u30db\u30fc\u30eb\u306f\u3088\u308a\u9759\u304b\u306a\u7b2c\u4e8c\u5e55\u3067\u3059\u3002" },
        { title: "\u30df\u30ca\u30e0\u30e9\u71b1\u5e2f\u96e8\u6797\u306e\u30a6\u30a9\u30fc\u30af\u3092\u697d\u3057\u3080", description: "\u5317\u307815\u5206\u3001\u3053\u306e\u5c0f\u3055\u306a\u4e9c\u71b1\u5e2f\u96e8\u6797\u306e\u30a6\u30a9\u30fc\u30af\uff0845\u201360\u5206\u3001\u6728\u9053\uff09\u306f\u30df\u30ca\u30e0\u30e9\u30fb\u30d5\u30a9\u30fc\u30eb\u30ba\u3067\u7d42\u308f\u308a\u307e\u3059 \u2014 \u6f6e\u98a8\u306b\u5bfe\u3059\u308b\u3001\u6dbc\u3057\u304f\u30b7\u30c0\u306e\u8302\u308b\u5bfe\u6bd4\u3067\u3001\u5165\u5834\u306f\u7121\u6599\u3067\u3059\u3002" },
      ],
    zh: [
        { title: "\u770b\u55b7\u6c34\u6d1e\u55b7\u53d1", description: "\u55b7\u6c34\u6d1e\u89d2\u7684\u89c2\u666f\u53f0\u514d\u8d39\u4e14\u603b\u662f\u4ee4\u4eba\u8d5e\u53f9\uff0c\u4f46\u5148\u67e5\u4e00\u4e0b\u6d8c\u6d6a\u9884\u62a5 \u2014 6\u20138 \u79d2\u7684\u5357\u5411\u6d8c\u6d6a\u5230\u6765\u4e00\u5c0f\u65f6\u540e\uff0c\u4f60\u4f1a\u770b\u5230\u5b8c\u6574 25 \u7c73\u7684\u55b7\u53d1\uff0c\u800c\u4e14\u4e00\u5b9a\u4f1a\u88ab\u6c34\u82b1\u6e85\u6e7f\u3002\u6d77\u5cac\u4e0a\u7684\u91ce\u9910\u533a\u662f\u8fb9\u770b\u666f\u8fb9\u5403\u5348\u9910\u7684\u597d\u5730\u65b9\u3002" },
        { title: "\u8d70\u57fa\u4e9a\u9a6c\u6d77\u5cb8\u6b65\u9053\u5230\u8a79\u4f2f\u9c81", description: "\u8fd9\u6bb5Sea Cliff Bridge\u5f0f\u7684\u6b65\u9053\u4ece\u7c73\u7eb3\u9a6c\u62c9\u5230\u90a6\u535a\uff0c\u5c5e\u57fa\u4e9a\u9a6c\u6d77\u5cb8\u6b65\u9053\u7684\u4e00\u90e8\u5206\uff0c\u5168\u957f 7.5 \u516c\u91cc\uff0c\u7a7f\u8fc7\u6d77\u5cac\u3001\u89c2\u666f\u70b9\u548c\u5c0f\u7247\u6d77\u6ee9\uff0c\u8def\u9762\u662f\u4fee\u6574\u826f\u597d\u7684\u5355\u884c\u5c0f\u9053\u3002\u4ece\u90a6\u535a\u51fa\u53d1\u3001\u5230\u7c73\u7eb3\u9a6c\u62c9\u7011\u5e03\u7ed3\u675f\uff0c\u662f\u6700\u4f73\u7684\u8d70\u6cd5\u3002" },
        { title: "\u767b\u4e0a\u57fa\u4e9a\u9a6c\u706f\u5854", description: "\u55b7\u6c34\u6d1e\u89d2\u4e0a 1887 \u5e74\u5efa\u7684\u706f\u5854\u5185\u90e8\u4e0d\u5bf9\u5916\u5f00\u653e\uff0c\u4f46\u7ed5\u5b83\u4e00\u5708\u7684\u6d77\u5cac\u73af\u7ebf\u5f88\u7f8e\uff0c30 \u5206\u949f\u5c31\u80fd\u8d70\u5b8c\uff0c\u6cbf\u9014\u6709\u55b7\u6c34\u6d1e\u3001\u89c2\u9cb8\u53f0\uff0c\u8fd8\u80fd\u627e\u5230\u57ce\u91cc\u6700\u4f73\u7684\u65e5\u843d\u89d2\u5ea6\u3002" },
        { title: "\u5728\u6808\u6865\u4e0a\u5403\u70b8\u9c7c\u85af\u6761", description: "\u6d77\u6ee9\u5357\u7aef\u7684\u57fa\u4e9a\u9a6c\u6e2f\u6808\u6865\uff1a\u4ece\u5c0f\u5356\u90e8\u4e70\u4efd\u5916\u5356\uff0c\u5750\u5728\u6728\u677f\u4e0a\uff0c\u770b\u6355\u867e\u8239\u8fdb\u51fa\u3002\u4eba\u5747\u4e0d\u5230 $15 AUD\uff0c\u662f\u5730\u9053\u7684\u5357\u6d77\u5cb8\u4eea\u5f0f\u3002" },
        { title: "\u5728\u57fa\u8482\u6d77\u6ee9\u6e38\u6cf3", description: "\u4e00\u5904\u6709\u6551\u751f\u5458\u5de1\u903b\u7684\u907f\u98ce\u6d77\u6ee9\uff0c\u5728\u55b7\u6c34\u6d1e\u4ee5\u5357 5 \u5206\u949f\uff0c\u9000\u6f6e\u65f6\u6709\u4e00\u4e2a\u5929\u7136\u5ca9\u77f3\u6cf3\u6c60 \u2014 \u6bd4\u90a6\u8fea\u66f4\u5e73\u9759\u3001\u66f4\u663e\u5e72\u51c0\u3002\u65c1\u8fb9\u7684\u5c0f\u55b7\u6c34\u6d1e\u662f\u66f4\u5b89\u9759\u7684\u4e0b\u4e00\u7ad9\u3002" },
        { title: "\u8d70\u8d70\u7c73\u7eb3\u9a6c\u62c9\u96e8\u6797\u6b65\u9053", description: "\u5f80\u5317 15 \u5206\u949f\uff0c\u8fd9\u6761\u5c0f\u5de7\u7684\u4e9a\u70ed\u5e26\u96e8\u6797\u6b65\u9053\uff0845\u201360 \u5206\u949f\uff0c\u94fa\u6709\u6728\u6808\u9053\uff09\u5c3d\u5934\u662f\u7c73\u7eb3\u9a6c\u62c9\u7011\u5e03 \u2014 \u6e05\u51c9\u3001\u8568\u7c7b\u7e41\u8302\uff0c\u4e0e\u6d77\u8fb9\u7684\u54b8\u6e7f\u7a7a\u6c14\u5f62\u6210\u5bf9\u7167\uff0c\u514d\u8d39\u8fdb\u5165\u3002" },
      ],
    en: [
      { title: "See the Blowhole erupt", description: "The viewing platform at Blowhole Point is free and always impressive, but check a swell forecast first — an hour after a 6–8 second south swell arrives, you'll get the full 25m eruption and you WILL get sprayed. The picnic area on the headland is the spot for lunch with a view." },
      { title: "Walk the Kiama coastal track to Jamberoo", description: "The Minnamarras to Bombo section of the Sea Cliff Bridge-style track (part of the Kiama Coastal Walk) runs 7.5km of headlands, lookouts and small beaches on well-formed single track. Start at Bombo and finish at Minnamurra Falls for the best version." },
      { title: "Climb to the Kiama Light", description: "The 1887 lighthouse on Blowhole Point isn't open inside, but the headland circuit around it is a beautiful 30-minute loop with the blowhole, the whale lookout, and the best sunset angle in town." },
      { title: "Fish-and-chips on the jetty", description: "The Kiama Harbour jetty at the south end of the beach: takeaway from the kiosk, sit on the boards, watch the prawn boats. Under $15 AUD a head and a genuine south-coast ritual." },
      { title: "Swim at Kitty's Beach", description: "A sheltered patrolled beach 5 minutes south of the blowhole with a natural rock pool at low tide — calmer and cleaner-feeling than Bondi. The Little Blowhole next door is a quieter second act." },
      { title: "Take the Minnamurra Rainforest walk", description: "15 minutes north, this pocket subtropical rainforest walk (45–60 mins, boardwalked) ends at Minnamurra Falls — a cool, ferny counterpoint to all that salt air, free to enter." },
    ],
    ko: [
      { title: "블로우홀 분수 감상", description: "블로우홀 포인트 전망대는 무료고 늘 인상적이지만, 먼저 스웰 예보 확인 — 6~8초 남쪽 스웰 도착 후 1시간이면 25미터 완전 분수와 물세례. 헤드랜드 피크닉 구역은 전망 좋은 점심 장소." },
      { title: "키아마 해안 트레일~잼브루오 산책", description: "키아마 해안 워크의 미남라스~봄보 구간은 7.5km의 헤드랜드, 전망대, 작은 해변을 잘 정비된 원 트랙으로 지남. 봄보에서 시작해 민너머라 폭포에서 끝내는 게 최고 버전." },
      { title: "키아마 등대까지 오르기", description: "블로우홀 포인트의 1887년 등대는 내부는 개방 안 하지만, 둘레의 헤드랜드 서킷은 30분의 아름다운 루프로 블로우홀, 고래 전망대, 타운 최고의 노을 각도를 품음." },
      { title: "제트티에서 피쉬앤칩스", description: "해변 남쪽 끝 키아마 하버 제트티: 키오스크에서 테이크아웃, 판자 위에 앉아 새우 배를 구경. 1인 $15 AUD 미만이고 진정한 사우스 코스트 의식." },
      { title: "키디스 비치 수영", description: "블로우홀 남쪽 5분의 순찰되는 보호 해변, 간조 땐 자연 바위 풀 — 본다이보다 잔잔하고 깨끗한 느낌. 바로 옆 리틀 블로우홀은 조용한 두 번째 무대." },
      { title: "민너머라 열대우림 산책", description: "북쪽 15분, 이 주머니 아열대 우림 산책로(45~60분, 데크)는 민너머라 폭포에서 끝남 — 짠 공기 뒤에 좋은 시원한 고사리 대비, 입장 무료." },
    ],
  },
  proTips: {
    ja: [
        { tip: "\u65e5\u5dee\u3057\u3067\u306f\u306a\u304f\u3046\u306d\u308a\u306b\u5408\u308f\u305b\u3066\u8a2a\u308c\u308b", detail: "Surf Life Saving NSW\u3084Windy\u3067\u30012m\u4ee5\u4e0a\u306e\u5357\u5357\u6771\u306e\u3046\u306d\u308a\u3092\u78ba\u8a8d\u3057\u307e\u3057\u3087\u3046\u3002\u7a4f\u3084\u304b\u306a\u65e5\u306e\u30d6\u30ed\u30fc\u30db\u30fc\u30eb\u306f\u307f\u3058\u3081\u306a\u6c34\u305f\u307e\u308a\u3067\u3059\u304c\u3001\u3046\u306d\u308a\u306e\u5f8c\u306a\u3089\u3001\u4eba\u3005\u304c2\u6642\u9593\u304b\u3051\u3066\u8eca\u3092\u8d70\u3089\u305b\u308b\u7406\u7531\u306b\u306a\u308a\u307e\u3059\u3002" },
        { tip: "\u30ea\u30c8\u30eb\u30fb\u30d6\u30ed\u30fc\u30db\u30fc\u30eb\u306f\u3088\u308a\u9759\u304b\uff08\u305d\u308c\u3067\u3082\u5674\u304d\u4e0a\u304c\u308b\uff09", detail: "\u30e1\u30a4\u30f3\u306e\u30d6\u30ed\u30fc\u30db\u30fc\u30eb\u304b\u3089\u5357\u3078\u30d8\u30c3\u30c9\u30e9\u30f3\u30c9\u4e00\u3064\u5206 \u2014 \u89b3\u5149\u30d0\u30b9\u304c\u5c11\u306a\u304f\u3001\u672c\u683c\u7684\u306a\u9593\u6b20\u6cc9\u304c\u3042\u308a\u3001\u4e0b\u306e\u30dc\u30f3\u30dc\u30fb\u30d3\u30fc\u30c1\u3067\u6cf3\u3050\u3053\u3068\u3082\u3067\u304d\u307e\u3059\u3002" },
        { tip: "\u706b\u66dc\u65e5\u306f\u30de\u30fc\u30b1\u30c3\u30c8\u306e\u65e5", detail: "\u30b7\u30e7\u30fc\u30b0\u30e9\u30a6\u30f3\u30c9\u3067\u958b\u304b\u308c\u308b\u30ad\u30a2\u30de\u30fb\u30d5\u30a1\u30fc\u30de\u30fc\u30ba\u30fb\u30de\u30fc\u30b1\u30c3\u30c8\uff089\u6642\u201313\u6642\uff09\u306f\u672c\u5f53\u306b\u512a\u308c\u3066\u3044\u307e\u3059\uff1a\u5730\u5143\u306e\u30ab\u30ad\u3001\u5c71\u306e\u8702\u871c\u3001\u30b5\u30ef\u30fc\u30c9\u30a6\u3002\u30da\u30b9\u30c8\u30ea\u30fc\u306f\u5348\u524d11\u6642\u524d\u306b\u8cb7\u3044\u307e\u3057\u3087\u3046\u3002" },
        { tip: "\u9053\u8def\u304c\u9589\u9396\u3055\u308c\u308b\u524d\u306b\u96fb\u8eca\u3067\u5e30\u308b", detail: "\u65ad\u5d16\u3092\u901a\u308bPrinces Highway\u306f\u3001\u5d50\u306e\u3068\u304d\u306b\u6642\u6298\u901a\u884c\u6b62\u3081\u306b\u306a\u308a\u307e\u3059\u3002\u30ad\u30a2\u30de\u304b\u3089\u30bb\u30f3\u30c8\u30e9\u30eb\u884c\u304d\u306e\u96fb\u8eca\u306f\u305d\u306e\u5f71\u97ff\u3092\u53d7\u3051\u305a\u300121\u6642\u904e\u304e\u307e\u3067\u904b\u884c\u3057\u3066\u3044\u307e\u3059\u3002\u5929\u5019\u304c\u5d29\u308c\u305f\u3089\u9244\u9053\u3067\u79fb\u52d5\u3057\u307e\u3057\u3087\u3046\u3002" },
      ],
    zh: [
        { tip: "\u6309\u6d8c\u6d6a\u6765\u5b9a\u884c\u7a0b\uff0c\u800c\u4e0d\u662f\u770b\u5929\u6c14\u6674\u4e0d\u6674", detail: "\u5728\u65b0\u5357\u5a01\u5c14\u58eb\u5dde\u51b2\u6d6a\u6551\u751f\u534f\u4f1a\u6216 Windy \u4e0a\u67e5 2 \u7c73\u4ee5\u4e0a\u7684\u5357\u5357\u4e1c\u6d8c\u6d6a\u3002\u98ce\u5e73\u6d6a\u9759\u65f6\u55b7\u6c34\u6d1e\u53ea\u662f\u53ef\u601c\u7684\u4e00\u5c0f\u644a\u6c34\uff1b\u6d8c\u6d6a\u8fc7\u540e\uff0c\u5b83\u6b63\u662f\u4eba\u4eec\u9a71\u8f66 2 \u5c0f\u65f6\u524d\u6765\u7684\u7406\u7531\u3002" },
        { tip: "\u5c0f\u55b7\u6c34\u6d1e\u66f4\u6e05\u9759\uff0c\u4e5f\u7167\u6837\u55b7\u6c34", detail: "\u5728\u4e3b\u55b7\u6c34\u6d1e\u4ee5\u5357\u4e00\u4e2a\u6d77\u5cac\u5904 \u2014 \u65c5\u6e38\u5927\u5df4\u66f4\u5c11\uff0c\u55b7\u5f97\u66f4\u50cf\u6b63\u7ecf\u7684\u95f4\u6b47\u6cc9\uff0c\u4e0b\u65b9\u8fd8\u6709\u90a6\u535a\u6d77\u6ee9\u53ef\u4ee5\u968f\u540e\u6e38\u6cf3\u3002" },
        { tip: "\u5468\u4e8c\u662f\u5e02\u96c6\u65e5", detail: "\u5c55\u89c8\u573a\u91cc\u7684\u57fa\u4e9a\u9a6c\u519c\u592b\u5e02\u96c6\uff089:00\u201313:00\uff09\u771f\u7684\u5f88\u4e0d\u9519\uff1a\u672c\u5730\u751f\u869d\u3001\u5c71\u5730\u8702\u871c\u3001\u9178\u9762\u56e2\u9762\u5305\u3002\u7cd5\u70b9\u8981\u5728\u4e0a\u5348 11 \u70b9\u524d\u4e70\u3002" },
        { tip: "\u8d81\u516c\u8def\u5c01\u95ed\u524d\u5750\u706b\u8f66\u56de\u53bb", detail: "\u7a7f\u8fc7\u9661\u5d16\u7684Princes Highway\u5728\u66b4\u98ce\u96e8\u65f6\u5076\u5c14\u4f1a\u5c01\u95ed\u3002\u4ece\u57fa\u4e9a\u9a6c\u5230\u4e2d\u592e\u8f66\u7ad9\u7684\u706b\u8f66\u4e0d\u53d7\u5f71\u54cd\uff0c\u4e00\u76f4\u8fd0\u8425\u5230\u665a\u4e0a 9 \u70b9\u4ee5\u540e\u3002\u5929\u6c14\u4e00\u53d8\uff0c\u5c31\u5750\u706b\u8f66\u3002" },
      ],
    en: [
      { tip: "Time your visit to the swell, not the sun", detail: "Check Surf Life Saving NSW or Windy for a south-southeast swell of 2m+. The blowhole on a calm day is a sad puddle; after a swell it's the reason people drive 2 hours." },
      { tip: "The Little Blowhole is quieter (and still sprays)", detail: "One headland south of the main blowhole — fewer tour buses, a proper geyser, and Bombo Beach below for a swim after." },
      { tip: "Tuesday is market day", detail: "The Kiama Farmers Market at the showground (9am–1pm) is genuinely good: local oysters, mountain honey, sourdough. Buy pastries before 11am." },
      { tip: "Train back before the road closes", detail: "The Princes Highway through the escarpment occasionally shuts in storms. The train from Kiama to Central is immune to that and runs till 9pm+. If weather turns, go by rail." },
    ],
    ko: [
      { tip: "해가 아니라 스웰에 맞춰 방문", detail: "NSW 서프 라이프 세이빙 또는 Windy에서 2m+ 남남동 스웰 확인. 잔잔한 날 블로우홀은 처참하지만, 스웰 뒤엔 2시간을 운전하는 이유 그 자체." },
      { tip: "리틀 블로우홀이 더 한적(그래도 물 튐)", detail: "주 블로우홀 남쪽 헤드랜드 하나 — 관광버스 적고, 진짜 간헐천 있고, 아래 봄보 해변에서 수영 가능." },
      { tip: "화요일은 마켓 데이", detail: "쇼그라운드의 키아마 파머스 마켓(오전 9시~오후 1시)은 진짜 좋음: 지역 굴, 마운틴 허니, 사워도우. 페이스트리는 오전 11시 전에." },
      { tip: "도로 폐쇄 전에 기차로 귀가", detail: "절벽을 지나는 Princes Highway는 폭풍 시 가끔 통제. 키아마~센트럴 기차는 영향 없고 밤 9시+까지 운행. 날씨가 궂으면 기차로." },
    ],
  },
  attractions: [
    {
      name: { en: "The Blowhole & Blowhole Point", ja: "ブローホール＆ブローホール・ポイント", zh: "喷水洞与喷水洞角", ko: "블로우홀 & 블로우홀 포인트" },
      blurb: {
        en: "A natural basalt cavern in the cliff face that compresses wave energy and erupts a geyser up to 25m high. Free viewing platform, picnic area, and café. Best 1–2 hours after a south swell arrives.", ja: "崖の岩壁にある天然の玄武岩洞窟で、波のエネルギーを圧縮し最大25mの間欠泉を噴き上げます。無料の展望台、ピクニックエリア、カフェ。南からのうねりが届いた1〜2時間後が最高です。", zh: "崖壁中的天然玄武岩洞窟，压缩海浪能量，喷出高达25米的间歇水柱。免费观景台、野餐区与咖啡馆。南向涌浪到来后1〜2小时最佳。",
        ko: "절벽면의 천연 현무암 동굴이 파도 에너지를 압축해 최대 25m 간헐천을 분출. 무료 전망대, 피크닉 구역, 카페. 남쪽 스웰 도착 후 1~2시간 뒤 최고.",
      },
      time: { en: "1 hr", ja: "1時間", zh: "1小时", ko: "1시간" },
      cost: { en: "Free", ja: "無料", zh: "免费", ko: "무료" },
    },
    {
      name: { en: "Kiama Lighthouse headland circuit", ja: "キアマ灯台ヘッドランド・サーキット", zh: "基亚马灯塔海岬环线", ko: "키아마 등대 헤드랜드 서킷" },
      blurb: {
        en: "A 30-minute loop from the blowhole past the 1887 lighthouse to the whale-watching lookout, with Tasman Sea panoramas the whole way. Prime sunset spot.", ja: "ブローホールから1887年築の灯台を通り過ぎ、ホエールウォッチング展望台までの30分ループ。途中ずっとタスマン海のパノラマが広がります。夕日の絶好のスポット。", zh: "从喷水洞出发，经1887年灯塔到观鲸台的30分钟环线，全程可饱览塔斯曼海全景。绝佳的日落地点。",
        ko: "블로우홀에서 1887년 등대를 지나 고래 관측 전망대까지 30분 루프, 내내 태즈먼 바다 파노라마. 노을 명당.",
      },
      time: { en: "30–45 mins", ja: "30〜45分", zh: "30〜45分钟", ko: "30~45분" },
      cost: { en: "Free", ja: "無料", zh: "免费", ko: "무료" },
    },
    {
      name: { en: "Minnamurra Rainforest & Falls", ja: "ミナムラ熱帯雨林＆滝", zh: "米纳马拉雨林与瀑布", ko: "민너머라 열대우림 & 폭포" },
      blurb: {
        en: "Pocket subtropical rainforest 15 min north of Kiama with boardwalk loops (20–90 mins) ending at a 12m waterfall. Cool, green, and free.", ja: "キアマの北15分にある小さな亜熱帯雨林。20〜90分の遊歩道ループが12mの滝で終わります。涼しく緑豊かで無料。", zh: "基亚马以北15分钟车程的一片小巧亚热带雨林，设有20〜90分钟的栈道环线，终点是12米高的瀑布。凉爽、翠绿且免费。",
        ko: "키아마 북쪽 15분, 데크 루프(20~90분)가 12m 폭포에서 끝나는 주머니 아열대 우림. 시원하고 푸르고 무료.",
      },
      time: { en: "1–1.5 hrs", ja: "1〜1.5時間", zh: "1〜1.5小时", ko: "1~1.5시간" },
      cost: { en: "Free", ja: "無料", zh: "免费", ko: "무료" },
    },
    {
      name: { en: "Jamberoo Action Park", ja: "ジャンブルー・アクション・パーク", zh: "詹伯鲁水上乐园", ko: "잼브루 액션 파크" },
      blurb: {
        en: "The big family water park 10 minutes inland, with the Funnel Web and Perfect Storm slides, a wave pool and a chairlift over the hill. Open September to April; book online and be at the gate for opening, because the car park and the big slides fill first.",
        ja: "車で内陸へ10分、ファミリー向けの大型ウォーターパーク。ファンネル・ウェブやパーフェクト・ストームのスライダー、波のプール、丘を越えるチェアリフトがあります。9月〜4月営業。オンラインで予約し、開園と同時に入場を — 駐車場と人気スライダーが先に埋まります。",
        zh: "内陆10分钟车程的大型家庭水上乐园，有Funnel Web和Perfect Storm滑道、造浪池和越山缆椅。9月至4月开放；请网上购票并开门就到，停车场和热门滑道最先满。",
        ko: "내륙으로 10분, 대형 가족 워터파크. 퍼널 웹과 퍼펙트 스톰 슬라이드, 파도풀, 언덕 위 체어리프트가 있음. 9월~4월 운영. 온라인 예약 후 개장 시간에 맞춰 입장 — 주차장과 인기 슬라이드가 먼저 참.",
      },
      time: { en: "Full day", ja: "丸1日", zh: "一整天", ko: "종일" },
      cost: { en: "From about $70 adult, $60 child (book online)", ja: "大人約$70、子供約$60から（オンライン予約）", zh: "成人约 $70、儿童约 $60 起（网上购票）", ko: "성인 약 $70, 어린이 약 $60부터 (온라인 예약)" },
    },
    {
      name: { en: "Saddleback Mountain lookout", ja: "サドルバック山展望台", zh: "萨德尔巴克山观景台", ko: "새들백 마운틴 전망대" },
      blurb: {
        en: "A short drive up Saddleback Mountain Road ends at a lookout over Kiama, the Bombo headland and the Jamberoo valley. The last stretch is gravel, the gates close at dusk, and there is nothing up there but the view — which is the point.",
        ja: "サドルバック・マウンテン・ロードを少し上がると、キアマ、ボンボ岬、ジャンブルーの谷を見渡す展望台に出ます。最後は砂利道、門は夕暮れに閉まり、上には眺め以外何もありません — それがいいのです。",
        zh: "沿Saddleback Mountain Road 开一小段就到，俯瞰基亚马、邦博海岬和詹伯鲁谷。最后一段是碎石路，闸门黄昏关闭，山上除了风景什么都没有——这正是重点。",
        ko: "새들백 마운틴 로드로 잠깐 올라가면 키아마, 봄보 헤드랜드, 잼브루 계곡이 내려다보이는 전망대. 마지막 구간은 비포장이고 해질 무렵 문을 닫으며, 위에는 전망 말고 아무것도 없음 — 그게 핵심.",
      },
      time: { en: "30–45 mins", ja: "30〜45分", zh: "30–45分钟", ko: "30~45분" },
      cost: { en: "Free", ja: "無料", zh: "免费", ko: "무료" },
    },
    {
      name: { en: "Gerringong & Werri Beach", ja: "ゲリンゴン＆ウェリ・ビーチ", zh: "杰林贡与韦里海滩", ko: "게린공 & 웨리 비치" },
      blurb: {
        en: "Werri Beach is the south coast's proper surf beach, patrolled in summer, with the Gerringong headland walk running north from the boat harbour rock pool to the lagoon. The village has cafés and a bakery a block back from the sand.",
        ja: "ウェリ・ビーチはサウス・コーストらしい本格的なサーフビーチで、夏は監視員が入ります。ボートハーバーの潮だまりから潟へ北へ続くゲリンゴン岬の遊歩道があります。村には砂浜から1ブロック奥にカフェとパン屋があります。",
        zh: "韦里海滩是南海岸正经的冲浪海滩，夏季有救生员；杰林贡海岬步道从船港岩石泳池向北通往潟湖。村里离沙滩一个街区就有咖啡馆和面包店。",
        ko: "웨리 비치는 사우스 코스트다운 제대로 된 서핑 해변이며 여름엔 순찰함. 보트 하버 바위 풀에서 석호까지 북쪽으로 이어지는 게린공 헤드랜드 산책로가 있음. 마을엔 모래사장에서 한 블록 뒤에 카페와 빵집이 있음.",
      },
      time: { en: "Half day", ja: "半日", zh: "半天", ko: "반나절" },
      cost: { en: "Free; patrolled in summer", ja: "無料（夏は監視員あり）", zh: "免费；夏季有救生员", ko: "무료 (여름 순찰)" },
    },
  ],
};

export default kiama;
