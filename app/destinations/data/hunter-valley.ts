import type { Destination } from "./types.ts";

export const hunterValley: Destination = {
  slug: "hunter-valley",
  name: { en: "Hunter Valley", ja: "ハンター・バレー", zh: "猎人谷", ko: "헌터 밸리" },
  tagline: { en: "World-class wines & gourmet getaways", ja: "世界級のワインとグルメな旅", zh: "世界级葡萄酒与美食之旅", ko: "세계적 와인과 미식 여행지" },
  heroImg: "/images/hunter_valley_vineyard.jpg",
  cardImg: "/images/hunter_valley_vineyard.jpg",
  accentColor: "bg-rose-500",
  region: "New South Wales",
  tripLength: "weekend",
  lastUpdated: "2026-10-15",
  relatedDestinations: ["blue-mountains", "sydney-harbour"],
  description: {
    en: "Australia's oldest wine region, about 2 hours north of Sydney. Hunter Valley is famous for Semillon and Shiraz, but there's so much more — gourmet restaurants, sake tastings, hot air balloons at sunrise, and boutique breweries. A popular weekend escape that's at its best during vintage (March–April).", ja: "オーストラリア最古のワイン産地で、シドニーから北へ約2時間。ハンター・バレーはセミヨンとシラーズで有名ですが、それだけではありません — グルメレストラン、日本酒の試飲、日の出の熱気球、そしてブティック・ブルワリー。人気の週末旅行先で、ヴィンテージ期（3〜4月）が最も見頃です。", zh: "澳大利亚最古老的葡萄酒产区，位于悉尼以北约2小时车程。猎人谷以赛美蓉和西拉闻名，但远不止于此 — 美食餐厅、清酒品鉴、日出热气球以及精品啤酒厂。这里是人气颇高的周末度假地，在葡萄采摘季（3–4月）最为迷人。",
    ko: "호주에서 가장 오래된 와인 생산지로 시드니에서 북쪽으로 약 2시간. 헌터 밸리는 세미뇽과 시라즈로 유명하지만 그 이상입니다 — 미식 레스토랑, 사케 테이스팅, 일출 핫에어볼론, 그리고 바이크릿 양조장. 빈티지 시즌(3~4월)에 가장 아름답습니다."
  },
  highlights: [
    { en: "Wine tasting at boutique wineries", ja: "ブティック・ワイナリーでワイン・テイスティング", zh: "在精品酒庄品酒", ko: "바이크릿 와이너리 와인 테이스팅", icon: "wine" },
    { en: "Hot air balloon sunrise", ja: "日の出の熱気球", zh: "日出热气球", ko: "일출 핫에어볼론", icon: "sun" },
    { en: "Sake & brewery tastings", ja: "日本酒＆ブルワリーの試飲", zh: "清酒与啤酒厂品鉴", ko: "사케 & 양조장", icon: "utensils" },
    { en: "Gourmet dining", ja: "グルメ・ダイニング", zh: "美食餐饮", ko: "미식 다이닝", icon: "utensils" },
  ],
  bestTime: { en: "Mar–Apr (vintage) or May–Jun for cooler escapes", ja: "3〜4月（ヴィンテージ）または5〜6月の涼しい時期", zh: "3–4月（葡萄采摘季）或5–6月凉爽时节", ko: "3~4월 (빈티지) 또는 5~6월 시원한 철에 최적" },
  gettingThere: { en: "Drive (2hrs) or book a guided wine tour from Sydney. Train to Singleton then bus.", ja: "車で（2時間）またはシドニーからガイド付きワインツアーを予約。電車でシングルトンまで行き、そこからバス。", zh: "自驾（2小时）或从悉尼预订葡萄酒导览团。乘火车到辛格尔顿再转巴士。", ko: "자동차 (2시간) 또는 시드니에서 가이드 와인 투어 예약. 기차로 싱글턴까지 간 후 버스." },
  suggestedDays: { en: "2–3 days (weekend with cellar-door pace)", ja: "2〜3日（セラー・ドアを巡る週末ペース）", zh: "2–3天（悠闲的酒窖品酒周末）", ko: "2~3일 (주말 셀러 도어 속도로)" },
  howToGetThere: {
    en: "**By car:** The most flexible option. Take the M1 north then the Hunter Expressway (M15) toward Branxton/Pokolbin. The drive from Sydney's CBD to the main Pokolbin wine region is about 2 hours. Parking is easy — every cellar door has its own lot. A designated driver is strongly recommended; the wine tastings add up.\n\n**By tour bus:** Dozens of operators run guided wine tours from Sydney ($99–$199 AUD per person). Most visit 4–6 cellar doors, include lunch at a winery restaurant, and handle the driving. A great option if you want to drink freely. Book ahead on weekends.\n\n**By train + shuttle:** Train from Central to Singleton (2.5 hrs, ~$15 AUD Opal), then a local wine shuttle bus to the vineyards. The shuttle runs hourly and costs about $10 AUD one-way. Less convenient than a tour but cheaper.", ja: "**車で：** 最も自由度の高い方法です。M1を北へ進み、ハンター・エクスプレスウェイ（M15）でブランクストン／ポコルビン方面へ。シドニーCBDから主要なワイン産地ポコルビンまで約2時間です。駐車は簡単で、どのセラー・ドアにも専用駐車場があります。ワインの試飲が重なるので、運転手を決めておくことを強くおすすめします。\n\n**ツアーバスで：** 多くの業者がシドニー発のガイド付きワインツアーを運行しています（1人 $99〜$199 AUD）。多くは4〜6軒のセラー・ドアを訪れ、ワイナリー・レストランでの昼食付きで、運転も任せられます。自由に飲みたい方に最適です。週末は事前予約を。\n\n**電車＋シャトルで：** セントラルからシングルトンまで電車（2.5時間、約 $15 AUD Opal）、そこから地元のワイン・シャトルバスでぶどう畑へ。シャトルは1時間ごとで、片道約 $10 AUD。ツアーより不便ですが安く済みます。", zh: "**自驾：** 最灵活的选择。沿M1向北，再走猎人高速公路（M15）前往布兰克斯顿／波科尔宾方向。从悉尼CBD到主要产区的波科尔宾约2小时车程。停车很方便 — 每家酒窖都有自己的停车场。强烈建议指定一名代驾司机，因为品酒会越喝越多。\n\n**跟团大巴：** 数十家运营商提供从悉尼出发的葡萄酒导览团（每人 $99–$199 AUD）。大多数会到访4–6家酒窖，包含酒庄餐厅午餐，并负责驾驶。如果想尽情畅饮，这是绝佳选择。周末请提前预订。\n\n**火车＋接驳巴士：** 从中央车站乘火车到辛格尔顿（2.5小时，约 $15 AUD Opal），再换乘当地葡萄酒接驳巴士前往葡萄园。接驳车每小时一班，单程约 $10 AUD。不如跟团方便，但更便宜。",
    ko: "**자동차:** 가장 유연한 옵션. M1 북쪽으로 간 후 Hunter Expressway(M15)를 타고 Branxton/Pokolbin 방향. 시드니 CBD에서 주요 와인 지역인 Pokolbin까지 약 2시간. 주차는 쉬움 — 모든 셀러 도어에 자체 주차장 있음. 지정된 운전자 강력 권장 — 와인 테이스팅이 쌓입니다.\n\n**투어 버스:** 수많은 업체가 시드니에서 가이드 와인 투어 운영 ($99~$199 AUD 1인당). 대부분 4~6개 셀러 도어 방문, 와이너리 레스토랑 점심 포함, 운전 대행. 자유롭게 마시고 싶다면 좋은 선택. 주말 예약 필수.\n\n**기차 + 셔틀:** 센트럴에서 싱글턴까지 기차(2.5시간, ~$15 AUD 오팔), 이후 와인 셔틀 버스로 포도원 이동. 셔틀은 1시간 간격, 편도 약 $10 AUD. 투어보다 불편하지만 저렴."
  },
  bestTimeDetailed: {
    en: "**Vintage season (Mar–Apr):** The absolute peak — harvest time. The vines are heavy with grapes, the cellar doors are buzzing, and many wineries run special vintage-release tastings. Warm autumn days, cool nights. Book everything months ahead.\n\n**Winter (Jun–Aug):** The hidden gem season. The Hunter's cellar doors are cosy with open fireplaces, restaurants run winter-menu specials, and accommodation prices drop significantly. The bare vines have their own stark beauty. Perfect for a romantic escape.\n\n**Spring (Sep–Nov):** The vineyards are green and lush, spring flowers are out, and the weather is mild. The Hunter Valley Gardens' Spring Festival (September) draws big crowds. Good balance of pleasant weather and reasonable prices.\n\n**Summer (Dec–Feb):** Hot and busy. The vines are lush, but the heat (30–35°C) can make extended outdoor tasting uncomfortable. Indoor cellar doors with air conditioning are your friend. Early morning hot-air balloon flights are spectacular.", ja: "**ヴィンテージ期（3〜4月）：** まさに最盛期 — 収穫の時期です。ぶどうの木は実りで重く、セラー・ドアは活気にあふれ、多くのワイナリーがヴィンテージ限定の試飲を実施します。暖かい秋の日々と涼しい夜。すべてを数か月前から予約しましょう。\n\n**冬（6〜8月）：** 知る人ぞ知るベストシーズン。ハンターのセラー・ドアは暖炉で居心地よく、レストランは冬限定メニューを用意し、宿泊料金は大幅に下がります。葉を落としたぶどうの木には独特の美しさがあります。ロマンチックな旅に最適です。\n\n**春（9〜11月）：** ぶどう畑は緑に生い茂り、春の花が咲き、気候も穏やかです。ハンター・バレー・ガーデンズの春祭り（9月）には大勢の人が訪れます。快適な天候と手頃な価格のバランスが良い季節です。\n\n**夏（12〜2月）：** 暑く混み合います。ぶどうの木は青々としていますが、暑さ（30〜35°C）のため長時間の屋外試飲はつらく感じられます。エアコンのある屋内のセラー・ドアがおすすめです。早朝の熱気球フライトは壮観です。", zh: "**葡萄采摘季（3–4月）：** 绝对的旺季 — 采收时节。葡萄藤挂满果实，酒窖热闹非凡，许多酒庄推出采摘季限定品鉴。秋日温暖，夜晚凉爽。一切都要提前数月预订。\n\n**冬季（6–8月）：** 隐藏的宝藏季节。猎人谷的酒窖壁炉温暖舒适，餐厅推出冬季限定菜单，住宿价格大幅下降。光秃的葡萄藤自有一种质朴之美。非常适合浪漫之旅。\n\n**春季（9–11月）：** 葡萄园绿意盎然、枝繁叶茂，春花绽放，气候温和。猎人谷花园的春季花展（9月）吸引大批游客。天气宜人与价格合理的良好平衡。\n\n**夏季（12–2月）：** 炎热而繁忙。葡萄藤郁郁葱葱，但高温（30–35°C）会让长时间户外品鉴变得不适。有空调的室内酒窖是你的好伙伴。清晨的热气球飞行十分壮观。",
    ko: "**빈티지 시즌 (3~4월):** 절정기 — 수확철. 포도나무에 포도가 가득하고 셀러 도어가 활기차며 많은 와이너리에서 빈티지 한정 테이스팅 진행. 따뜻한 가을 날씨와 선선한 밤. 모든 것을 몇 달 전에 예약.\n\n**겨울 (6~8월):** 숨겨진 보석 시즌. 헌터의 셀러 도어는 벽난로가 아늑하고, 레스토랑은 겨울 스페셜 메뉴 운영, 숙소 가격 크게 하락. 앙상한 포도나무의 독특한 아름다움. 로맨틱한 휴가에 완벽.\n\n**봄 (9~11월):** 포도원이 푸르고 무성하며 봄꽃 만발, 날씨 온화. 헌터 밸리 가든의 봄 축제(9월)로 인파가 모임. 쾌적한 날씨와 합리적인 가격의 균형.\n\n**여름 (12~2월):** 덥고 붐빔. 포도나무는 무성하지만 더위(30~35°C)로 장시간 야외 테이스팅이 불편할 수 있음. 에어컨이 있는 실내 셀러 도어가 좋음. 이른 아침 열기구 비행은 장관."
  },
  topThingsToDo: {
    ja: [
        { title: "\u30af\u30e9\u30b7\u30c3\u30af\u306a\u30bb\u30e9\u30fc\u30fb\u30c9\u30a2\u3067\u30ef\u30a4\u30f3\u30fb\u30c6\u30a4\u30b9\u30c6\u30a3\u30f3\u30b0", description: "\u307e\u305a\u306f\u30aa\u30fc\u30c9\u30ea\u30fc\u30fb\u30a6\u30a3\u30eb\u30ad\u30f3\u30bd\u30f3\uff08\u30bb\u30df\u30e8\u30f3\u306e\u773a\u671b\u3067\u77e5\u3089\u308c\u308b\uff09\u304b\u30d6\u30ed\u30fc\u30af\u30f3\u30a6\u30c3\u30c9\uff08\u30b7\u30e9\u30fc\u30ba\u3067\u6709\u540d\uff09\u304b\u3089\u3002\u307b\u3068\u3093\u3069\u306e\u30bb\u30e9\u30fc\u30fb\u30c9\u30a2\u306f4\u301c6\u7a2e\u306e\u30c6\u30a4\u30b9\u30c6\u30a3\u30f3\u30b0\u30fb\u30d5\u30e9\u30a4\u30c8\u304c$10\u301c$15 AUD\u3067\u3001\u8cfc\u5165\u3059\u308b\u3068\u8fd4\u91d1\u3055\u308c\u307e\u3059\u3002\u30cf\u30f3\u30bf\u30fc\u306f\u3001\u5c0f\u898f\u6a21\u751f\u7523\u8005\u306a\u3089\u4eca\u3067\u3082\u7121\u6599\u3067\u8a66\u98f2\u3067\u304d\u308b\u6570\u5c11\u306a\u3044\u5834\u6240\u306e\u3072\u3068\u3064\u3067\u3059\u3002" },
        { title: "\u65e5\u306e\u51fa\u306e\u71b1\u6c17\u7403\u904a\u89a7", description: "Balloon Aloft\u3068Beyond Ballooning\u306f\u3069\u3061\u3089\u3082\u6bce\u65e5\u660e\u3051\u65b9\u3001\u3076\u3069\u3046\u7551\u306e\u4e0a\u7a7a\u3078\u98db\u3073\u7acb\u3061\u307e\u3059\u3002\u9727\u306e\u304b\u304b\u3063\u305f\u3076\u3069\u3046\u306e\u6728\u306e\u4e0a\u30921\u6642\u9593\u98db\u3073\u3001\u80cc\u5f8c\u306b\u30d6\u30ed\u30fc\u30af\u30f3\u30d0\u30c3\u30af\u5c71\u8108\u3092\u671b\u3080\u5149\u666f\u306f\u9b54\u6cd5\u306e\u3088\u3046\u3067\u3059\u3002\u30b7\u30e3\u30f3\u30d1\u30f3\u30fb\u30d6\u30ec\u30c3\u30af\u30d5\u30a1\u30b9\u30c8\u4ed8\u304d\u3002$335 AUD\u304b\u3089\u3002" },
        { title: "\u30ef\u30a4\u30ca\u30ea\u30fc\u30fb\u30ec\u30b9\u30c8\u30e9\u30f3\u3067\u30e9\u30f3\u30c1", description: "Muse Kitchen\u3001Bistro Molines\u3001EXP. Restaurant\u304c\u969b\u7acb\u3063\u3066\u3044\u307e\u3059 \u2014 \u3069\u306e\u6599\u7406\u3082\u30cf\u30f3\u30bf\u30fc\u306e\u30ef\u30a4\u30f3\u3068\u5408\u308f\u305b\u3066\u63d0\u4f9b\u3055\u308c\u307e\u3059\u3002\u9031\u672b\u306e\u30e9\u30f3\u30c1\u306f\u6570\u9031\u9593\u524d\u306e\u4e88\u7d04\u3092\u3002Muse\u306e\u30e9\u30e0\u30fb\u30b7\u30e7\u30eb\u30c0\u30fc\uff082\u4eba\u7528\uff09\u306f\u4f1d\u8aac\u7684\u3067\u3059\u3002" },
        { title: "\u30c1\u30fc\u30ba\u3068\u30c1\u30e7\u30b3\u30ec\u30fc\u30c8\u306e\u30c6\u30a4\u30b9\u30c6\u30a3\u30f3\u30b0", description: "\u30cf\u30f3\u30bf\u30fc\u30fb\u30d0\u30ec\u30fc\u30fb\u30c1\u30fc\u30ba\u30fb\u30ab\u30f3\u30d1\u30cb\u30fc\u3068Cocoa Nymph\u3067\u306f\u3001\u30da\u30a2\u30ea\u30f3\u30b0\u306e\u30c6\u30a4\u30b9\u30c6\u30a3\u30f3\u30b0\u304c\u697d\u3057\u3081\u307e\u3059\u3002\u30c1\u30fc\u30ba\u30fb\u30ab\u30f3\u30d1\u30cb\u30fc\u306e\u30d6\u30ea\u30fc\u3068\u30bb\u30df\u30e8\u30f3\u306e\u7d44\u307f\u5408\u308f\u305b\u306f\u3001\u3055\u3055\u3084\u304b\u3060\u3051\u308c\u3069\u78ba\u304b\u306a\u559c\u3073\u3067\u3059\u3002Cocoa Nymph\u306f\u9031\u672b\u306b\u30c1\u30e7\u30b3\u30ec\u30fc\u30c8\u3068\u30ef\u30a4\u30f3\u306e\u30bb\u30c3\u30b7\u30e7\u30f3\u3092\u958b\u50ac\u3057\u3066\u3044\u307e\u3059\u3002" },
        { title: "\u30cf\u30f3\u30bf\u30fc\u84b8\u7559\u6240\u3067\u65e5\u672c\u9152\u306e\u8a66\u98f2", description: "\u30aa\u30fc\u30b9\u30c8\u30e9\u30ea\u30a2\u3067\u3082\u6570\u5c11\u306a\u3044\u65e5\u672c\u9152\u306e\u751f\u7523\u8005\u306e\u3072\u3068\u3064\u3067\u3001\u5730\u5143\u306e\u7c73\u3068\u30cf\u30f3\u30bf\u30fc\u306e\u6c34\u3092\u4f7f\u3063\u3066\u3044\u307e\u3059\u3002\u8a66\u98f2\u30eb\u30fc\u30e0\u306f\u6b74\u53f2\u3042\u308b\u7802\u5ca9\u306e\u5efa\u7269\u306e\u4e2d\u306b\u3042\u308a\u3001\u65e5\u672c\u9152\u306f\u5730\u5143\u306e\u30ab\u30ad\u3068\u9a5a\u304f\u307b\u3069\u3088\u304f\u5408\u3044\u307e\u3059\u3002" },
        { title: "\u3076\u3069\u3046\u7551\u3092\u5de1\u308b\u99ac\u8eca\u306e\u65c5", description: "\u9759\u304b\u3067\u30ed\u30de\u30f3\u30c1\u30c3\u30af\u306b\u3076\u3069\u3046\u7551\u3092\u898b\u3066\u56de\u308b\u65b9\u6cd5\u3067\u3059 \u2014 Clydesdale Horse Drawn Carriages\u304c\u30dd\u30b3\u30eb\u30d3\u30f3\u306e\u3076\u3069\u3046\u7551\u309230\u5206\u30681\u6642\u9593\u306e\u30c4\u30a2\u30fc\u3067\u6848\u5185\u3057\u307e\u3059\u3002\u65e5\u6ca1\u306e\u6642\u9593\u5e2f\u306f\u30aa\u30f3\u30e9\u30a4\u30f3\u3067\u4e88\u7d04\u3092\uff08\u3059\u3050\u306b\u5b8c\u58f2\u3057\u307e\u3059\uff09\u3002" },
        { title: "\u30cf\u30f3\u30bf\u30fc\u30fb\u30d0\u30ec\u30fc\u5929\u6587\u53f0\u3067\u661f\u3092\u773a\u3081\u308b", description: "\u571f\u66dc\u65e5\u306b\u306f\u4e00\u822c\u516c\u958b\u306e\u89b3\u6e2c\u4f1a\u304c\u3042\u308a\u307e\u3059 \u2014 \u30cf\u30f3\u30bf\u30fc\u5730\u65b9\u3067\u6700\u3082\u6697\u3044\u7a7a\u3067\u3059\u3002\u671b\u9060\u93e1\u304c\u8a2d\u7f6e\u3055\u308c\u3001\u5c02\u9580\u30ac\u30a4\u30c9\u304c\u30ec\u30fc\u30b6\u30fc\u3092\u4f7f\u3063\u3066\u5357\u5929\u306e\u661f\u5ea7\u3092\u6848\u5185\u3057\u307e\u3059\u3002\u30ef\u30a4\u30f3\u3092\u697d\u3057\u3093\u3060\u4e00\u65e5\u306e\u7de0\u3081\u304f\u304f\u308a\u306b\u3075\u3055\u308f\u3057\u3044\u3001\u72ec\u7279\u306a\u591c\u306e\u30a2\u30af\u30c6\u30a3\u30d3\u30c6\u30a3\u3067\u3059\u3002" },
      ],
    zh: [
        { title: "\u5728\u7ecf\u5178\u9152\u7a96\u54c1\u9274\u8461\u8404\u9152", description: "\u53ef\u4ee5\u4ece\u5965\u9edb\u4e3d\u00b7\u5a01\u5c14\u91d1\u68ee\u9152\u5e84\uff08\u6807\u5fd7\u6027\u7684\u8d5b\u7f8e\u84c9\u666f\u8272\uff09\u6216Brokenwood\uff08\u4ee5\u897f\u62c9\u95fb\u540d\uff09\u5f00\u59cb\u3002\u5927\u591a\u6570\u9152\u7a96\u5bf94\u20136\u6b3e\u9152\u7684\u54c1\u9274\u5957\u9910\u6536\u8d39$10\u2013$15 AUD\uff0c\u8d2d\u4e70\u540e\u53ef\u9000\u8fd8\u3002\u730e\u4eba\u8c37\u662f\u5c11\u6570\u51e0\u5bb6\u5c0f\u9152\u5e84\u4ecd\u53ef\u514d\u8d39\u54c1\u9152\u7684\u5730\u65b9\u4e4b\u4e00\u3002" },
        { title: "\u65e5\u51fa\u65f6\u5206\u4e58\u5750\u70ed\u6c14\u7403", description: "Balloon Aloft\u548cBeyond Ballooning\u6bcf\u5929\u9ece\u660e\u90fd\u4f1a\u5728\u8461\u8404\u56ed\u4e0a\u7a7a\u8d77\u98de\u30021\u5c0f\u65f6\u7684\u98de\u884c\u63a0\u8fc7\u8584\u96fe\u4e2d\u7684\u8461\u8404\u85e4\uff0c\u80cc\u666f\u662f\u5e03\u7f57\u80af\u5df4\u514b\u5c71\u8109\uff0c\u7f8e\u4e0d\u80dc\u6536\u3002\u542b\u9999\u69df\u65e9\u9910\u3002$335 AUD\u8d77\u3002" },
        { title: "\u5728\u9152\u5e84\u9910\u5385\u4eab\u7528\u5348\u9910", description: "Muse Kitchen\u3001Bistro Molines\u548cEXP. Restaurant\u662f\u5176\u4e2d\u7684\u4f7c\u4f7c\u8005 \u2014 \u6bcf\u9053\u83dc\u90fd\u642d\u914d\u730e\u4eba\u8c37\u8461\u8404\u9152\u3002\u5468\u672b\u5348\u9910\u9700\u63d0\u524d\u6570\u5468\u9884\u8ba2\u3002Muse\u4f9b\u4e24\u4eba\u4eab\u7528\u7684\u7f8a\u80a9\u8089\u582a\u79f0\u4f20\u5947\u3002" },
        { title: "\u54c1\u9274\u5976\u916a\u4e0e\u5de7\u514b\u529b", description: "\u730e\u4eba\u8c37\u5976\u916a\u516c\u53f8\u548cCocoa Nymph\u63d0\u4f9b\u642d\u914d\u54c1\u9274\u4f53\u9a8c\u3002\u5976\u916a\u516c\u53f8\u7684\u5e03\u91cc\u5976\u916a\u914d\u8d5b\u7f8e\u84c9\u662f\u4e00\u79cd\u7b80\u5355\u7684\u4eab\u53d7\u3002Cocoa Nymph\u5728\u5468\u672b\u4e3e\u529e\u5de7\u514b\u529b\u4e0e\u8461\u8404\u9152\u642d\u914d\u6d3b\u52a8\u3002" },
        { title: "\u5728\u730e\u4eba\u84b8\u998f\u5382\u54c1\u9274\u6e05\u9152", description: "\u6fb3\u5927\u5229\u4e9a\u4e3a\u6570\u4e0d\u591a\u7684\u6e05\u9152\u751f\u4ea7\u5546\u4e4b\u4e00\uff0c\u4f7f\u7528\u672c\u5730\u5927\u7c73\u548c\u730e\u4eba\u8c37\u7684\u6c34\u3002\u54c1\u9274\u5ba4\u8bbe\u5728\u4e00\u5ea7\u5386\u53f2\u60a0\u4e45\u7684\u7802\u5ca9\u5efa\u7b51\u5185\uff0c\u8fd9\u91cc\u7684\u6e05\u9152\u642d\u914d\u672c\u5730\u751f\u869d\u51fa\u5947\u5730\u7f8e\u5473\u3002" },
        { title: "\u4e58\u5750\u9a6c\u8f66\u7a7f\u884c\u8461\u8404\u56ed", description: "\u4e00\u79cd\u5b89\u9759\u800c\u6d6a\u6f2b\u7684\u6e38\u89c8\u8461\u8404\u56ed\u65b9\u5f0f \u2014 Clydesdale Horse Drawn Carriages\u5728\u6ce2\u79d1\u5c14\u5bbe\u7684\u8461\u8404\u56ed\u63d0\u4f9b30\u5206\u949f\u548c1\u5c0f\u65f6\u7684\u9a6c\u8f66\u6e38\u89c8\u3002\u65e5\u843d\u65f6\u6bb5\u8bf7\u5728\u7ebf\u9884\u8ba2\uff08\u5e38\u5e38\u552e\u7f44\uff09\u3002" },
        { title: "\u5728\u730e\u4eba\u8c37\u5929\u6587\u53f0\u89c2\u661f", description: "\u6bcf\u5468\u516d\u665a\u5bf9\u516c\u4f17\u5f00\u653e \u2014 \u62e5\u6709\u730e\u4eba\u8c37\u5730\u533a\u6700\u6697\u7684\u591c\u7a7a\u3002\u67b6\u8bbe\u597d\u7684\u671b\u8fdc\u955c\u3001\u4e13\u4e1a\u5411\u5bfc\uff0c\u4ee5\u53ca\u7528\u6fc0\u5149\u7b14\u5bfc\u89c8\u7684\u5357\u5929\u661f\u5ea7\u4e4b\u65c5\u3002\u5728\u54c1\u9152\u4e00\u5929\u540e\uff0c\u8fd9\u662f\u4e00\u9879\u72ec\u7279\u7684\u591c\u95f4\u6d3b\u52a8\u3002" },
      ],
    en: [
      { title: "Wine tasting at a classic cellar door", description: "Start at Audrey Wilkinson (iconic Semillon views) or Brokenwood (renowned Shiraz). Most cellar doors charge $10–$15 AUD for a tasting flight of 4–6 wines, refunded on purchase. The Hunter is one of the few places where you can still taste for free at smaller producers." },
      { title: "Hot air balloon ride at sunrise", description: "Balloon Aloft and Beyond Ballooning both launch daily over the vineyards at dawn. The 1-hour flight over misty vines with the Brokenback Range in the background is magical. Champagne breakfast included. From $335 AUD." },
      { title: "Lunch at a winery restaurant", description: "Muse Kitchen, Bistro Molines, and EXP. Restaurant are the standouts — every dish paired with a Hunter wine. Book weeks ahead for weekend lunch. Muse's lamb shoulder for two is legendary." },
      { title: "Cheese and chocolate tasting", description: "The Hunter Valley Cheese Company and Cocoa Nymph offer paired tasting experiences. The Brie and Semillon pairing at the Cheese Company is a simple pleasure. Cocoa Nymph runs chocolate-and-wine sessions on weekends." },
      { title: "Sake tasting at the Hunter Distillery", description: "One of Australia's few sake producers, using local rice and Hunter water. The tasting room is inside a historic sandstone building and the sake pairs surprisingly well with the local oysters." },
      { title: "Horse-drawn carriage ride through the vines", description: "A quiet, romantic way to see the vineyards — Clydesdale Horse Drawn Carriages run 30-minute and 1-hour tours through the Pokolbin vineyards. Book online for sunset slots (they sell out)." },
      { title: "Stargazing at the Hunter Valley Observatory", description: "Public viewing nights on Saturdays — the darkest skies in the Hunter region. Telescopes set up, expert guides, and a laser-guided tour of the southern constellations. A unique evening activity after a day of wine." },
    ],
    ko: [
      { title: "클래식 셀러 도어 와인 테이스팅", description: "Audrey Wilkinson(아이코닉 Semillon 전망) 또는 Brokenwood(유명 Shiraz)에서 시작. 대부분 셀러 도어는 4~6종 테이스팅 플라이트에 $10~$15 AUD, 구매 시 환불. 헌터는 소규모 생산자에서 무료 테이스팅이 아직 가능한 몇 안 되는 곳." },
      { title: "일출 열기구 체험", description: "Balloon Aloft와 Beyond Ballooning이 매일 새벽 포도원 상공에서 운항. 안개 낀 포도원 위의 1시간 비행, Brokenback 산맥 배경의 마법 같은 경험. 샴페인 조식 포함. $335 AUD부터." },
      { title: "와이너리 레스토랑 점심", description: "Muse Kitchen, Bistro Molines, EXP. Restaurant가 대표적 — 모든 요리가 헌터 와인과 페어링. 주말 점심은 몇 주 전 예약 필수. Muse의 양고기 숄더 투인원이 전설적." },
      { title: "치즈와 초콜릿 테이스팅", description: "Hunter Valley Cheese Company와 Cocoa Nymph에서 페어링 테이스팅 제공. Cheese Company의 브리와 Semillon 페어링은 단순한 즐거움. Cocoa Nymph는 주말에 초콜릿-와인 세션 운영." },
      { title: "Hunter Distillery 사케 테이스팅", description: "호주 몇 안 되는 사케 생산지, 로컬 쌀과 헌터 물 사용. 역사적인 사암 건물 내 테이스팅 룸, 사케가 지역 굴과 놀랍게 잘 어울림." },
      { title: "포도원 마차 투어", description: "조용하고 로맨틱하게 포도원을 둘러보는 방법 — Clydesdale Horse Drawn Carriages가 Pokolbin 포도원 30분/1시간 투어 운영. 일몰 시간대 온라인 예약(매진됨)." },
      { title: "Hunter Valley 천문대 별빛 감상", description: "토요일 공개 관측의 밤 — 헌터 지역에서 가장 어두운 하늘. 망원경 설치, 전문 가이드, 남쪽 별자리 레이저 투어. 와인 하루를 마무리하는 독특한 저녁 활동." },
    ]
  },
  proTips: {
    ja: [
        { tip: "\u904b\u8ee2\u4ee3\u884c\u30b5\u30fc\u30d3\u30b9\u304b\u30c4\u30a2\u30fc\u3092\u4e88\u7d04\u3059\u308b", detail: "\u9031\u672b\u306f\u30cf\u30f3\u30bf\u30fc\u30fb\u30a8\u30af\u30b9\u30d7\u30ec\u30b9\u30a6\u30a7\u30a4\u3067RBT\u306e\u691c\u554f\u304c\u3088\u304f\u884c\u308f\u308c\u307e\u3059\u3002\u904b\u8ee2\u4ee3\u884c\u30b5\u30fc\u30d3\u30b9\u306f1\u65e5$50\u301c$80\u307b\u3069\u3067\u3001\u98f2\u9152\u904b\u8ee2\u306e\u7f70\u91d1\u3088\u308a\u306f\u308b\u304b\u306b\u5b89\u304f\u6e08\u307f\u307e\u3059\u3002\u3044\u3063\u305d\u30c4\u30a2\u30fc\u3092\u4e88\u7d04\u3059\u308b\u306e\u3082\u624b\u3067\u3059\u3002" },
        { tip: "1\u65e5\u306b5\u3064\u4ee5\u4e0a\u306e\u30bb\u30e9\u30fc\u30fb\u30c9\u30a2\u3092\u56de\u308d\u3046\u3068\u3057\u306a\u3044", detail: "\u30c6\u30a4\u30b9\u30c6\u30a3\u30f3\u30b0\u75b2\u308c\u306f\u672c\u5f53\u306b\u3042\u308a\u307e\u3059 \u2014 5\u3064\u76ee\u306e\u30d5\u30e9\u30a4\u30c8\u3092\u904e\u304e\u308b\u3068\u5473\u899a\u306f\u920d\u308a\u3001\u3069\u306e\u30ef\u30a4\u30f3\u3082\u540c\u3058\u5473\u306b\u611f\u3058\u3089\u308c\u3066\u304d\u307e\u3059\u3002\u30b9\u30bf\u30a4\u30eb\u306e\u7570\u306a\u308b\u751f\u7523\u8005\u30924\u301c5\u3064\u9078\u3073\uff08\u5927\u578b\u3001\u30d6\u30c6\u30a3\u30c3\u30af\u3001\u30aa\u30fc\u30ac\u30cb\u30c3\u30af\u3001\u84b8\u7559\u6240\u3092\u3072\u3068\u3064\u305a\u3064\uff09\u3001\u3086\u3063\u304f\u308a\u697d\u3057\u307f\u307e\u3057\u3087\u3046\u3002" },
        { tip: "\u30cf\u30f3\u30bf\u30fc\u30fb\u30a8\u30af\u30b9\u30d7\u30ec\u30b9\u30a6\u30a7\u30a4\u306f\u6709\u6599", detail: "M15\u30cf\u30f3\u30bf\u30fc\u30fb\u30a8\u30af\u30b9\u30d7\u30ec\u30b9\u30a6\u30a7\u30a4\u306f\u7247\u9053\u7d04$7 AUD\u306e\u901a\u884c\u6599\u304c\u304b\u304b\u308a\u307e\u3059\u3002\u901a\u884c\u7528\u306e\u30bf\u30b0\u304c\u306a\u3051\u308c\u3070\u3001\u6570\u65e5\u4ee5\u5185\u306b\u767b\u9332\u6240\u6709\u8005\u3078\u8acb\u6c42\u66f8\u304c\u9001\u3089\u308c\u307e\u3059 \u2014 \u305d\u306e\u5206\u3082\u8a08\u7b97\u306b\u5165\u308c\u3066\u304a\u304d\u307e\u3057\u3087\u3046\u3002" },
        { tip: "\u30bb\u30b9\u30ce\u30c3\u30af\u3067\u306f\u306a\u304f\u30dd\u30b3\u30eb\u30d3\u30f3\u306b\u6cca\u307e\u308b", detail: "\u30bb\u30b9\u30ce\u30c3\u30af\u306f\u8eca\u306710\u5206\u306e\u30b5\u30fc\u30d3\u30b9\u30fb\u30bf\u30a6\u30f3\u3067\u5bbf\u6cca\u8cbb\u306f\u5b89\u3044\u306e\u3067\u3059\u304c\u3001\u30dd\u30b3\u30eb\u30d3\u30f3\u306b\u6cca\u307e\u308c\u3070\u3076\u3069\u3046\u7551\u306e\u4e2d\u3067\u76ee\u899a\u3081\u3001\u6b69\u3044\u3066\u8a66\u98f2\u306b\u884c\u304d\u3001\u904b\u8ee2\u305b\u305a\u306b\u5915\u98df\u3092\u3068\u308c\u307e\u3059\u3002\u591a\u5c11\u306e\u8ffd\u52a0\u8cbb\u7528\u306b\u898b\u5408\u3046\u4fa1\u5024\u304c\u3042\u308a\u307e\u3059\u3002" },
      ],
    zh: [
        { tip: "\u9884\u8ba2\u4ee3\u9a7e\u670d\u52a1\u6216\u5bfc\u89c8\u56e2", detail: "\u5468\u672b\u730e\u4eba\u9ad8\u901f\u516c\u8def\u4e0a\u5e38\u6709RBT\u9152\u7cbe\u68c0\u6d4b\u7ad9\u3002\u4ee3\u9a7e\u670d\u52a1\u4e00\u5929\u7ea6$50\u2013$80\uff0c\u6bd4\u9152\u9a7e\u7684\u4ee3\u4ef7\u4fbf\u5b9c\u5f97\u591a\u3002\u6216\u8005\u5e72\u8106\u9884\u8ba2\u4e00\u4e2a\u5bfc\u89c8\u56e2\u3002" },
        { tip: "\u4e00\u5929\u5185\u4e0d\u8981\u5b89\u6392\u8d85\u8fc75\u5bb6\u9152\u7a96", detail: "\u54c1\u9152\u75b2\u52b3\u662f\u771f\u5b9e\u5b58\u5728\u7684 \u2014 \u5230\u7b2c\u4e94\u8f6e\u54c1\u9274\u65f6\uff0c\u5473\u857e\u5df2\u7ecf\u9ebb\u6728\uff0c\u6bcf\u79cd\u9152\u559d\u8d77\u6765\u90fd\u4e00\u6837\u3002\u6311\u90094\u20135\u5bb6\u98ce\u683c\u4e0d\u540c\u7684\u751f\u4ea7\u5546\uff08\u4e00\u5bb6\u5927\u578b\u3001\u4e00\u5bb6\u7cbe\u54c1\u3001\u4e00\u5bb6\u6709\u673a\u3001\u4e00\u5bb6\u84b8\u998f\u5382\uff09\uff0c\u4ece\u5bb9\u54c1\u5473\u3002" },
        { tip: "\u730e\u4eba\u9ad8\u901f\u516c\u8def\u662f\u6536\u8d39\u7684", detail: "M15\u730e\u4eba\u9ad8\u901f\u516c\u8def\u5355\u7a0b\u901a\u884c\u8d39\u7ea6$7 AUD\u3002\u5982\u679c\u6ca1\u6709\u7535\u5b50\u6536\u8d39\u6807\u7b7e\uff0c\u8d26\u5355\u4f1a\u5728\u51e0\u5929\u5185\u5bc4\u7ed9\u8f66\u8f86\u767b\u8bb0\u4eba \u2014 \u8bb0\u5f97\u628a\u8fd9\u7b14\u8d39\u7528\u7b97\u8fdb\u53bb\u3002" },
        { tip: "\u4f4f\u5728\u6ce2\u79d1\u5c14\u5bbe\uff0c\u800c\u4e0d\u662f\u585e\u65af\u8bfa\u514b", detail: "\u585e\u65af\u8bfa\u514b\u662f10\u5206\u949f\u8f66\u7a0b\u5916\u7684\u670d\u52a1\u5c0f\u9547\uff0c\u4f4f\u5bbf\u66f4\u4fbf\u5b9c\uff1b\u4f46\u4f4f\u5728\u6ce2\u79d1\u5c14\u5bbe\u610f\u5473\u7740\u5728\u8461\u8404\u56ed\u4e2d\u9192\u6765\uff0c\u6b65\u884c\u5373\u53ef\u53bb\u54c1\u9152\uff0c\u5403\u665a\u996d\u4e5f\u4e0d\u7528\u5f00\u8f66\u3002\u591a\u82b1\u7684\u94b1\u503c\u5f97\u3002" },
      ],
    en: [
      { tip: "Book a designated driver service or tour", detail: "RBT checkpoints are frequent on the Hunter Expressway on weekends. A designated driver service costs about $50–$80 for the day and is far cheaper than a DUI. Or just book a tour." },
      { tip: "Don't try to visit more than 5 cellar doors in a day", detail: "Tasting fatigue is real — after the fifth flight, your palate is shot and every wine starts tasting the same. Pick 4–5 producers across different styles (one big, one boutique, one organic, one distillery) and take your time." },
      { tip: "The Hunter Expressway has tolls", detail: "The M15 Hunter Expressway has a toll of about $7 AUD each way. If you don't have a toll tag, the invoice will be sent to the registered owner within days — factor it in." },
      { tip: "Stay in Pokolbin, not Cessnock", detail: "Cessnock is the service town 10 minutes away with cheaper accommodation, but staying in Pokolbin means waking up in the vineyards, walking to tastings, and having dinner without driving. The extra cost is worth it." },
    ],
    ko: [
      { tip: "지정 운전자 서비스 또는 투어 예약", detail: "주말 헌터 익스프레스웨이에서 음주 단속 자주 있음. 지정 운전자 서비스는 하루 $50~$80 AUD로 DUI보다 훨씬 저렴. 아니면 투어를 예약하세요." },
      { tip: "하루 5개 이상 셀러 도어 방문하지 않기", detail: "테이스팅 피로는 현실 — 다섯 번째 플라이트 이후엔 미각이 무뎌져 모든 와인이 똑같이 느껴짐. 다른 스타일의 4~5개 생산자를 골라(대형, 부티크, 유기농, 증류주) 여유 있게 즐기세요." },
      { tip: "헌터 익스프레스웨이 통행료", detail: "M15 헌터 익스프레스웨이 편도 통행료 약 $7 AUD. 통행 태그가 없으면 며칠 내로 등록 소유자에게 청구서 발송 — 미리 계산하세요." },
      { tip: "Cessnock 아닌 Pokolbin에 숙박", detail: "Cessnock은 10분 거리의 서비스 타운으로 저렴한 숙소가 있지만, Pokolbin에 머물면 포도원에서 아침을 맞고 도보로 테이스팅하고 운전 없이 저녁 식사 가능. 추가 비용 가치 있음." },
    ]
  },
  attractions: [
    {
      name: { en: "Audrey Wilkinson Winery", ja: "オードリー・ウィルキンソン・ワイナリー", zh: "奥黛丽·威尔金森酒庄", ko: "오드리 윌킨슨 와이너리" },
      blurb: {
        en: "One of the Hunter's oldest wineries (1866), with cellar-door tastings of Semillon and Shiraz overlooking the Brokenback Range. Picnic lawn included.", ja: "ハンターで最も古いワイナリーのひとつ（1866年）。ブロークンバック山脈を望むセラー・ドアでセミヨンとシラーズの試飲が楽しめます。ピクニック用の芝生もあります。", zh: "猎人谷最古老的酒庄之一（1866年），在俯瞰布罗肯巴克山脉的酒窖品鉴赛美蓉和西拉。还有野餐草坪。",
        ko: "헌터에서 가장 오래된 와이너리 중 하나(1866), 브로큰백 산맥을 바라보며 세미뇽과 시라즈 테이스팅. 피크닉 잔디밭 포함.",
      },
      time: { en: "1–2 hrs", ja: "1〜2時間", zh: "1–2小时", ko: "1~2시간" },
      cost: { en: "$15–$25 AUD (tasting flight)", ja: "$15〜$25 AUD（テイスティング・フライト）", zh: "$15–$25 AUD（品鉴套餐）", ko: "$15~$25 AUD (테이스팅 콩보)" },
    },
    {
      name: { en: "Hunter Valley Gardens", ja: "ハンター・バレー・ガーデンズ", zh: "猎人谷花园", ko: "헌터 밸리 가든" },
      blurb: {
        en: "60+ acres of themed gardens — Storybook, Rose, Sunken — plus a 3-day Christmas Lights event during winter that draws families from across NSW.", ja: "60エーカーを超えるテーマガーデン — ストーリーブック、ローズ、サンケン — があり、冬には3日間のクリスマス・ライト・イベントが開かれ、NSW中から家族連れが訪れます。", zh: "60多英亩的主题花园 — 童话花园、玫瑰园、下沉花园 — 冬季还有为期3天的圣诞灯光秀，吸引新南威尔士州各地的家庭前来。",
        ko: "60에이커가 넘는 테마 가든 — 동화, 장미, sunken — 겨울에는 3일간 진행되는 크리스마스 라이트 이벤트가 NSW 전역에서 가족 단위 방문객을 끌어모읍니다.",
      },
      time: { en: "2–4 hrs", ja: "2〜4時間", zh: "2–4小时", ko: "2~4시간" },
      cost: { en: "$32 AUD adult / $19 AUD child", ja: "大人 $32 AUD / 子供 $19 AUD", zh: "成人 $32 AUD / 儿童 $19 AUD", ko: "성인 $32 AUD / 어린이 $19 AUD" },
    },
    {
      name: { en: "Hot air balloon at sunrise", ja: "日の出の熱気球", zh: "日出热气球", ko: "일출 핫에어볼론" },
      blurb: {
        en: "Balloon Aloft and Beyond Ballooning both run 1hr sunrise flights over the vineyards, with a champagne breakfast on landing. Book ahead — these sell out weekends.", ja: "Balloon AloftとBeyond Ballooningはどちらもぶどう畑の上空を飛ぶ1時間の日の出フライトを運行しており、着陸後にはシャンパン・ブレックファスト付き。事前予約を — 週末は売り切れます。", zh: "Balloon Aloft和Beyond Ballooning都提供1小时的日出飞行，飞越葡萄园，降落后还有香槟早餐。请提前预订 — 周末常会售罄。",
        ko: "Balloon Aloft와 Beyond Ballooning 모두 포도원 위에서 1시간 일출 비행을 운영하며, 착륙 후 샴페인 조식 제공. 사전 예약 필수 — 주말에는 매진.",
      },
      time: { en: "3–4 hrs (incl. breakfast)", ja: "3〜4時間（朝食含む）", zh: "3–4小时（含早餐）", ko: "3~4시간 (조식 포함)" },
      cost: { en: "From $335 AUD per person", ja: "1人 $335 AUDから", zh: "每人 $335 AUD起", ko: "1인 $335 AUD부터" },
    },
    {
      name: { en: "Maitland Gaol", ja: "メイトランド刑務所", zh: "梅特兰监狱", ko: "메이틀랜드 교도소" },
      blurb: {
        en: "A working prison from 1848 to 1998, now a museum you walk through on a self-guided audio tour — cell blocks, the exercise yards, the gallows. Adult tickets are about $20 and the tour takes a solid two hours.",
        ja: "1848年から1998年まで実際に使われた刑務所で、今は音声ガイドの自助ツアーで歩く博物館 — 独房棟、運動場、絞首台。大人約$20、見学はたっぷり2時間。",
        zh: "1848年至1998年间使用的真监狱，如今是可自助语音导览的博物馆——牢房区、放风场、绞架。成人票约 $20，参观要扎扎实实两小时。",
        ko: "1848년부터 1998년까지 쓰인 실제 교도소로, 지금은 오디오 셀프 투어로 걷는 박물관 — 독방동, 운동장, 교수대. 성인 약 $20, 관람은 꼬박 두 시간.",
      },
      time: { en: "2 hrs", ja: "2時間", zh: "2小时", ko: "2시간" },
      cost: { en: "$20 adult, $12 child", ja: "大人$20、子供$12", zh: "成人 $20、儿童 $12", ko: "성인 $20, 어린이 $12" },
    },
    {
      name: { en: "Morpeth village", ja: "モーペス村", zh: "莫珀斯村", ko: "모페스 마을" },
      blurb: {
        en: "An 1820s river port that kept its sandstone storefronts, pubs and wharf, now filled with shops, a lolly counter and a decent bakery. Walk down to the Hunter River at the end of the street; it is a flat, easy hour or two.",
        ja: "砂岩の店構え、パブ、桟橋を残した1820年代の河港で、今は店、キャンディ売り場、まともなパン屋が並びます。通りの突き当たりでハンター川へ下れます。平坦で気楽な1〜2時間。",
        zh: "一座保留了砂岩店面、酒馆和码头的1820年代河港，如今满是店铺、糖果柜和不错的面包房。走到街尾可下到亨特河；平地好走，一两小时足矣。",
        ko: "사암 점포, 펍, 부두를 남긴 1820년대 강항구로 지금은 상점, 사탕 카운터, 괜찮은 빵집이 있음. 거리 끝에서 헌터 강으로 내려갈 수 있음. 평지로 편한 한두 시간.",
      },
      time: { en: "2 hrs", ja: "2時間", zh: "2小时", ko: "2시간" },
      cost: { en: "Free", ja: "無料", zh: "免费", ko: "무료" },
    },
    {
      name: { en: "Wollombi Tavern", ja: "ウォロンビ・タバーン", zh: "沃伦比酒馆", ko: "월롬비 태번" },
      blurb: {
        en: "The 1867 pub at the centre of Wollombi, known for Dr Jurd's Jungle Juice and plain good counter meals in the beer garden. It is 40 minutes from Pokolbin on the Tourist Drive 33 run and makes a proper stop on the loop.",
        ja: "ウォロンビの中心にある1867年のパブで、ドクター・ジャードのジャングル・ジュースと、ビアガーデンの素朴でうまいカウンターミールで知られます。ポコルビンからツーリスト・ドライブ33で40分、周回コースの適切な立ち寄り先。",
        zh: "沃伦比村中心的1867年老酒馆，以Dr Jurd's Jungle Juice和啤酒花园里朴实好吃的吧台餐闻名。从波科尔宾走33号观光道40分钟，是环线上的正经一站。",
        ko: "월롬비 중심의 1867년 펍으로 닥터 저드의 정글 주스와 비어 가든의 소박하고 맛있는 카운터 식사로 유명. 포콜빈에서 투어리스트 드라이브 33으로 40분, 순환 코스의 제대로 된 정차지.",
      },
      time: { en: "1–1.5 hrs", ja: "1〜1.5時間", zh: "1–1.5小时", ko: "1~1.5시간" },
      cost: { en: "Meals $20–35", ja: "食事$20〜35", zh: "餐食 $20–35", ko: "식사 $20~35" },
    },
  ],
};

export default hunterValley;
