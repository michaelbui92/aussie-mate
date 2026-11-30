import type { Destination } from "./types.ts";

export const portStephens: Destination = {
  slug: "port-stephens",
  name: { en: "Port Stephens", ja: "ポート・スティーブンス", zh: "史蒂芬港", ko: "포트 스테판스" },
  tagline: { en: "Dolphin capital & the biggest sand dunes in the southern hemisphere", ja: "イルカの都と南半球最大の砂丘", zh: "海豚之都与南半球最大的沙丘", ko: "돌고래의 수도와 남반구 최대 사구" },
  // Stockton Bight Sand Dunes at Anna Bay (largest moving dunes in the southern hemisphere) — Wikimedia Commons (CC BY-SA)
  heroImg: "/images/Sand_dunes_at_Anna_Bay.jpg",
  cardImg: "/images/Sand_dunes_at_Anna_Bay.jpg",
  accentColor: "bg-blue-500",
  region: "Hunter Region, NSW",
  lastUpdated: "2026-10-15",
  tripLength: "weekend",
  description: {
    en: "About 2.5 hours north of Sydney, Port Stephens is famous for two things that delight visitors of all ages: reliable wild dolphin encounters (over 140 bottlenose dolphins live in the bay year-round) and the Stockton Bight Sand Dunes — the largest moving sand dunes in the southern hemisphere, where you can sandboard down 30-metre slopes. Add snorkelling at Fly Point, fishing in Nelson Bay, and a slower pace than the Hunter wineries for a perfect family-friendly weekend.", ja: "シドニーから北へ約2.5時間、ポート・スティーブンスはあらゆる年齢の旅行者を楽しませる2つの名物で知られています。確実に会える野生のイルカ（年間を通じて140頭以上のバンドウイルカが入り江に生息）と、南半球最大の移動砂丘であるストックトン・バイト砂丘 — ここでは30メートルの斜面をサンドボードで滑り降りられます。さらにフライ・ポイントのシュノーケリング、ネルソン・ベイでの釣り、ハンターのワイナリーよりものんびりした時間が加わり、家族にぴったりの週末になります。", zh: "史蒂芬港位于悉尼以北约 2.5 小时车程处，以两样让各年龄层游客都喜爱的东西闻名：可靠邂逅的野生海豚（常年有 140 多只宽吻海豚栖息于海湾），以及斯托克顿沙丘 — 南半球最大的流动沙丘，你可以在 30 米高的斜坡上滑沙。再加上 Fly Point 的浮潜、纳尔逊湾的垂钓，以及比猎人谷酒庄更悠闲的节奏，便是完美的亲子周末。",
    ko: "시드니에서 북쪽으로 약 2.5시간, 포트 스테판스는 모든 연령의 방문자를 기쁘게 하는 두 가지로 유명합니다: 안정적인 야생 돌고래 만남 (연중 140마리 이상의 병코 돌고래가 만에 서식)과 스톡턴 바이트 사구 — 남반구에서 가장 큰 움직이는 사구로, 30미터 경사면을 샌드보드 탈 수 있습니다. 플라이 포인트의 스노클링, 넬슨 베이에서의 낚시, 헌터 와이너리보다 느린 속도를 더하면 가족 친화적인 완벽한 주말이 됩니다."
  },
  highlights: [
    { en: "Dolphin-watching cruises", ja: "イルカ観賞クルーズ", zh: "观海豚游船", ko: "돌고래 관람 크루즈", icon: "swim" },
    { en: "Stockton Bight sand dunes (sandboarding)", ja: "ストックトン・バイト砂丘（サンドボード）", zh: "斯托克顿沙丘（滑沙）", ko: "스톡턴 바이트 사구 (샌드보드)", icon: "mountain" },
    { en: "Snorkelling at Fly Point", ja: "フライ・ポイントでのシュノーケリング", zh: "Fly Point 浮潜", ko: "플라이 포인트 스노클링", icon: "swim" },
    { en: "Nelson Bay fishing village", ja: "ネルソン・ベイの漁村", zh: "纳尔逊湾渔村", ko: "넬슨 베이 어촌", icon: "utensils" },
  ],
  bestTime: { en: "Sep–May for warm water; year-round for dolphins", ja: "暖かい海は9–5月、イルカは一年中", zh: "9 月至次年 5 月水温温暖；海豚全年可见", ko: "따뜻한 바다는 9~5월; 돌고래는 연중" },
  gettingThere: { en: "Drive via M1 (2.5hrs). No direct train — coach from Newcastle or car only.", ja: "M1経由で車（2.5時間）。直通列車はなし — ニューカッスルからの長距離バスか車のみ。", zh: "经 M1 自驾（2.5 小时）。没有直达火车 — 只能从纽卡斯尔乘长途巴士或自驾。", ko: "M1 운전 (2.5시간). 직행 기차 없음 — 뉴캐슬에서 버스 또는 자동차만." },
  suggestedDays: { en: "2–3 days (weekend with dolphin cruise + dunes)", ja: "2–3日（イルカクルーズ＋砂丘の週末）", zh: "2–3 天（海豚游船 + 沙丘的周末）", ko: "2~3일 (돌고래 크루즈와 사구를 위한 주말)" },
  howToGetThere: {
    en: "**By car:** Take the M1 north from Sydney past Newcastle, then follow the Pacific Highway to the Nelson Bay turn-off (Lemon Tree Passage Road). Total drive time is about 2.5 hours. The last 20 minutes through the Tilligerry Peninsula are scenic but slower — allow extra time. Parking in Nelson Bay is paid during summer ($4/hr, ticket machines accept card).\n\n**By bus:** A coach service runs from Sydney's Central Station to Nelson Bay via Newcastle (3.5 hrs, ~$40 AUD one-way). Port Stephens Coaches also runs daily services. From the Nelson Bay stop, local taxis and Ubers can take you to the main spots.\n\n**No train:** The nearest train station is Newcastle Interchange (2 hrs from Central), then it's a 45-minute car or bus ride east.", ja: "**車で：** シドニーからM1を北へニューカッスルを越えて進み、Pacific Highwayに入ってネルソン・ベイへの出口（レモン・ツリー・パッセージ・ロード）へ。総所要時間は約2.5時間です。ティリゲリー半島を通る最後の20分は景色が良い分、速度は落ちます — 余裕を持って。\\n\\n**バスで：** シドニー・セントラル駅からニューカッスル経由でネルソン・ベイ行きの長距離バスがあります（3.5時間、片道約$40 AUD）。Port Stephens Coachesも毎日運行しています。ネルソン・ベイの停留所からは、地元のタクシーやUberで主要スポットへ移動できます。\\n\\n**列車はありません：** 最寄りの駅はニューカッスル・インターチェンジ（セントラルから2時間）、そこから東へ車かバスで45分です。", zh: "**自驾：** 从悉尼沿 M1 向北，经过纽卡斯尔，然后沿Pacific Highway行驶至纳尔逊湾出口（Lemon Tree Passage Road）。总车程约 2.5 小时。穿过蒂利杰里半岛的最后 20 分钟风景优美但车速较慢 — 请预留额外时间。夏季纳尔逊湾停车收费（$4/小时，缴费机可刷卡）。\\n\\n**乘巴士：** 有长途巴士从悉尼中央车站经纽卡斯尔开往纳尔逊湾（3.5 小时，单程约 $40 AUD）。Port Stephens Coaches 也提供每日班次。从纳尔逊湾站可搭乘当地出租车和 Uber 前往主要景点。\\n\\n**没有火车：** 最近的火车站是纽卡斯尔换乘站（距中央车站 2 小时），然后向东乘车或巴士 45 分钟。",
    ko: "**자동차:** M1 북쪽으로 뉴캐슬을 지나 Nelson Bay 진출로(Lemon Tree Passage Road) 진입. 총 2.5시간 소요. Tilligerry 반도를 지나는 마지막 20분은 경치 좋지만 속도가 느림 — 여유 시간 확보. 여름 넬슨 베이 주차는 유료($4/시간, 카드 결제 가능).\n\n**버스:** 시드니 센트럴 역에서 Nelson Bay까지 뉴캐슬 경유 버스 운행(3.5시간, 편도 ~$40 AUD). Port Stephens Coaches도 매일 운행. Nelson Bay 정류장에서 지역 택시/Uber로 주요 명소 이동.\n\n**기차 없음:** 가장 가까운 역은 뉴캐슬 인터체인지(시드니 센트럴에서 2시간), 이후 동쪽으로 45분 자동차/버스."
  },
  bestTimeDetailed: {
    en: "**Summer (Dec–Feb):** Peak season for swimming, snorkelling, and dolphin cruises. Water hits 23–25°C. The sand dunes are at their most dramatic in the summer light. Book everything — accommodation, cruises, sandboarding tours — well ahead.\n\n**Autumn (Mar–May):** The best compromise. Warm enough for all water activities, but the summer crowds are gone. The dolphins are still active, and the sand dunes are less busy. Great for fishing.\n\n**Winter (Jun–Aug):** The dolphin cruises still run (the pod is resident year-round) and the migrating humpbacks pass through Jun–Aug. Sandboarding still works, though you'll want a windproof jacket. The town is quiet and accommodation is cheap.\n\n**Spring (Sep–Nov):** Warming up fast. The water is still cool in September but the days are long and sunny. Whale watching peaks in September. Sand dunes with spring wildflowers on the edges is a unique sight.", ja: "**夏（12–2月）：** 海水浴、シュノーケリング、イルカクルーズの最盛期。水温は23–25°Cに。夏の光の中で砂丘は最もドラマチックに映ります。宿、クルーズ、サンドボーディングツアーはすべて早めに予約を。\\n\\n**秋（3–5月）：** 最良の折衷案。あらゆる水辺のアクティビティに十分暖かく、夏の混雑も去っています。イルカはまだ活発で、砂丘も比較的空いています。釣りにも最適。\\n\\n**冬（6–8月）：** イルカクルーズは引き続き運航（群れは一年中定住）し、回遊するザトウクジラが6–8月に通過します。サンドボーディングも可能ですが、防風ジャケットがあると良いでしょう。町は静かで宿も安価です。\\n\\n**春（9–11月）：** 急速に暖かくなります。9月の水温はまだ冷たいものの、日は長く晴れ渡ります。ホエールウォッチングは9月がピーク。砂丘の縁に春の野花が咲く光景は独特です。", zh: "**夏季（12–2 月）：** 游泳、浮潜和观海豚游船的旺季。水温可达 23–25°C。夏日的阳光下，沙丘最为壮观。住宿、游船、滑沙之旅都要尽早预订。\\n\\n**秋季（3–5 月）：** 最佳折中之选。温度足以进行各种水上活动，夏季人潮却已散去。海豚依旧活跃，沙丘也不那么拥挤。非常适合钓鱼。\\n\\n**冬季（6–8 月）：** 观海豚游船照常运营（海豚群常年栖息），迁徙的座头鲸会在 6–8 月经过。滑沙依然可行，不过最好带上防风外套。小镇安静，住宿也便宜。\\n\\n**春季（9–11 月）：** 迅速回暖。9 月水温仍偏凉，但白昼漫长、阳光明媚。观鲸在 9 月达到高峰。沙丘边缘开满春花，景象独特。",
    ko: "**여름 (12~2월):** 수영, 스노클링, 돌고래 크루즈 성수기. 수온 23~25°C. 여름 빛에 사구가 가장 드라마틱. 숙소, 크루즈, 샌드보딩 투어 모두 사전 예약 필수.\n\n**가을 (3~5월):** 최상의 타협점. 모든 수상 활동에 충분히 따뜻하지만 여름 인파는 사라짐. 돌고래 활동적, 사구도 덜 붐빔. 낚시에 좋은 시기.\n\n**겨울 (6~8월):** 돌고래 크루즈 계속 운행(돌고래 무리는 연중 서식), 혹등고래 이동 6~8월 통과. 샌드보딩 가능하나 방풍 재킷 필요. 조용한 마을, 저렴한 숙소.\n\n**봄 (9~11월):** 빠르게 따뜻해짐. 9월 수온은 여전히 차갑지만 긴 일조량과 맑은 날씨. 고래 관측은 9월 절정. 사구 가장자리의 봄 야생화가 독특한 풍경."
  },
  topThingsToDo: {
    ja: [
        { title: "\u30cd\u30eb\u30bd\u30f3\u30fb\u30d9\u30a4\u3067\u30a4\u30eb\u30ab\u89b3\u8cde\u30af\u30eb\u30fc\u30ba", description: "140\u982d\u4ee5\u4e0a\u306e\u30d0\u30f3\u30c9\u30a6\u30a4\u30eb\u30ab\u304c\u4e00\u5e74\u3092\u901a\u3058\u3066\u6e7e\u306b\u751f\u606f\u3057\u3066\u3044\u307e\u3059 \u2014 Moonshadow\u3084Imagine\u306a\u3069\u306e\u30af\u30eb\u30fc\u30ba\u306f1.5\u20132\u6642\u9593\u306e\u904b\u822a\u3067\u3001\u906d\u9047\u7387\u306f95%\u4ee5\u4e0a\u3067\u3059\u3002\u590f\u306b\u306f\u6dbc\u3092\u53d6\u308b\u305f\u3081\u306e\u30d6\u30fc\u30e0\u30cd\u30c3\u30c8\u4e57\u8239\u3092\u542b\u3080\u4fbf\u3082\u3042\u308a\u307e\u3059\u3002\u5348\u524d9\u6642\u306e\u30af\u30eb\u30fc\u30ba\u304c\u6700\u3082\u7a4f\u3084\u304b\u3067\u3059\u3002" },
        { title: "\u30b9\u30c8\u30c3\u30af\u30c8\u30f3\u30fb\u30d0\u30a4\u30c8\u7802\u4e18\u3067\u30b5\u30f3\u30c9\u30dc\u30fc\u30c9", description: "\u5357\u534a\u7403\u6700\u5927\u306e\u79fb\u52d5\u6d77\u5cb8\u7802\u4e18 \u2014 \u4e00\u90e8\u306e\u659c\u9762\u306f\u9ad8\u305530m\u306b\u9054\u3057\u307e\u3059\u3002\u30cd\u30eb\u30bd\u30f3\u30fb\u30d9\u30a4\u304b\u3089\u306e\u30c4\u30a2\u30fc\u306b\u306f4WD\u3067\u306e\u79fb\u52d5\u3068\u30b5\u30f3\u30c9\u30dc\u30fc\u30c9\u306e\u30ec\u30f3\u30bf\u30eb\u304c\u542b\u307e\u308c\u307e\u3059\u300230m\u306e\u7802\u4e18\u3092\u30dc\u30fc\u30c9\u3067\u6ed1\u308a\u964d\u308a\u308b\u9ad8\u63da\u611f\u306f\u5fd8\u308c\u3089\u308c\u307e\u305b\u3093\u3002" },
        { title: "\u30d5\u30e9\u30a4\u30fb\u30dd\u30a4\u30f3\u30c8\u6d77\u6d0b\u4fdd\u8b77\u533a\u3067\u30b7\u30e5\u30ce\u30fc\u30b1\u30ea\u30f3\u30b0", description: "\u30cd\u30eb\u30bd\u30f3\u30fb\u30d9\u30a4\u30fb\u30de\u30ea\u30fc\u30ca\u304b\u3089\u5f92\u6b6915\u5206\u306e\u4fdd\u8b77\u6d77\u57df \u2014 \u900f\u304d\u901a\u3063\u305f\u6d45\u702c\u3067\u3001\u30a6\u30a3\u30fc\u30c7\u30a3\u30fb\u30b7\u30fc\u30c9\u30e9\u30b4\u30f3\u3001\u30a8\u30a4\u3001\u30d6\u30eb\u30fc\u30fb\u30b0\u30ed\u30fc\u30d1\u30fc\u3001\u305d\u3057\u3066\u30af\u30ed\u30c0\u30a4\u306e\u7fa4\u308c\u304c\u898b\u3089\u308c\u307e\u3059\u3002\u7528\u5177\u306f\u6301\u53c2\u3057\u3066\u304f\u3060\u3055\u3044\uff08\u73fe\u5730\u3067\u306e\u30ec\u30f3\u30bf\u30eb\u306f\u3042\u308a\u307e\u305b\u3093\uff09\u3002\u7a4f\u3084\u304b\u306a\u65e5\u306e\u6e80\u6f6e\u6642\u304c\u6700\u9069\u3067\u3059\u3002" },
        { title: "\u30c8\u30de\u30ea\u30fc\u30fb\u30d8\u30c3\u30c9\u30e9\u30f3\u30c9\u306e\u5c71\u9802\u3092\u6b69\u304f", description: "NSW\u5c48\u6307\u306e\u6d77\u5cb8\u5c55\u671b\u30b9\u30dd\u30c3\u30c8\u3078\u306e\u3001\u6025\u306a30\u5206\u306e\u767b\u308a\u3067\u3059 \u2014 \u6e7e\u3001\u7802\u4e18\u3001\u305d\u3057\u3066\u6c96\u5408\u307e\u3067360\u5ea6\u306e\u773a\u671b\u3002\u5c71\u9802\u306e\u7b2c\u4e8c\u6b21\u4e16\u754c\u5927\u6226\u306e\u7832\u53f0\u304c\u6b74\u53f2\u306e\u5c64\u3092\u52a0\u3048\u307e\u3059\u3002\u3053\u3053\u304b\u3089\u306e\u65e5\u306e\u51fa\u306f\u58ee\u89b3\u3067\u3059\u3002" },
        { title: "\u30cd\u30eb\u30bd\u30f3\u30fb\u30d9\u30a4\u306e\u30de\u30ea\u30fc\u30ca\u3067\u91e3\u308a\u3092\u3059\u308b", description: "\u30de\u30ea\u30fc\u30ca\u8fd1\u304f\u306e\u9632\u6ce2\u5824\u306f\u4eba\u6c17\u306e\u91e3\u308a\u30dd\u30a4\u30f3\u30c8\u3067\u3059 \u2014 \u30d5\u30e9\u30c3\u30c8\u30d8\u30c3\u30c9\u3001\u30af\u30ed\u30c0\u30a4\u3001\u30ad\u30b9\u304c\u3088\u304f\u91e3\u308c\u307e\u3059\u3002\u5cb8\u304b\u3089\u306e\u6d77\u91e3\u308a\u306b\u306f\u514d\u8a31\u306f\u4e0d\u8981\u3067\u3059\u3002\u30b9\u30c8\u30c3\u30af\u30c8\u30f3\u30fb\u30b9\u30c8\u30ea\u30fc\u30c8\u306e\u5730\u5143\u306e\u91e3\u5177\u5e97\u3067\u990c\u3068\u7aff\u3092\u58f2\u3063\u3066\u3044\u307e\u3059\u3002" },
        { title: "\u30de\u30a4\u30aa\u30fc\u30eb\u6e56\u3092\u30ab\u30e4\u30c3\u30af\u3067\u5de1\u308b", description: "\u30dd\u30fc\u30c8\u30fb\u30b9\u30c6\u30a3\u30fc\u30d6\u30f3\u30b9\u306e\u3059\u3050\u5317\u306b\u3042\u308b\u30de\u30a4\u30aa\u30fc\u30eb\u6e56\u56fd\u7acb\u516c\u5712\u306f\u3001\u30da\u30fc\u30d1\u30fc\u30d0\u30fc\u30af\u306e\u68ee\u306b\u56f2\u307e\u308c\u305f\u6f84\u3093\u3060\u6c34\u8def\u306e\u8ff7\u8def\u3067\u3059\u3002\u6c34\u8def\u3092\u6f15\u3044\u3067\u30dc\u30f3\u30d0\u30fc\u30fb\u30dd\u30a4\u30f3\u30c8\u306e\u30d5\u30a7\u30ea\u30fc\u307e\u3067\u884c\u304d\u3001\u623b\u3063\u3066\u304d\u307e\u3059\u3002Bombah Point Eco Cottages\u3067\u30ec\u30f3\u30bf\u30eb\u3059\u308b\u304b\u3001\u6301\u53c2\u3057\u307e\u3057\u3087\u3046\u3002" },
        { title: "\u30b7\u30e7\u30fc\u30eb\u30fb\u30d9\u30a4\u306e\u30a2\u30fc\u30c8\u30ae\u30e3\u30e9\u30ea\u30fc\u3092\u8a2a\u306d\u308b", description: "\u3053\u306e\u9759\u304b\u306a\u30d3\u30fc\u30c1\u30bf\u30a6\u30f3\u306b\u3042\u308b\u3044\u304f\u3064\u304b\u306e\u5c0f\u3055\u306a\u30ae\u30e3\u30e9\u30ea\u30fc\u3068\u5de5\u623f \u2014 \u5439\u304d\u30ac\u30e9\u30b9\u3001\u9676\u82b8\u3001\u30a2\u30dc\u30ea\u30b8\u30cb\u7f8e\u8853\u3002Shoal Bay Country Club\u306b\u306f\u30d3\u30fc\u30c1\u30d5\u30ed\u30f3\u30c8\u306e\u7d20\u6674\u3089\u3057\u3044\u30d3\u30b9\u30c8\u30ed\u3082\u3042\u308a\u3001\u663c\u98df\u306b\u3074\u3063\u305f\u308a\u3067\u3059\u3002" },
      ],
    zh: [
        { title: "\u5728\u7eb3\u5c14\u900a\u6e7e\u4e58\u89c2\u6d77\u8c5a\u6e38\u8239", description: "\u6d77\u6e7e\u91cc\u5e38\u5e74\u6816\u606f\u7740 140 \u591a\u53ea\u5bbd\u543b\u6d77\u8c5a \u2014 Moonshadow \u548c Imagine \u7b49\u6e38\u8239\u516c\u53f8\u63d0\u4f9b 1.5\u20132 \u5c0f\u65f6\u7684\u822a\u7a0b\uff0c\u76ee\u51fb\u7387\u8d85\u8fc7 95%\u3002\u90e8\u5206\u822a\u6b21\u590f\u5b63\u8fd8\u5305\u542b\u540a\u7f51\u620f\u6c34\u6d88\u6691\u3002\u4e0a\u5348 9 \u70b9\u7684\u822a\u6b21\u6700\u4e3a\u5e73\u7a33\u3002" },
        { title: "\u5728\u65af\u6258\u514b\u987f\u6c99\u4e18\u6ed1\u6c99", description: "\u8fd9\u662f\u5357\u534a\u7403\u6700\u5927\u7684\u6d41\u52a8\u6d77\u5cb8\u6c99\u4e18 \u2014 \u6709\u4e9b\u659c\u5761\u9ad8\u8fbe 30 \u7c73\u3002\u4ece\u7eb3\u5c14\u900a\u6e7e\u51fa\u53d1\u7684\u884c\u7a0b\u5305\u542b\u56db\u9a71\u8f66\u63a5\u9001\u548c\u6ed1\u6c99\u677f\u79df\u8d41\u3002\u8e29\u7740\u6ed1\u6c99\u677f\u4ece 30 \u7c73\u9ad8\u7684\u6c99\u4e18\u98de\u9a70\u800c\u4e0b\uff0c\u90a3\u4efd\u80be\u4e0a\u817a\u7d20\u98d9\u5347\u4ee4\u4eba\u96be\u5fd8\u3002" },
        { title: "\u5728 Fly Point \u6c34\u751f\u4fdd\u62a4\u533a\u6d6e\u6f5c", description: "\u4e00\u5904\u53d7\u4fdd\u62a4\u7684\u6d77\u6d0b\u4fdd\u62a4\u533a\uff0c\u8ddd\u7eb3\u5c14\u900a\u6e7e\u7801\u5934\u6b65\u884c 15 \u5206\u949f \u2014 \u6e05\u6f88\u89c1\u5e95\u7684\u6d45\u6c34\u4e2d\u6709\u8349\u6d77\u9f99\u3001\u9cd0\u9c7c\u3001\u84dd\u77f3\u6591\u9c7c\u548c\u6210\u7fa4\u7684\u9cb7\u9c7c\u3002\u8bf7\u81ea\u5907\u88c5\u5907\uff0c\u73b0\u573a\u4e0d\u63d0\u4f9b\u79df\u8d41\u3002\u98ce\u5e73\u6d6a\u9759\u7684\u6da8\u6f6e\u65f6\u5206\u6700\u4f73\u3002" },
        { title: "\u767b\u4e0a\u6258\u9a6c\u5229\u6d77\u5cac\u5c71\u9876", description: "\u9661\u5ced\u7684 30 \u5206\u949f\u6500\u767b\uff0c\u901a\u5f80\u65b0\u5357\u5a01\u5c14\u58eb\u5dde\u6700\u597d\u7684\u6d77\u5cb8\u89c2\u666f\u70b9\u4e4b\u4e00 \u2014 360 \u5ea6\u4fef\u77b0\u6d77\u6e7e\u3001\u6c99\u4e18\u548c\u8fdc\u6d77\u3002\u5c71\u9876\u7684\u4e8c\u6218\u70ae\u53f0\u66f4\u6dfb\u4e00\u5c42\u5386\u53f2\u611f\u3002\u8fd9\u91cc\u7684\u65e5\u51fa\u851a\u4e3a\u58ee\u89c2\u3002" },
        { title: "\u5728\u7eb3\u5c14\u900a\u6e7e\u7801\u5934\u9493\u9c7c", description: "\u7801\u5934\u9644\u8fd1\u7684\u9632\u6ce2\u5824\u662f\u70ed\u95e8\u7684\u5782\u9493\u70b9 \u2014 \u5e38\u89c1\u9cac\u9c7c\u3001\u9cb7\u9c7c\u548c\u7259\u9cd5\u3002\u5728\u5cb8\u8fb9\u8fdb\u884c\u6d77\u9493\u65e0\u9700\u6267\u7167\u3002\u65af\u6258\u514b\u987f\u8857\u4e0a\u7684\u672c\u5730\u9493\u5177\u5e97\u51fa\u552e\u9c7c\u9975\u548c\u9493\u7aff\u3002" },
        { title: "\u5212\u76ae\u5212\u8247\u7a7f\u884c\u8fc8\u5c14\u6e56", description: "\u8fc8\u5c14\u6e56\u56fd\u5bb6\u516c\u56ed\u5c31\u5728\u53f2\u8482\u82ac\u6e2f\u4ee5\u5317\uff0c\u662f\u4e00\u7247\u7531\u5343\u5c42\u6811\u6797\u73af\u7ed5\u7684\u6e05\u6f88\u6c34\u9053\u8ff7\u5bab\u3002\u6cbf\u7740\u6c34\u9053\u5212\u5230\u90a6\u5df4\u89d2\u6e21\u53e3\u518d\u8fd4\u56de\u3002\u53ef\u4ece Bombah Point Eco Cottages \u79df\u501f\uff0c\u4e5f\u53ef\u81ea\u5907\u76ae\u5212\u8247\u3002" },
        { title: "\u901b\u901b\u8096\u5c14\u6e7e\u7684\u753b\u5eca", description: "\u8fd9\u5ea7\u5b89\u9759\u7684\u6d77\u6ee8\u5c0f\u9547\u91cc\u6709\u51e0\u5bb6\u5c0f\u753b\u5eca\u548c\u5de5\u4f5c\u5ba4 \u2014 \u5439\u5236\u73bb\u7483\u3001\u9676\u827a\u548c\u539f\u4f4f\u6c11\u827a\u672f\u3002Shoal Bay Country Club \u8fd8\u6709\u4e00\u5bb6\u5f88\u68d2\u7684\u6d77\u6ee8\u5c0f\u9910\u9986\uff0c\u9002\u5408\u5348\u9910\u3002" },
      ],
    en: [
      { title: "Dolphin-watching cruise in Nelson Bay", description: "Over 140 bottlenose dolphins live in the bay year-round — cruises like Moonshadow and Imagine run 1.5–2 hour trips with sighting rates over 95%. Some include a boom net ride to cool off in summer. The 9am cruise is the calmest." },
      { title: "Sandboard the Stockton Bight dunes", description: "The largest moving coastal sand dunes in the southern hemisphere — some slopes reach 30m high. Tours from Nelson Bay include a 4WD transfer and sandboard hire. The adrenaline rush from flying down a 30m dune on a board is unforgettable." },
      { title: "Snorkel at Fly Point Aquatic Reserve", description: "A protected marine reserve a 15-minute walk from Nelson Bay marina — crystal-clear shallow water with weedy sea dragons, rays, blue gropers, and schools of bream. Bring your own gear (no hire on-site). Best at high tide on a calm day." },
      { title: "Walk the Tomaree Headland summit", description: "A steep 30-minute climb to one of the best coastal viewpoints in NSW — 360-degree views of the bay, the dunes, and out to sea. The WWII gun emplacements at the top add a layer of history. Sunrise here is spectacular." },
      { title: "Fish off the Nelson Bay marina", description: "The breakwall near the marina is a popular fishing spot — flathead, bream, and whiting are common. No licence required for saltwater fishing from the shore. The local tackle shop on Stockton Street sells bait and rods." },
      { title: "Kayak through the Myall Lakes", description: "Just north of Port Stephens, the Myall Lakes National Park is a maze of clear waterways surrounded by paperbark forest. Paddle through the channel to the Bombah Point ferry and back. Hire from Bombah Point Eco Cottages or bring your own." },
      { title: "Visit the art galleries at Shoal Bay", description: "A handful of small galleries and studios in this quiet beach town — glassblowing, pottery, and Aboriginal art. The Shoal Bay Country Club also has a great beachfront bistro for lunch." },
    ],
    ko: [
      { title: "Nelson Bay 돌고래 관람 크루즈", description: "140마리 이상의 병코돌고래가 연중 만에 서식 — Moonshadow, Imagine 같은 크루즈가 1.5~2시간 운항, 관측률 95% 이상. 일부는 여름 쿨링 부움 네트 포함. 오전 9시 크루즈가 가장 잔잔함." },
      { title: "Stockton Bight 사구 샌드보딩", description: "남반구 최대 해안 이동 사구 — 일부 경사면 30m 높이. Nelson Bay 투어에 4WD 환승과 샌드보드 대여 포함. 30m 사구를 보드로 내려오는 스릴은 잊을 수 없는 경험." },
      { title: "Fly Point 수중보호구역 스노클링", description: "Nelson Bay 마리나에서 도보 15분 — 수정처럼 맑은 얕은 물에 weedy sea dragon, 가오리, blue groper, 도미 떼. 장비 직접 지참(현장 대여 없음). 잔잔한 날 만조에 최적." },
      { title: "Tomaree Headland 정상 산책", description: "30분 가파른 등반으로 NSW 최고의 해안 전망대 — 베이, 사구, 바다까지 360도 조망. 정상의 WWII 포대가 역사를 더함. 일출이 장관." },
      { title: "Nelson Bay 마리나 낚시", description: "마리나 근처 방파제는 인기 낚시 명소 — flathead, 도미, whiting 흔함. 해안 낚시는 면허 불필요. Stockton Street의 낚시 용품점에서 미끼와 낚싯대 판매." },
      { title: "Myall Lakes 카약", description: "Port Stephens 북쪽, Myall Lakes 국립공원은 페이퍼바크 숲으로 둘러싸인 맑은 수로의 미로. Bombah Point 페리까지 수로를 따라 패들링. Bombah Point Eco Cottages에서 대여 또는 직접 지참." },
      { title: "Shoal Bay 미술관 방문", description: "조용한 해변 마을의 소규모 갤러리와 스튜디오 — 유리 공예, 도자기, 원주민 미술. Shoal Bay Country Club의 해변 비스트로에서 점심도 추천." },
    ]
  },
  proTips: {
    ja: [
        { tip: "\u7802\u4e18\u306f\u5348\u524d\u4e2d\u306b\u884c\u304f", detail: "\u7802\u306f\u3059\u3050\u306b\u71b1\u304f\u306a\u308a\u307e\u3059 \u2014 \u590f\u306e\u6b63\u5348\u306b\u306f\u8db3\u5143\u304c\u672c\u5f53\u306b\u71b1\u304f\u306a\u308a\u307e\u3059\u3002\u671d\u306e\u5149\u306f\u5199\u771f\u306b\u3082\u5411\u3044\u3066\u3044\u307e\u3059\u3002\u307b\u3068\u3093\u3069\u306e\u30b5\u30f3\u30c9\u30dc\u30fc\u30c7\u30a3\u30f3\u30b0\u30c4\u30a2\u30fc\u306f\u5348\u524d8\u6642\u304b\u3089\u59cb\u307e\u308a\u307e\u3059\u3002" },
        { tip: "\u30d5\u30e9\u30a4\u30fb\u30dd\u30a4\u30f3\u30c8\u306b\u306f\u30ea\u30fc\u30d5\u30b7\u30e5\u30fc\u30ba\u3092\u6301\u53c2\u3059\u308b", detail: "\u5165\u308a\u6c5f\u306e\u5165\u308a\u53e3\u306f\u7802\u3068\u5c0f\u3055\u306a\u5ca9\u5834\u304c\u6df7\u3056\u3063\u3066\u3044\u307e\u3059\u3002\u30ea\u30fc\u30d5\u30b7\u30e5\u30fc\u30ba\u306f\u30d3\u30fc\u30c1\u30b5\u30f3\u30c0\u30eb\u3084\u88f8\u8db3\u3088\u308a\u305a\u3063\u3068\u5feb\u9069\u306b\u51fa\u5165\u308a\u3067\u304d\u307e\u3059\u3002\u6d77\u306e\u751f\u304d\u7269\u306f\u3059\u3050\u305d\u3053\u3067\u3059 \u2014 \u5199\u771f\u7528\u306b\u9632\u6c34\u306e\u30b9\u30de\u30db\u30b1\u30fc\u30b9\u3092\u6301\u3063\u3066\u884c\u304d\u307e\u3057\u3087\u3046\u3002" },
        { tip: "\u30a4\u30eb\u30ab\u30af\u30eb\u30fc\u30ba\u306f\u30db\u30c6\u30eb\u7d4c\u7531\u3067\u306f\u306a\u304f\u76f4\u63a5\u4e88\u7d04\u3059\u308b", detail: "Moonshadow\u3084Imagine\u306b\u76f4\u63a5\u4e88\u7d04\u3059\u308b\u3068\u3001\u30db\u30c6\u30eb\u306e\u30b3\u30f3\u30b7\u30a7\u30eb\u30b8\u30e5\u7d4c\u7531\u3088\u308a1\u4eba\u3042\u305f\u308a$10\u2013$15 AUD\u7bc0\u7d04\u3067\u304d\u307e\u3059\u3002\u30aa\u30f3\u30e9\u30a4\u30f3\u5272\u5f15\u306b\u3064\u3044\u3066\u306f\u5404\u793e\u306e\u30a6\u30a7\u30d6\u30b5\u30a4\u30c8\u3092\u78ba\u8a8d\u3057\u307e\u3057\u3087\u3046\u3002" },
        { tip: "\u30cd\u30eb\u30bd\u30f3\u30fb\u30d9\u30a4\u30fb\u30d5\u30a3\u30c3\u30b7\u30e5\u30fb\u30de\u30fc\u30b1\u30c3\u30c8\u3067\u663c\u98df", detail: "\u30b0\u30ea\u30eb\u3057\u305f\u30e1\u30ab\u30b8\u30ad\u306e\u30d0\u30fc\u30ac\u30fc\u306b\u3001\u5869\u30b3\u30b7\u30e7\u30a6\u306e\u30a4\u30ab\u3092\u6dfb\u3048\u3066\u6ce8\u6587\u3057\u3001\u30de\u30ea\u30fc\u30ca\u3092\u898b\u4e0b\u308d\u3059\u5171\u7528\u30c6\u30fc\u30d6\u30eb\u3067\u98df\u3079\u307e\u3057\u3087\u3046\u3002\u65b0\u9bae\u3067\u624b\u9803\u306a\u4fa1\u683c\u3001\u305d\u3057\u3066\u5c4b\u5916\u5e2d\u306f\u72ac\u3082\u540c\u4f34\u3067\u304d\u307e\u3059\u3002" },
      ],
    zh: [
        { tip: "\u6c99\u4e18\u5b89\u6392\u5728\u4e0a\u5348\u53bb", detail: "\u6c99\u5b50\u5347\u6e29\u5f88\u5feb \u2014 \u590f\u5929\u5230\u6b63\u5348\u8e29\u4e0a\u53bb\u771f\u7684\u5f88\u70eb\u3002\u4e0a\u5348\u7684\u5149\u7ebf\u4e5f\u66f4\u9002\u5408\u62cd\u7167\u3002\u5927\u591a\u6570\u6ed1\u6c99\u884c\u7a0b\u4ece\u65e9\u4e0a 8 \u70b9\u5f00\u59cb\u3002" },
        { tip: "\u53bb Fly Point \u8bf7\u7a7f\u7901\u77f3\u978b", detail: "\u5165\u6c34\u5904\u6c99\u5b50\u548c\u788e\u77f3\u6df7\u6742\u3002\u7a7f\u7901\u77f3\u978b\u6bd4\u7a7f\u4eba\u5b57\u62d6\u6216\u5149\u811a\u4e0a\u4e0b\u6c34\u8212\u670d\u5f97\u591a\u3002\u6d77\u6d0b\u751f\u7269\u5c31\u5728\u8fd1\u5904 \u2014 \u5e26\u4e0a\u9632\u6c34\u624b\u673a\u888b\u62cd\u7167\u3002" },
        { tip: "\u89c2\u6d77\u8c5a\u6e38\u8239\u76f4\u63a5\u9884\u8ba2\uff0c\u522b\u901a\u8fc7\u9152\u5e97", detail: "\u76f4\u63a5\u5411 Moonshadow \u6216 Imagine \u9884\u8ba2\uff0c\u6bd4\u901a\u8fc7\u9152\u5e97\u793c\u5bbe\u90e8\u9884\u8ba2\u6bcf\u4eba\u7701 $10\u2013$15 AUD\u3002\u53ef\u4e0a\u5b83\u4eec\u7684\u7f51\u7ad9\u67e5\u770b\u5728\u7ebf\u6298\u6263\u3002" },
        { tip: "\u5728\u7eb3\u5c14\u900a\u6e7e\u9c7c\u5e02\u573a\u5403\u5348\u9910", detail: "\u70b9\u4e00\u4efd\u70e4\u5251\u9c7c\u6c49\u5821\uff0c\u914d\u4e00\u4efd\u6912\u76d0\u9c7f\u9c7c\uff0c\u5750\u5728\u4fef\u77b0\u7801\u5934\u7684\u516c\u5171\u9910\u684c\u8fb9\u4eab\u7528\u3002\u98df\u6750\u65b0\u9c9c\u3001\u4ef7\u683c\u5408\u7406\uff0c\u6237\u5916\u5ea7\u4f4d\u8fd8\u5141\u8bb8\u5e26\u72d7\u3002" },
      ],
    en: [
      { tip: "Do the dunes in the morning", detail: "The sand heats up fast — by midday in summer it's genuinely hot underfoot. The morning light also makes for better photos. Most sandboarding tours run from 8am." },
      { tip: "Bring reef shoes for Fly Point", detail: "The entry is a mix of sand and small rocky patches. Reef shoes make getting in and out much more comfortable than thongs or bare feet. The marine life is right there — take a waterproof phone pouch for photos." },
      { tip: "Book the dolphin cruise direct, not through a hotel", detail: "Booking direct with Moonshadow or Imagine saves $10–$15 AUD per person compared to hotel concierge bookings. Check their websites for online discounts." },
      { tip: "Lunch at the Nelson Bay Fish Market", detail: "Order the grilled swordfish burger with a side of salt-and-pepper squid and eat at the shared tables overlooking the marina. Fresh, reasonably priced, and the outdoor seating is dog-friendly." },
    ],
    ko: [
      { tip: "아침에 사구 가기", detail: "모래가 빨리 뜨거워짐 — 여름 정오면 발바닥이 진짜 뜨겁습니다. 아침 빛이 사진에도 좋음. 대부분 샌드보딩 투어는 오전 8시 시작." },
      { tip: "Fly Point에 리프 슈즈 필수", detail: "입구가 모래와 작은 바위가 섞여 있음. 리프 슈즈가 플립플롭이나 맨발보다 훨씬 편함. 해양 생물이 가까이 있으니 방수 폰 파우치도 챙기세요." },
      { tip: "돌고래 크루즈는 직접 예약", detail: "Moonshadow나 Imagine에 직접 예약하면 호텔 컨시어지 대비 1인당 $10~$15 AUD 절약. 온라인 할인 확인." },
      { tip: "Nelson Bay 수산시장 점심", detail: "그릴드 황새치 버거와 소금 후추 오징어 사이드 주문, 마리나 전망의 공유 테이블에서 식사. 신선하고 합리적 가격, 반려견 동반 가능 야외 좌석." },
    ]
  },
  attractions: [
    {
      name: { en: "Dolphin-watching cruise (Moonshadow TQE)", ja: "イルカ観賞クルーズ（Moonshadow TQE）", zh: "观海豚游船（Moonshadow TQE）", ko: "돌고래 관람 크루즈 (Moonshadow TQE)" },
      blurb: {
        en: "Dolphin Watch on the M.V. Kingdom runs 2.5-hour cruises departing Nelson Bay with bottlenose dolphin sighting rates around 99%. Some cruises combine with whale spotting May–Nov.", ja: "M.V. Kingdom号でのドルフィン・ウォッチは、ネルソン・ベイを出港する2.5時間のクルーズで、バンドウイルカの遭遇率は約99%。一部のクルーズは5–11月のホエールウォッチングと組み合わせています。", zh: "乘坐 M.V. Kingdom 号的观海豚之旅，从纳尔逊湾出发，全程 2.5 小时，宽吻海豚目击率约 99%。部分航班在 5–11 月与观鲸行程合并。",
        ko: "M.V. Kingdom호에서 출발하는 돌고래 관측 크루즈, 2.5시간, 병코 돌고래 관측 성공률 약 99%. 일부 크루즈는 5~11월 고래 관측과 결합.",
      },
      time: { en: "2.5 hrs", ja: "2.5時間", zh: "2.5 小时", ko: "2.5시간" },
      cost: { en: "From $42 AUD (adult); children cheaper", ja: "大人$42 AUDから、子供は割安", zh: "成人 $42 AUD 起；儿童更便宜", ko: "성인 $42 AUD부터; 어린이 할인" },
    },
    {
      name: { en: "Stockton Bight sand dune sandboarding", ja: "ストックトン・バイト砂丘のサンドボーディング", zh: "斯托克顿沙丘滑沙", ko: "스톡턴 바이트 사구 샌드보드" },
      blurb: {
        en: "The largest moving coastal dune system in the southern hemisphere, up to 30m high. Tours include 4WD transfer up + sandboard hire. The selfie from the top is the postcard shot.", ja: "南半球最大の移動海岸砂丘群で、高さは最大30m。ツアーには4WDでの移動とサンドボードのレンタルが含まれます。頂上からの自撮りは絵はがきのような一枚に。", zh: "南半球最大的流动海岸沙丘群，高达 30 米。行程包含四驱车接送和滑沙板租赁。山顶自拍就是一张明信片。",
        ko: "남반구 최대 규모의 해안 이동 사구로 최대 30m 높이. 투어에는 4WD 차량 환승 + 샌드보드 대여 포함. 정상에서의 셀카가 엽서용 사진.",
      },
      time: { en: "1.5 hrs (incl. transfer)", ja: "1.5時間（移動含む）", zh: "1.5 小时（含接送）", ko: "1.5시간 (환승 포함)" },
      cost: { en: "From $45 AUD (per person; varies by operator)", ja: "1人$45 AUDから（運営会社により異なります）", zh: "每人 $45 AUD 起（因运营商而异）", ko: "1인 $45 AUD부터 (운영사별 상이)" },
    },
    {
      name: { en: "Fly Point snorkel", ja: "フライ・ポイント・シュノーケル", zh: "Fly Point 浮潜", ko: "플라이 포인트 스노클" },
      blurb: {
        en: "A 15-minute walk from Nelson Bay marina — clear shallow water with weedy sea dragons, rays, and blue gropers. Bring your own snorkel gear (no on-site hire).", ja: "ネルソン・ベイ・マリーナから徒歩15分 — 澄んだ浅瀬で、ウィーディ・シードラゴン、エイ、ブルー・グローパーに出会えます。シュノーケル用具は各自持参を（現地レンタルなし）。", zh: "距纳尔逊湾码头步行 15 分钟 — 清澈的浅水区有草海龙、鳐鱼和蓝石斑鱼。请自带浮潜装备（现场不提供租赁）。",
        ko: "넬슨 베이 마리나에서 도보 15분 — 맑은 얕은 물에 weedy sea dragon, 가오리, blue groper. 스노클 장비 직접 지참(현장 대여 없음).",
      },
      time: { en: "1–2 hrs", ja: "1〜2時間", zh: "1–2小时", ko: "1~2시간" },
      cost: { en: "Free", ja: "無料", zh: "免费", ko: "무료" },
    },
    {
      name: { en: "Fingal Bay Spit", ja: "フィンガル湾の砂嘴", zh: "芬戈尔湾沙嘴", ko: "핑갈 만 사주" },
      blurb: {
        en: "A 2km sand spit that uncovers at low tide and lets you walk across to Fingal Island and the Point Stephens lighthouse ruins. Check a tide chart and start on the falling tide; the sand goes under quickly on the turn.",
        ja: "干潮時に現れる2kmの砂嘴で、フィンガル島とポイント・スティーブンス灯台跡まで渡れます。潮見表を見て引き潮で出発を — 潮が変わると砂はすぐ水に沈みます。",
        zh: "退潮时露出的2公里沙嘴，可走到芬戈尔岛和Point Stephens灯塔废墟。看潮汐表、趁退潮出发；一转向沙子很快就被淹。",
        ko: "간조에 드러나는 2km 모래부리로 핑갈 섬과 포인트 스티븐스 등대 폐허까지 걸어갈 수 있음. 조석표를 보고 물이 빠질 때 출발 — 물때가 바뀌면 모래가 금방 잠김.",
      },
      time: { en: "2.5 hrs (low tide)", ja: "2.5時間（干潮時）", zh: "2.5小时（退潮时）", ko: "2.5시간 (간조)" },
      cost: { en: "Free", ja: "無料", zh: "免费", ko: "무료" },
    },
    {
      name: { en: "Birubi Beach & the Tin City drive", ja: "ビルビ・ビーチとティン・シティ・ドライブ", zh: "比鲁比海滩与铁皮城四驱线", ko: "비루비 비치 & 틴 시티 드라이브" },
      blurb: {
        en: "The surf beach at the end of the bay is the launch point for 4WD runs along Stockton Bight to Tin City, a cluster of 1930s shacks in the dunes. Tours take about two hours; self-drivers need a Worimi beach permit.",
        ja: "湾の突き当たりのサーフビーチは、ストックトン・バイト沿いの4WDで砂丘の1930年代の掘っ立て小屋群ティン・シティへ向かう出発点。ツアーは約2時間、自力ならウォリミのビーチ許可証が必要。",
        zh: "湾尽头的冲浪海滩是沿斯托克顿湾四驱前往沙丘中1930年代棚屋群“铁皮城”的出发点。团队游约两小时；自驾需沃里米海滩通行证。",
        ko: "만 끝의 서핑 해변은 스톡턴 바이트를 따라 사구 속 1930년대 판잣집 군락 틴 시티로 가는 4WD 출발점. 투어는 약 2시간, 자가 운전은 워리미 비치 허가증 필요.",
      },
      time: { en: "2–3 hrs", ja: "2〜3時間", zh: "2–3小时", ko: "2~3시간" },
      cost: { en: "4WD tours from about $110", ja: "4WDツアー約$110から", zh: "四驱团约 $110 起", ko: "4WD 투어 약 $110부터" },
    },
    {
      name: { en: "Murray's Brewery", ja: "マレーズ醸造所", zh: "默里酿酒厂", ko: "머레이 브루어리" },
      blurb: {
        en: "A craft brewery at Bobs Farm with a tasting room, wood-fired pizzas and live music on Sundays. Tasting paddles are about $15 and the beer garden looks over the paddocks.",
        ja: "ボブス・ファームのクラフト醸造所で、テイスティングルーム、薪窯ピザ、日曜のライブがあります。試飲パドルは約$15、ビアガーデンは牧草地を見渡します。",
        zh: "鲍布斯农场的精酿酒厂，有品鉴室、柴火披萨和周日现场音乐。品鉴拼盘约 $15，啤酒花园望出去是牧场。",
        ko: "밥스 팜의 크래프트 양조장으로 시음실, 장작 피자, 일요일 라이브가 있음. 시음 패들 약 $15, 비어 가든은 목초지를 내려다봄.",
      },
      time: { en: "1.5 hrs", ja: "1.5時間", zh: "1.5小时", ko: "1.5시간" },
      cost: { en: "Tasting paddle $15", ja: "試飲パドル$15", zh: "品鉴拼盘 $15", ko: "시음 패들 $15" },
    },
  ],
};

export default portStephens;
