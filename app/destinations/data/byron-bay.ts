import type { Destination } from "./types.ts";

export const byronBay: Destination = {
  slug: "byron-bay",
  name: { en: "Byron Bay", ja: "バイロン・ベイ", zh: "拜伦湾", ko: "바이론 베이" },
  tagline: { en: "Australia's most famous beach town", ja: "オーストラリアで最も有名なビーチタウン", zh: "澳大利亚最著名的海滨小镇", ko: "호주에서 가장 유명한 해변 타운" },
  // Cape Byron Lighthouse + Wategos Bay — Wikimedia Commons (CC BY-SA)
  heroImg: "/images/Wategos_Bay_and_the_Byron_Bay_Lighthouse.jpg",
  cardImg: "/images/Wategos_Bay_and_the_Byron_Bay_Lighthouse.jpg",
  accentColor: "bg-orange-500",
  region: "Northern NSW",
  lastUpdated: "2026-10-15",
  tripLength: "longer",
  description: {
    en: "Australia's most famous beach town sits at the easternmost point of the mainland, where the lighthouse looks out across the Pacific. Byron combines surf culture, rainforests, farm-to-table food, and a genuinely relaxed pace of life. Cape Byron walking track takes you past the lighthouse, kangaroos on the headland, and spectacular coastal views. The hinterland has waterfalls, crystal-clear swimming holes, and the famous Crystal Castle.", ja: "オーストラリアで最も有名なビーチタウンは本土最東端にあり、灯台が太平洋を見渡しています。バイロンはサーフ文化、熱帯雨林、ファーム・トゥ・テーブルの料理、そして心からゆったりした暮らしのペースを併せ持っています。ケープ・バイロン・ウォーキング・トラックでは、灯台、岬にいるカンガルー、そして素晴らしい海岸の眺めを巡ります。内陸には滝、透き通った水の泳ぎ場、そして有名なクリスタル・キャッスルがあります。", zh: "澳大利亚最著名的海滨小镇坐落于大陆最东端，灯塔远眺太平洋。拜伦融合了冲浪文化、雨林、从农场到餐桌的美食，以及真正悠闲的生活节奏。拜伦角步道带您经过灯塔、海岬上的袋鼠和壮观的海岸景色。内陆有瀑布、清澈见底的游泳水潭和著名的水晶城堡。",
    ko: "호주에서 가장 유명한 해변 타운은 본토 최동단 끝에 자리잡고, 등대가 태평양을 바라봅니다. 바이론은 서핑 문화, 열대우림, 농장에서 식탁으로 이어지는 음식, 그리고 진정한 여유로운 삶의 속도를 결합합니다. 케이프 바이론 워킹 트랙은 등대, 헤드랜드의 캥거루, 그리고 환상적인 해안 경치를 지나갑니다. 내륙에는 폭포, 수정같이 맑은 수영장, 그리고 유명한 크리스털 캐슬이 있습니다."
  },
  highlights: [
    { en: "Cape Byron Lighthouse & walking track", ja: "ケープ・バイロン灯台＆ウォーキング・トラック", zh: "拜伦角灯塔与步道", ko: "케이프 바이런 등대 & 워킹 트랙", icon: "mountain" },
    { en: "Surfing at Main Beach or The Pass", ja: "メイン・ビーチまたはザ・パスでのサーフィン", zh: "在Main Beach或The Pass冲浪", ko: "메인 비치 또는 더 패스 서핑", icon: "swim" },
    { en: "Hinterland waterfalls & swimming holes", ja: "内陸の滝と泳ぎ場", zh: "内陆瀑布与游泳水潭", ko: "내륙 폭포 & 수영장", icon: "swim" },
    { en: "Farmers markets & organic food", ja: "ファーマーズマーケットとオーガニック食品", zh: "农夫市集与有机食品", ko: "파머스 마켓 & 유기농 음식", icon: "utensils" },
  ],
  bestTime: { en: "Sep–Nov (whales + warm, fewer crowds) or Mar–May (warm sea)", ja: "9〜11月（クジラ＋暖かく人が少ない）または3〜5月（暖かい海）", zh: "9月至11月（鲸鱼＋温暖、人少）或3月至5月（海水温暖）", ko: "9~11월 (고래 + 따뜻하고 한산) 또는 3~5월 (따뜻한 바다)" },
  gettingThere: { en: "Fly Sydney→Ballina (1hr, $100 AUD–200), then shuttle (30min). Or drive via Pacific Hwy (8–9hrs).", ja: "シドニー→バリナへ空路（1時間、$100〜$200 AUD）、その後シャトル（30分）。またはPacific Highway経由で車（8〜9時間）。", zh: "乘飞机从悉尼→巴利纳（1小时，$100-$200 AUD），再乘班车（30分钟）。或经Pacific Highway自驾（8至9小时）。", ko: "시드니→발리나 항공 (1시간, $100 AUD~200) 후 셔틀 (30분). 또는 Pacific Highway 운전 (8~9시간)." },
  suggestedDays: { en: "4–7 days (weekend minimum, week unlocks the hinterland)", ja: "4〜7日（最低でも週末、1週間あれば内陸まで）", zh: "4至7天（至少一个周末，一周可玩遍内陆）", ko: "4~7일 (최소 주말, 일주일이면 내륙까지)" },
  howToGetThere: {
    en: "**By air:** The most practical option for most visitors. Fly from Sydney to Ballina Airport (1 hour, from $100 AUD one-way with Jetstar or Rex). From Ballina, a shuttle bus runs to Byron Bay (30 min, ~$25 AUD). Byron Easy Bus and local shuttles meet every flight.\n\n**By car:** Drive via the Pacific Highway (M1) north — it's about 8–9 hours from Sydney without stops. The road is good but long. Break it at Port Macquarie or Coffs Harbour. Parking in Byron is notoriously expensive ($6–$10/hr in the town centre) — many accommodation options include a parking spot.\n\n**By bus:** Greyhound and Premier run daily coaches from Sydney to Byron Bay (12+ hours, ~$80 AUD). An overnight bus saves a night's accommodation but isn't comfortable. Budget option only.\n\n**By train:** The closest station is Casino (2 hrs by connecting bus from Byron), or Brisbane (3 hrs north). Neither is convenient.", ja: "**空路で：** 多くの旅行者にとって最も実用的な選択肢です。シドニーからバリナ空港へ（1時間、ジェットスターまたはレックスで片道$100 AUDから）。バリナからバイロン・ベイまでシャトルバスがあります（30分、約$25 AUD）。Byron Easy Busと地元のシャトルがすべての便に合わせて運行しています。\\n\\n**車で：** Pacific Highway（M1）を北へ — シドニーから休憩なしで約8〜9時間です。道路は良好ですが長いです。ポート・マッコーリーかコフス・ハーバーで休憩しましょう。バイロンの駐車は悪名高いほど高額です（中心部で1時間$6〜$10）— 多くの宿泊施設に駐車スペースが含まれています。\\n\\n**バスで：** グレイハウンドとプレミアがシドニーからバイロン・ベイまで毎日運行しています（12時間以上、約$80 AUD）。夜行バスは宿泊費を1泊分節約できますが快適ではありません。予算重視の選択肢です。\\n\\n**列車で：** 最寄り駅はカジノ（バイロンから連絡バスで2時間）、またはブリスベン（北へ3時間）。どちらも便利とは言えません。", zh: "**飞机：** 对大多数游客来说最实用。从悉尼飞往巴利纳机场（1小时，捷星或雷克斯单程$100 AUD起）。从巴利纳有班车前往拜伦湾（30分钟，约$25 AUD）。Byron Easy Bus和本地班车会配合所有航班时刻运营。\\n\\n**自驾：** 沿Pacific Highway（M1）北上——从悉尼不停车约8至9小时。路况良好但路程很长。可在麦夸里港或科夫斯港稍作休息。拜伦的停车费出了名地贵（市中心每小时$6-$10）——很多住宿含停车位。\\n\\n**巴士：** 灰狗和Premier每天有从悉尼开往拜伦湾的长途车（12小时以上，约$80 AUD）。夜班车可省一晚住宿费，但并不舒适。仅适合预算有限的旅客。\\n\\n**火车：** 最近的火车站是卡西诺（从拜伦乘接驳巴士2小时），或布里斯班（向北3小时）。两者都不方便。",
    ko: "**항공:** 대부분 방문객에게 가장 실용적인 옵션. 시드니에서 발리나 공항까지 (1시간, Jetstar 또는 Rex 편도 $100 AUD부터). 발리나에서 Byron Bay까지 셔틀버스 (30분, ~$25 AUD). Byron Easy Bus와 로컬 셔틀이 모든 항공편에 맞춰 운행.\n\n**자동차:** Pacific Highway(M1) 북쪽으로 — 쉬지 않고 시드니에서 약 8~9시간. 도로 상태는 좋지만 깁니다. Port Macquarie나 Coffs Harbour에서 휴식. Byron 주차는 악명 높게 비쌈(시내 $6~$10/시간) — 많은 숙소에 주차 공간 포함.\n\n**버스:** Greyhound와 Premier가 시드니에서 Byron Bay까지 매일 운행 (12+시간, ~$80 AUD). 야간 버스는 숙박비 절약되지만 편안하지 않음. 예산 옵션.\n\n**기차:** 가장 가까운 역은 Casino(Byron에서 연결 버스 2시간), 또는 브리즈번(북쪽 3시간). 둘 다 편리하지 않음."
  },
  bestTimeDetailed: {
    en: "**Spring (Sep–Nov):** The sweet spot. Warm weather (22–28°C), whale migration peaking in September, and the Byron Bay Bluesfest in October. Fewer crowds than summer, water is warm enough for swimming from mid-October. This is when Byron is at its best.\n\n**Summer (Dec–Feb):** Peak season — hot (28–33°C), humid, and crowded. The town is packed, accommodation is 2–3x normal prices, and you'll need to book months ahead. The beaches are beautiful but busy. The pasar malam (night markets) run weekly.\n\n**Autumn (Mar–May):** A lovely transition. The water is still warm from summer, the crowds drop off after Easter, and the hinterland waterfalls are flowing. Perfect for hiking. The Byron Bay International Film Festival runs in March.\n\n**Winter (Jun–Aug):** The quietest time. Too cold for extended swimming (18–20°C water) but perfect for whale watching, coastal walks, and enjoying the cafes without queues. Accommodation prices drop significantly. The lighthouse walks are crisp and clear.", ja: "**春（9〜11月）：** ベストシーズン。暖かい気候（22〜28℃）、9月にピークを迎えるクジラの回遊、10月のバイロン・ベイ・ブルースフェスト。夏より人が少なく、10月中旬からは泳げるほど水温も上がります。バイロンが最も輝く季節です。\\n\\n**夏（12〜2月）：** ピークシーズン — 暑く（28〜33℃）、湿気が多く、混雑します。町は人でいっぱい、宿泊料は通常の2〜3倍で、数か月前の予約が必要です。ビーチは美しいですが混んでいます。夜市（パサール・マラム）が毎週開催されます。\\n\\n**秋（3〜5月）：** 美しい移行期。夏の名残で水温はまだ暖かく、イースターを過ぎると人出が減り、内陸の滝が流れています。ハイキングに最適。3月にはバイロン・ベイ国際映画祭が開催されます。\\n\\n**冬（6〜8月）：** 最も静かな時期。長時間の水泳には寒すぎますが（水温18〜20℃）、ホエールウォッチング、海岸散策、行列のないカフェを楽しむのに最高です。宿泊料金は大きく下がります。灯台の遊歩道は澄んで爽快です。", zh: "**春季（9月至11月）：** 最佳时节。天气温暖（22至28°C），9月鲸鱼洄游达到高峰，10月有拜伦湾蓝调节。人流少于夏季，10月中旬起水温适合游泳。这是拜伦最美的时节。\\n\\n**夏季（12月至2月）：** 旺季——炎热（28至33°C）、潮湿且拥挤。镇上人满为患，住宿价格是平时的2至3倍，需提前数月预订。海滩很美但人多。夜市每周举办。\\n\\n**秋季（3月至5月）：** 宜人的过渡季。海水仍留有夏日的温暖，复活节后游客减少，内陆瀑布水量充沛。非常适合徒步。3月举办拜伦湾国际电影节。\\n\\n**冬季（6月至8月）：** 最安静的时节。不适合长时间游泳（水温18至20°C），但非常适合观鲸、海岸漫步和不用排队的咖啡馆。住宿价格大幅下降。灯塔步道清爽明快。",
    ko: "**봄 (9~11월):** 최적기. 따뜻한 날씨(22~28°C), 9월 고래 이동 절정, 10월 Byron Bay Bluesfest. 여름보다 인파 적고 10월 중순부터 수영 가능. Byron이 가장 좋은 계절.\n\n**여름 (12~2월):** 성수기 — 덥고(28~33°C), 습하고, 붐빔. 마을은 인파, 숙소는 2~3배 가격, 몇 달 전 예약 필수. 해변은 아름답지만 사람 많음. 파사르 말람(야시장) 매주 운영.\n\n**가을 (3~5월):** 아름다운 전환기. 수온이 여름의 따뜻함 유지, 부활절 이후 인파 감소, 내륙 폭포가 흐름. 트레킹에 완벽. 3월 Byron Bay 국제 영화제.\n\n**겨울 (6~8월):** 가장 한산한 시기. 장시간 수영에는 너무 추움(수온 18~20°C). 하지만 고래 관찰, 해안 산책, 줄 없는 카페에 완벽. 숙소 가격 대폭 하락. 등대 산책로는 맑고 상쾌함."
  },
  topThingsToDo: {
    ja: [
        { title: "\u65e5\u306e\u51fa\u306b\u30b1\u30fc\u30d7\u30fb\u30d0\u30a4\u30ed\u30f3\u706f\u53f0\u3092\u6b69\u304f", description: "\u30ad\u30e3\u30d7\u30c6\u30f3\u30fb\u30af\u30c3\u30af\u5c55\u671b\u53f0\u304b\u3089\u30aa\u30fc\u30b9\u30c8\u30e9\u30ea\u30a2\u672c\u571f\u6700\u6771\u7aef\u307e\u3067\u30013.7km\u306e\u5468\u56de\u30b3\u30fc\u30b9\u3067\u3059\u3002\u65e5\u306e\u51fa\u306e\u6642\u9593\u306b\u8a2a\u308c\u307e\u3057\u3087\u3046 \u2014 \u706f\u53f0\u306b\u5f53\u305f\u308b\u5149\u3001\u30af\u30b8\u30e9\uff086\u301c10\u6708\uff09\u3001\u5cac\u306b\u4f4f\u307f\u3064\u3044\u305f\u30ab\u30f3\u30ac\u30eb\u30fc\u304c\u3001\u65e9\u8d77\u304d\u3059\u308b\u4fa1\u5024\u3092\u751f\u307f\u307e\u3059\u3002\u306e\u3093\u3073\u308a\u6b69\u3044\u30662\u6642\u9593\u3092\u898b\u3066\u304a\u304d\u307e\u3057\u3087\u3046\u3002" },
        { title: "\u30b6\u30fb\u30d1\u30b9\u307e\u305f\u306f\u30e1\u30a4\u30f3\u30fb\u30d3\u30fc\u30c1\u3067\u30b5\u30fc\u30d5\u30a3\u30f3", description: "\u30b6\u30fb\u30d1\u30b9\u306f\u30d0\u30a4\u30ed\u30f3\u3067\u6700\u3082\u6709\u540d\u306a\u53f3\u65b9\u5411\u306e\u30dd\u30a4\u30f3\u30c8\u30d6\u30ec\u30a4\u30af\u3067\u3059 \u2014 \u4e2d\u7d1a\u8005\u306b\u5b89\u5b9a\u3057\u305f\u6ce2\u304c\u7acb\u3061\u307e\u3059\u3002\u30e1\u30a4\u30f3\u30fb\u30d3\u30fc\u30c1\u306f\u521d\u5fc3\u8005\u306b\u5411\u3044\u3066\u3044\u307e\u3059\u3002\u30b1\u30fc\u30d7\u3067\u306e\u30dc\u30fc\u30c9\u306e\u30ec\u30f3\u30bf\u30eb\u306f2\u6642\u9593\u3067$25\u301c$40 AUD\u3002\u3069\u3061\u3089\u306e\u30d3\u30fc\u30c1\u3067\u3082\u30ec\u30c3\u30b9\u30f3\u3092\u53d7\u3051\u3089\u308c\u307e\u3059\u3002" },
        { title: "\u5185\u9678\u306e\u6edd\u3092\u5de1\u308b", description: "\u30df\u30cb\u30e7\u30f3\u30fb\u30d5\u30a9\u30fc\u30eb\u30ba\uff08\u8eca\u306730\u5206\uff09\u3001\u30ad\u30ec\u30f3\u30fb\u30d5\u30a9\u30fc\u30eb\u30ba\uff0815\u5206\uff09\u3001\u30d7\u30ed\u30c6\u30b9\u30bf\u30fc\u30ba\u30fb\u30d5\u30a9\u30fc\u30eb\u30ba\uff0845\u5206\uff09\u304c\u969b\u7acb\u3063\u3066\u3044\u307e\u3059 \u2014 \u3044\u305a\u308c\u3082\u6edd\u58fa\u306b\u6cf3\u304e\u5834\u304c\u3042\u308a\u307e\u3059\u3002\u30df\u30cb\u30e7\u30f3\u30fb\u30d5\u30a9\u30fc\u30eb\u30ba\u306f\u843d\u5dee100m\u3067\u3001\u4e0b\u306e\u6df5\u306b\u306f\u30ab\u30e2\u30ce\u30cf\u30b7\u304c\u751f\u606f\u3057\u3066\u3044\u307e\u3059\u3002" },
        { title: "\u30ef\u30c6\u30b4\u30b9\u30fb\u30d3\u30fc\u30c1\u307e\u3067\u6b69\u304f", description: "\u706f\u53f0\u306e\u3059\u3050\u4e0b\u306b\u3042\u308b\u3001\u5b88\u3089\u308c\u305f\u5165\u308a\u6c5f\u3067\u3059 \u2014 \u7a4f\u3084\u304b\u306a\u6d77\u3001\u3084\u308f\u3089\u304b\u306a\u7802\u3001\u305d\u3057\u3066\u3059\u3070\u3089\u3057\u3044\u30ab\u30d5\u30a7\u3002\u753a\u306e\u4e2d\u5fc3\u304b\u3089\u6025\u306a\u5742\u3092\u4e0b\u3063\u3066\u5f92\u6b6915\u5206\u3001\u307e\u305f\u306f\u706f\u53f0\u306b\u99d0\u8eca\u3057\u3066\u6b69\u3044\u3066\u4e0b\u308a\u307e\u3059\u3002\u767e\u4e07\u30c9\u30eb\u306e\u773a\u3081\u3092\u6301\u3064\u30d3\u30fc\u30c1\u3067\u3059\u3002" },
        { title: "\u30d0\u30a4\u30ed\u30f3\u30fb\u30d9\u30a4\u30fb\u30d5\u30a1\u30fc\u30de\u30fc\u30ba\u30fb\u30de\u30fc\u30b1\u30c3\u30c8\u3092\u8997\u304f", description: "\u6bce\u9031\u6728\u66dc\u65e5\u306e\u671d\u3001\u30d0\u30c8\u30e9\u30fc\u30fb\u30b9\u30c8\u30ea\u30fc\u30c8\u30fb\u30ea\u30b6\u30fc\u30d6\u3067\u958b\u304b\u308c\u307e\u3059 \u2014 \u30aa\u30fc\u30ac\u30cb\u30c3\u30af\u306e\u8fb2\u7523\u7269\u3001\u624b\u4f5c\u308a\u30d1\u30f3\u3001\u5730\u5143\u306e\u30cf\u30c1\u30df\u30c4\u3001\u305d\u3057\u3066\u6709\u540d\u306a\u30d0\u30a4\u30ed\u30f3\u30fb\u30d9\u30a4\u306e\u30b3\u30fc\u30d2\u30fc\u30fb\u30ab\u30fc\u30c8\u3002\u30c4\u30a2\u30fc\u30d0\u30b9\u304c\u7740\u304f\u524d\u306e\u5348\u524d8\u6642\u307e\u3067\u306b\u7740\u304f\u3068\u3001\u3088\u3044\u54c1\u3092\u9078\u3079\u307e\u3059\u3002" },
        { title: "\u30af\u30ea\u30b9\u30bf\u30eb\u30fb\u30ad\u30e3\u30c3\u30b9\u30eb\uff06\u30b7\u30e3\u30f3\u30d0\u30e9\u30fb\u30ac\u30fc\u30c7\u30f3\u30ba\u3092\u8a2a\u308c\u308b", description: "\u5185\u9678\u3078\u8eca\u306715\u5206 \u2014 \u5de8\u5927\u306a\u6c34\u6676\uff08\u4e16\u754c\u6700\u5927\u7d1a\u306e\u3082\u306e\u3082\u3042\u308a\u307e\u3059\uff09\u3001\u8ff7\u8def\u3001\u305d\u3057\u3066\u71b1\u5e2f\u96e8\u6797\u306e\u5ead\u5712\u3002\u30ab\u30d5\u30a7\u3067\u306f\u3059\u3070\u3089\u3057\u3044\u30aa\u30fc\u30ac\u30cb\u30c3\u30af\u6599\u7406\u304c\u5473\u308f\u3048\u307e\u3059\u3002\u534a\u65e5\u306f\u898b\u3066\u304a\u304d\u307e\u3057\u3087\u3046\u3002\u30d4\u30fc\u30b9\u30dd\u30fc\u30eb\u306e\u6797\u306f\u601d\u3044\u304c\u3051\u305a\u5fc3\u3092\u6253\u3061\u307e\u3059\u3002" },
        { title: "\u6e7e\u5185\u3067\u30a4\u30eb\u30ab\u3068\u4e00\u7dd2\u306b\u30ab\u30e4\u30c3\u30af", description: "Go Sea Kayak\u304c\u30e1\u30a4\u30f3\u30fb\u30d3\u30fc\u30c1\u304b\u30893\u6642\u9593\u306e\u30ac\u30a4\u30c9\u4ed8\u304d\u30d1\u30c9\u30eb\u3092\u904b\u884c\u3057\u3066\u3044\u307e\u3059 \u2014 \u6e7e\u5185\u3067\u306f\u30a4\u30eb\u30ab\u304c\u3088\u304f\u30ab\u30e4\u30c3\u30af\u306e\u8107\u3092\u6cf3\u304e\u307e\u3059\u3002\u591c\u660e\u3051\u306e\u30d1\u30c9\u30eb\u306f\u9b54\u6cd5\u306e\u3088\u3046\u3067\u3059\u3002\u7d4c\u9a13\u306f\u4e0d\u8981\u3067\u3001\u9053\u5177\u306f\u3059\u3079\u3066\u7528\u610f\u3057\u3066\u304f\u308c\u307e\u3059\u3002" },
      ],
    zh: [
        { title: "\u65e5\u51fa\u65f6\u5206\u8d70\u62dc\u4f26\u89d2\u706f\u5854\u6b65\u9053", description: "\u4ece\u5e93\u514b\u8239\u957f\u89c2\u666f\u53f0\u5230\u6fb3\u5927\u5229\u4e9a\u5927\u9646\u6700\u4e1c\u7aef\u76843.7\u516c\u91cc\u73af\u7ebf\u3002\u8d76\u5728\u65e5\u51fa\u65f6\u62b5\u8fbe \u2014 \u706f\u5854\u4e0a\u7684\u6668\u5149\u3001\u9cb8\u9c7c\uff086\u6708\u81f310\u6708\uff09\u4ee5\u53ca\u6d77\u5cac\u4e0a\u5e38\u9a7b\u7684\u888b\u9f20\uff0c\u8ba9\u65e9\u8d77\u503c\u5f97\u3002\u4ee5\u60a0\u95f2\u7684\u8282\u594f\u9884\u75592\u5c0f\u65f6\u3002" },
        { title: "\u5728The Pass\u6216\u4e3b\u6d77\u6ee9\u51b2\u6d6a", description: "The Pass\u662f\u62dc\u4f26\u6700\u8457\u540d\u7684\u53f3\u624b\u5b9a\u70b9\u6d6a \u2014 \u6d6a\u51b5\u7a33\u5b9a\uff0c\u9002\u5408\u4e2d\u7ea7\u51b2\u6d6a\u8005\u3002\u4e3b\u6d77\u6ee9\u66f4\u9002\u5408\u521d\u5b66\u8005\u3002\u5728\u6d77\u5cac\u79df\u51b2\u6d6a\u677f2\u5c0f\u65f6$25\u2013$40 AUD\u3002\u4e24\u7247\u6d77\u6ee9\u90fd\u6709\u51b2\u6d6a\u8bfe\u7a0b\u3002" },
        { title: "\u63a2\u7d22\u5185\u9646\u7011\u5e03", description: "\u7c73\u5c3c\u6069\u7011\u5e03\uff08\u8f66\u7a0b30\u5206\u949f\uff09\u3001\u57fa\u4f26\u7011\u5e03\uff0815\u5206\u949f\uff09\u548c\u666e\u7f57\u7279\u65af\u7279\u7011\u5e03\uff0845\u5206\u949f\uff09\u6700\u4e3a\u51fa\u8272 \u2014 \u6bcf\u4e00\u5904\u5e95\u90e8\u90fd\u6709\u53ef\u6e38\u6cf3\u7684\u6c34\u6f6d\u3002\u7c73\u5c3c\u6069\u7011\u5e03\u843d\u5dee100\u7c73\uff0c\u4e0b\u65b9\u6c34\u6f6d\u4e2d\u751f\u6d3b\u7740\u9e2d\u5634\u517d\u3002" },
        { title: "\u6b65\u884c\u524d\u5f80\u74e6\u7279\u6208\u65af\u6d77\u6ee9", description: "\u706f\u5854\u6b63\u4e0b\u65b9\u7684\u907f\u98ce\u6d77\u6e7e \u2014 \u6c34\u9762\u5e73\u9759\u3001\u6c99\u8d28\u7ec6\u8f6f\uff0c\u8fd8\u6709\u4e00\u5bb6\u5f88\u68d2\u7684\u5496\u5561\u9986\u3002\u4ece\u9547\u4e2d\u5fc3\u6cbf\u9661\u5761\u6b65\u884c15\u5206\u949f\u5373\u5230\uff0c\u4e5f\u53ef\u4ee5\u628a\u8f66\u505c\u5728\u706f\u5854\u5904\u518d\u8d70\u4e0b\u53bb\u3002\u5750\u62e5\u767e\u4e07\u7ea7\u7f8e\u666f\u7684\u6d77\u6ee9\u3002" },
        { title: "\u901b\u62dc\u4f26\u6e7e\u519c\u592b\u5e02\u96c6", description: "\u6bcf\u5468\u56db\u4e0a\u5348\u5728\u5df4\u7279\u52d2\u8857\u4fdd\u62a4\u533a \u2014 \u6709\u673a\u519c\u4ea7\u54c1\u3001\u624b\u5de5\u9762\u5305\u3001\u672c\u5730\u8702\u871c\uff0c\u4ee5\u53ca\u8457\u540d\u7684\u62dc\u4f26\u6e7e\u5496\u5561\u8f66\u30028\u70b9\u524d\u5230\u624d\u80fd\u6311\u5230\u6700\u597d\u7684\uff0c\u8d76\u5728\u65c5\u6e38\u5927\u5df4\u62b5\u8fbe\u4e4b\u524d\u3002" },
        { title: "\u53c2\u89c2\u6c34\u6676\u57ce\u5821\u4e0e\u9999\u5df4\u62c9\u82b1\u56ed", description: "\u9a71\u8f6615\u5206\u949f\u8fdb\u5165\u5185\u9646 \u2014 \u5de8\u5927\u7684\u6c34\u6676\uff08\u6709\u4e9b\u662f\u4e16\u754c\u4e0a\u6700\u5927\u7684\uff09\u3001\u4e00\u5ea7\u8ff7\u5bab\uff0c\u4ee5\u53ca\u96e8\u6797\u82b1\u56ed\u3002\u5496\u5561\u9986\u4f9b\u5e94\u51fa\u8272\u7684\u6709\u673a\u98df\u7269\u3002\u9884\u7559\u534a\u5929\u65f6\u95f4\u3002\u548c\u5e73\u67f1\u6797\u4ee4\u4eba\u610f\u5916\u5730\u52a8\u5bb9\u3002" },
        { title: "\u5728\u6e7e\u5185\u4e0e\u6d77\u8c5a\u4e00\u8d77\u5212\u76ae\u5212\u8247", description: "Go Sea Kayak\u4ece\u4e3b\u6d77\u6ee9\u51fa\u53d1\uff0c\u63d0\u4f9b3\u5c0f\u65f6\u7684\u76ae\u5212\u8247\u5bfc\u89c8 \u2014 \u6d77\u8c5a\u5e38\u5728\u6e7e\u5185\u4e0e\u76ae\u5212\u8247\u5e76\u6e38\u3002\u9ece\u660e\u65f6\u5206\u7684\u5212\u884c\u7f8e\u5982\u68a6\u5883\u3002\u65e0\u9700\u4efb\u4f55\u7ecf\u9a8c\uff0c\u4ed6\u4eec\u63d0\u4f9b\u5168\u90e8\u88c5\u5907\u3002" },
      ],
    en: [
      { title: "Cape Byron Lighthouse walk at sunrise", description: "The 3.7km loop from the Captain Cook lookout to the easternmost point of mainland Australia. Get there for sunrise — the light on the lighthouse, the whales (Jun–Oct), and the resident kangaroos on the headland make it worth the early alarm. Allow 2 hours at a leisurely pace." },
      { title: "Surf at The Pass or Main Beach", description: "The Pass is Byron's most famous right-hand point break — consistent waves for intermediate surfers. Main Beach is better for beginners. Board hire from the Cape is $25–$40 AUD for 2 hours. Lessons available on both beaches." },
      { title: "Explore the hinterland waterfalls", description: "Minyon Falls (30-minute drive), Killen Falls (15 min), and Protesters Falls (45 min) are the standouts — each with a swimming hole at the base. Minyon Falls has a 100m drop and a platypus population in the pool below." },
      { title: "Walk to Wategos Beach", description: "The sheltered cove just below the lighthouse — calm water, soft sand, and a great café. It's a 15-minute walk from the town centre down a steep hill, or park at the lighthouse and walk down. The beach with the million-dollar views." },
      { title: "Browse the Byron Bay Farmers Market", description: "Every Thursday morning at the Butler Street Reserve — organic produce, artisan bread, local honey, and the famous Byron Bay coffee cart. Get there by 8am for the best selection before the tour buses arrive." },
      { title: "Visit the Crystal Castle & Shambhala Gardens", description: "A 15-minute drive into the hinterland — giant crystals (some of the largest in the world), a labyrinth, and rainforest gardens. The café serves excellent organic food. Allow half a day. The peace-pole grove is unexpectedly moving." },
      { title: "Kayak with dolphins in the bay", description: "Go Sea Kayak runs 3-hour guided paddles from the Main Beach — dolphins often swim alongside the kayaks in the bay. The dawn paddle is magical. No experience needed, and they provide all gear." },
    ],
    ko: [
      { title: "일출 케이프 바이런 등대 산책", description: "캡틴 쿡 전망대에서 호주 본토 최동단까지 3.7km 둘레. 일출을 위해 일찍 가세요 — 등대의 빛, 고래(6~10월), 헤드랜드의 캥거루가 일찍 일어난 보답을 합니다. 여유롭게 2시간 소요." },
      { title: "The Pass 또는 Main Beach 서핑", description: "The Pass는 Byron에서 가장 유명한 오른쪽 포인트 브레이크 — 중급자에게 일관된 파도. Main Beach는 초보자에게 더 좋음. Cape에서 보드 대여 2시간 $25~$40 AUD. 두 해변에서 레슨 가능." },
      { title: "내륙 폭포 탐험", description: "Minyon Falls(30분 운전), Killen Falls(15분), Protesters Falls(45분)가 대표적 — 각각 수영장이 있음. Minyon Falls는 100m 낙차와 아래 웅덩이의 오리너구리 개체군으로 유명." },
      { title: "Wategos Beach 산책", description: "등대 아래 보호된 후미 — 잔잔한 바다, 부드러운 모래, 좋은 카페. 시내에서 가파른 언덕을 내려와 15분, 또는 등대에 주차하고 도보. 백만 달러 뷰의 해변." },
      { title: "Byron Bay 파머스 마켓", description: "매주 목요일 오전 Butler Street Reserve — 유기농 농산물, 수제 빵, 로컬 꿀, 유명한 Byron Bay 커피 카트. 투어 버스 도착 전인 오전 8시까지 방문." },
      { title: "Crystal Castle & Shambhala Gardens 방문", description: "내륙으로 15분 운전 — 거대 수정(세계 최대급), 미로, 열대우림 정원. 카페는 훌륭한 유기농 음식 제공. 반나절 예정. 평화의 기둥 그로브는 예상외로 감동적." },
      { title: "만에서 돌고래와 카약", description: "Go Sea Kayak이 Main Beach에서 3시간 가이드 패들 운영 — 돌고래가 종종 카약 옆을 헤엄침. 새벽 패들은 마법 같음. 경험 불필요, 모든 장비 제공." },
    ]
  },
  proTips: {
    ja: [
        { tip: "\u5272\u5f15\u306b\u306f\u30d0\u30a4\u30ed\u30f3\u30fb\u30d9\u30a4\u30fb\u30d1\u30b9\u3092\u624b\u306b\u5165\u308c\u308b", detail: "\u30c7\u30b8\u30bf\u30eb\u30fb\u30d1\u30b9\uff08$49 AUD\uff09\u3067\u300130\u4ee5\u4e0a\u306e\u5730\u5143\u306e\u5e97\u304c\u5272\u5f15\u306b\u306a\u308a\u307e\u3059 \u2014 \u30dc\u30fc\u30c9\u306e\u30ec\u30f3\u30bf\u30eb\u3001\u98df\u4e8b\u3001\u706f\u53f0\u306a\u3069\u3002\u6709\u6599\u306e\u30a2\u30af\u30c6\u30a3\u30d3\u30c6\u30a3\u30922\u3064\u4ee5\u4e0a\u3059\u308b\u306a\u3089\u3001\u3082\u3068\u306f\u53d6\u308c\u307e\u3059\u3002" },
        { tip: "\u98df\u4e8b\u306f\u753a\u306e\u4e2d\u5fc3\u3092\u907f\u3051\u308b", detail: "\u30e1\u30a4\u30f3\u30fb\u30b9\u30c8\u30ea\u30fc\u30c8\u306e\u30ec\u30b9\u30c8\u30e9\u30f3\u306f\u5024\u6bb5\u304c\u9ad8\u3059\u304e\u308b\u89b3\u5149\u5ba2\u5411\u3051\u306e\u5e97\u3067\u3059\u30025\u5206\u6b69\u3044\u3066\u30a4\u30f3\u30c0\u30b9\u30c8\u30ea\u30a2\u30eb\u30fb\u30a8\u30b9\u30c6\u30fc\u30c8\uff08\u30a2\u30fc\u30c4\u30fb\u30a2\u30f3\u30c9\u30fb\u30a4\u30f3\u30c0\u30b9\u30c8\u30ea\u30fc\u30fb\u30a8\u30b9\u30c6\u30fc\u30c8\uff09\u3078\u884c\u3051\u3070\u3001\u672c\u5f53\u306e\u30d0\u30a4\u30ed\u30f3\u304c\u3042\u308a\u307e\u3059 \u2014 Three Blue Ducks\u3001Combi\u3001FOLK\u304c\u969b\u7acb\u3063\u3066\u3044\u307e\u3059\u3002" },
        { tip: "\u590f\u3067\u3082\u4e0a\u7740\u3092\u6301\u3063\u3066\u304f\u308b", detail: "\u30d0\u30a4\u30ed\u30f3\u306f\u6d77\u6cbf\u3044\u306b\u3042\u308b\u305f\u3081\u3001\u4e00\u5e74\u3092\u901a\u3057\u3066\u591c\u306f\u6dbc\u3057\u304f\u306a\u308a\u307e\u3059\u300233\u2103\u306e\u65e5\u3067\u3082\u3001\u6d77\u98a8\u3067\u5348\u5f8c9\u6642\u306b\u306f16\u2103\u307e\u3067\u4e0b\u304c\u308b\u3053\u3068\u304c\u3042\u308a\u307e\u3059\u3002\u5915\u98df\u306b\u306f\u7fbd\u7e54\u308b\u3082\u306e\u304c\u4e00\u679a\u5fc5\u8981\u3067\u3059\u3002" },
        { tip: "\u30a4\u30d9\u30f3\u30c8\u304c\u3042\u308b\u6642\u671f\u306f\u6570\u304b\u6708\u524d\u304b\u3089\u5bbf\u3092\u4e88\u7d04\u3059\u308b", detail: "Bluesfest\uff08\u30a4\u30fc\u30b9\u30bf\u30fc\uff09\u3001\u5927\u6666\u65e5\u3001\u5b66\u6821\u306e\u4f11\u6687\u306e\u6642\u671f\u306f\u3001\u30d0\u30a4\u30ed\u30f3\u306f3\u301c6\u304b\u6708\u524d\u304b\u3089\u4e88\u7d04\u3067\u57cb\u307e\u308a\u307e\u3059\u3002\u65e5\u7a0b\u306b\u878d\u901a\u304c\u304d\u304f\u306a\u3089\u3001\u5b63\u7bc0\u306e\u5408\u9593\u306e\u9759\u304b\u306a\u9031\u304c\u6700\u3082\u304a\u5f97\u3067\u3059 \u2014 5\u6708\u306811\u6708\u304c\u72d9\u3044\u76ee\u3067\u3059\u3002" },
      ],
    zh: [
        { tip: "\u8d2d\u4e70\u62dc\u4f26\u6e7e\u901a\u7968\u4eab\u53d7\u6298\u6263", detail: "\u7535\u5b50\u901a\u7968\uff08$49 AUD\uff09\u53ef\u572830\u591a\u5bb6\u672c\u5730\u5546\u6237\u4eab\u53d7\u6298\u6263 \u2014 \u5305\u62ec\u51b2\u6d6a\u677f\u79df\u8d41\u3001\u9910\u996e\u548c\u706f\u5854\u3002\u5982\u679c\u4f60\u8981\u53c2\u52a02\u9879\u4ee5\u4e0a\u4ed8\u8d39\u6d3b\u52a8\uff0c\u5c31\u80fd\u56de\u672c\u3002" },
        { tip: "\u5403\u996d\u522b\u53bb\u9547\u4e2d\u5fc3\u4e3b\u8857", detail: "\u4e3b\u8857\u4e0a\u7684\u9910\u5385\u4ef7\u683c\u865a\u9ad8\uff0c\u4e13\u5751\u6e38\u5ba2\u3002\u6b65\u884c5\u5206\u949f\u5230\u5de5\u4e1a\u533a\uff08\u827a\u672f\u4e0e\u5de5\u4e1a\u533a\uff09\uff0c\u90a3\u91cc\u624d\u662f\u771f\u6b63\u7684\u62dc\u4f26 \u2014 Three Blue Ducks\u3001Combi\u548cFOLK\u6700\u4e3a\u51fa\u8272\u3002" },
        { tip: "\u5373\u4f7f\u590f\u5929\u4e5f\u8981\u5e26\u4e00\u4ef6\u5916\u5957", detail: "\u62dc\u4f26\u4e34\u6d77\u7684\u4f4d\u7f6e\u610f\u5473\u7740\u4e00\u5e74\u56db\u5b63\u591c\u665a\u90fd\u4f1a\u53d8\u51c9\u3002\u5373\u4f7f33\u00b0C\u7684\u4e00\u5929\uff0c\u5230\u665a\u4e0a9\u70b9\u4e5f\u53ef\u80fd\u968f\u6d77\u98ce\u964d\u523016\u00b0C\u3002\u5403\u665a\u996d\u65f6\u9700\u8981\u52a0\u4e00\u4ef6\u3002" },
        { tip: "\u9022\u6d3b\u52a8\u8981\u63d0\u524d\u6570\u6708\u9884\u8ba2\u4f4f\u5bbf", detail: "\u84dd\u8c03\u8282\uff08\u590d\u6d3b\u8282\uff09\u3001\u8de8\u5e74\u591c\u548c\u5b66\u6821\u5047\u671f\u4f1a\u8ba9\u62dc\u4f26\u7684\u4f4f\u5bbf\u63d0\u524d3\u20136\u4e2a\u6708\u8ba2\u6ee1\u3002\u5982\u679c\u65f6\u95f4\u7075\u6d3b\uff0c\u6de1\u5b63\u4e2d\u95f4\u7684\u5b89\u9759\u51e0\u5468\u6027\u4ef7\u6bd4\u6700\u9ad8 \u2014 5\u6708\u548c11\u6708\u662f\u6700\u4f73\u65f6\u673a\u3002" },
      ],
    en: [
      { tip: "Get a Byron Bay Pass for discounts", detail: "The digital pass ($49 AUD) gives you discounts at 30+ local businesses — including board hire, meals, and the lighthouse. If you're doing 2+ paid activities, it pays for itself." },
      { tip: "Skip the main town centre for food", detail: "The main street restaurants are overpriced tourist traps. Walk 5 minutes to the Industrial Estate (Arts and Industry Estate) for the real Byron — Three Blue Ducks, Combi, and FOLK are the standouts." },
      { tip: "Bring a jumper even in summer", detail: "Byron's coastal location means it gets cool at night year-round. Even a 33°C day can drop to 16°C by 9pm with the sea breeze. You'll need a layer for dinner." },
      { tip: "Book accommodation months ahead for events", detail: "Bluesfest (Easter), NYE, and the school holidays book out Byron 3–6 months in advance. If you're flexible, the quiet weeks between seasons offer the best value — May and November are the sweet spot." },
    ],
    ko: [
      { tip: "Byron Bay Pass 할인 받기", detail: "디지털 패스($49 AUD)로 30개 이상 로컬 업체 할인 — 보드 대여, 식사, 등대 포함. 유료 활동 2개 이상 하면 본전 뽑음." },
      { tip: "음식은 시내 말고 산업단지로", detail: "메인 스트리트 레스토랑은 비싼 관광객 함정. Industrial Estate(Arts and Industry Estate)로 5분만 걸어가면 진짜 Byron — Three Blue Ducks, Combi, FOLK 추천." },
      { tip: "여름에도 재킷 챙기기", detail: "Byron의 해안 위치는 연중 밤에 서늘해짐. 33°C 낮도 해풍으로 오후 9시면 16°C까지 떨어질 수 있음. 저녁에는 겉옷 필요." },
      { tip: "이벤트 기간은 몇 달 전 예약", detail: "Bluesfest(부활절), NYE, 방학 시즌은 3~6개월 전에 Byron 만석. 여유 있다면 시즌 사이의 조용한 주가 최고 — 5월과 11월이 최적기." },
    ]
  },
  attractions: [
    {
      name: { en: "Cape Byron Lighthouse walk", ja: "ケープ・バイロン灯台ウォーク", zh: "拜伦角灯塔步道", ko: "케이프 바이론 등대 트레킹" },
      blurb: {
        en: "3.7km loop from the Captain Cook lookout through rainforest to the easternmost lighthouse on the Australian mainland — whale-spotting between June and October.", ja: "キャプテン・クック展望台から熱帯雨林を通り、オーストラリア本土最東端の灯台までの3.7kmの周回コース — 6月から10月はホエールウォッチングが楽しめます。", zh: "从库克船长观景台穿过雨林，通往澳大利亚大陆最东端灯塔的3.7公里环线——6月至10月可观赏鲸鱼。",
        ko: "캡틴 쿡 전망대에서 우림을 지나 호주 본토 최동단 등대까지 3.7km 둘레 산책 — 6~10월에는 고래 관찰 가능.",
      },
      time: { en: "2 hrs (loop)", ja: "2時間（周回）", zh: "2小时（环线）", ko: "2시간 (둘레)" },
      cost: { en: "Free", ja: "無料", zh: "免费", ko: "무료" },
    },
    {
      name: { en: "Main Beach sunrise surf", ja: "メインビーチの日の出サーフィン", zh: "主海滩日出冲浪", ko: "메인 비치 일출 서핑" },
      blurb: {
        en: "Beginner-friendly waves year-round at Main Beach; the Pass is the locals' right-hand point break. Board hire on the Cape is around $40 AUD for 2 hours.", ja: "メインビーチでは一年を通して初心者に優しい波が立つ。ザ・パスは地元の人に愛される右方向のポイントブレイク。ケープでのボードレンタルは2時間で約$40 AUD。", zh: "主海滩全年都有适合初学者的海浪；The Pass 是当地人喜爱的右手定点浪点。海岬一带的冲浪板租赁两小时约 $40 AUD。",
        ko: "메인 비치는 연중 초보자 친화적 파도; The Pass는 현지인들 포인트 브레이크. 케이프 지역에서 보드 대여 2시간 약 $40 AUD.",
      },
      time: { en: "2 hrs", ja: "2時間", zh: "2小时", ko: "2시간" },
      cost: { en: "Free if you have a board", ja: "ボード持参なら無料", zh: "自带冲浪板则免费", ko: "보드 지참 시 무료" },
    },
    {
      name: { en: "Crystal Castle & Shambhala Gardens", ja: "クリスタル・キャッスル＆シャンバラ・ガーデンズ", zh: "水晶城堡与香巴拉花园", ko: "크리스털 캐슬 & 샴발라 가든" },
      blurb: {
        en: "Crystal-castle gardens in the hinterland — two giant crystals (claimed among the largest in the world), a rainforest walk, and a peace-pole grove. Allow half a day.", ja: "内陸のクリスタル・キャッスルの庭園 — 世界最大級とされる2本の巨大な水晶、熱帯雨林の散策路、ピースポールの林。半日は見ておきたい。", zh: "内陆的水晶城堡花园 — 两根巨大的水晶（号称世界最大之一）、一条雨林步道，以及一片和平柱林。建议预留半天时间。",
        ko: "내륙의 크리스털 캐슬 정원 — 세계 최대 규모로 알려진 두 거대 수정, 우림 산책, 평화의 기둥 그로브 포함. 반나절 예정.",
      },
      time: { en: "3–4 hrs", ja: "3–4時間", zh: "3–4 小时", ko: "3~4시간" },
      cost: { en: "From $58 AUD (check website for current pricing)", ja: "$58 AUDから（最新価格はウェブサイトでご確認ください）", zh: "$58 AUD 起（请查看网站了解最新价格）", ko: "$58 AUD부터 (사이트에서 최신 가격 확인)" },
    },
    {
      name: { en: "Tallow Beach & Broken Head", ja: "タロウ・ビーチ＆ブロークン・ヘッド", zh: "塔洛海滩与断头角", ko: "탤로 비치 & 브로큰 헤드" },
      blurb: {
        en: "Six kilometres of unpatrolled sand south of town, then the rainforest of Broken Head reserve and the 20-minute Three Sisters track down to Kings Beach. Bring your own shade and water; the car park at Broken Head takes a park-use fee.",
        ja: "町の南6kmの監視員なしの砂浜、その先にブロークン・ヘッド保護区の雨林とキングス・ビーチへ下る20分のスリー・シスターズ・トラック。日陰と水は持参。ブロークン・ヘッドの駐車場は公園利用料がかかります。",
        zh: "镇南6公里无人巡逻的沙滩，再往外是断头角保护区的雨林，以及下行至国王海滩的20分钟三姐妹步道。自备遮阳和水；断头角停车场收取公园使用费。",
        ko: "마을 남쪽 6km의 무인 순찰 모래사장, 그 너머 브로큰 헤드 보호구역 우림과 킹스 비치로 내려가는 20분 삼자매 트랙. 그늘과 물 지참. 브로큰 헤드 주차장은 공원 이용료 있음.",
      },
      time: { en: "2–3 hrs", ja: "2〜3時間", zh: "2–3小时", ko: "2~3시간" },
      cost: { en: "$8 vehicle entry at Broken Head", ja: "ブロークン・ヘッドで車1台$8", zh: "断头角每车 $8", ko: "브로큰 헤드 차량당 $8" },
    },
    {
      name: { en: "The Farm Byron Bay", ja: "ザ・ファーム・バイロン・ベイ", zh: "拜伦湾农场（The Farm）", ko: "더 팜 바이런 베이" },
      blurb: {
        en: "A working farm on Ewingsdale Road with pigs, chickens and a market garden, plus the Three Blue Ducks restaurant and a sourdough bakery. Free to walk the kids' trail; parking is $10 and weekend tables need booking.",
        ja: "ユーイングスデール路の現役農場で、豚、鶏、市場菜園があり、スリー・ブルー・ダックスとサワードウのパン屋も入っています。キッズ・トレイルは無料、駐車は$10、週末の席は予約を。",
        zh: "埃文斯代尔路上的真农庄，有猪、鸡和菜园，还有Three Blue Ducks餐厅与酸面团面包房。儿童步道免费，停车$10，周末餐位需预订。",
        ko: "유잉스데일 로드의 현역 농장으로 돼지, 닭, 텃밭이 있고 스리 블루 덕스와 사워도우 빵집도 있음. 키즈 트레일은 무료, 주차 $10, 주말 테이블은 예약 필요.",
      },
      time: { en: "1.5–2 hrs", ja: "1.5〜2時間", zh: "1.5–2小时", ko: "1.5~2시간" },
      cost: { en: "Free entry; $10 parking", ja: "入場無料、駐車$10", zh: "入场免费；停车 $10", ko: "입장 무료; 주차 $10" },
    },
    {
      name: { en: "Stone & Wood brewery", ja: "ストーン・アンド・ウッド醸造所", zh: "Stone & Wood 酿酒厂", ko: "스톤 & 우드 브루어리" },
      blurb: {
        en: "The brewery that made Byron synonymous with Pacific Ale, with a tasting room and booked tours through the brewhouse. Tours run on set days and include tastings; the bar pours everything on tap.",
        ja: "バイロンをペールエールの代名詞にした醸造所で、テイスティングルームと予約制の醸造所ツアーがあります。ツアーは決まった曜日で試飲付き、バーは全ビールを樽から注ぎます。",
        zh: "让拜伦湾与Pacific Ale画上等号的酒厂，设有品鉴室和需预约的酒厂参观。参观只在固定日期开放并含品鉴；酒吧所有啤酒均从酒头现打。",
        ko: "바이런을 페일 에일의 대명사로 만든 양조장. 시음실과 예약제 브루하우스 투어가 있음. 투어는 정해진 요일에 시음 포함, 바는 모든 맥주를 생탭으로 따름.",
      },
      time: { en: "1–1.5 hrs", ja: "1〜1.5時間", zh: "1–1.5小时", ko: "1~1.5시간" },
      cost: { en: "Tours from $30; bar free entry", ja: "ツアー$30から、バー入場無料", zh: "参观 $30 起；酒吧入场免费", ko: "투어 $30부터; 바 입장 무료" },
    },
  ],
};

export default byronBay;
