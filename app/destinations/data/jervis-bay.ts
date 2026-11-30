import type { Destination } from "./types.ts";

export const jervisBay: Destination = {
  slug: "jervis-bay",
  name: { en: "Jervis Bay", ja: "ジャービス・ベイ", zh: "杰维斯湾", ko: "저비스 베이" },
  tagline: { en: "White sand, dolphins & kangaroos on the beach", ja: "白い砂、イルカ、そしてビーチのカンガルー", zh: "白沙滩、海豚以及海滩上的袋鼠", ko: "하얀 모래, 돌고래, 해변의 캥거루" },
  // Hyams Beach (the iconic white-sand beach inside Jervis Bay) — Wikimedia Commons (CC BY-SA)
  heroImg: "/images/Hyams_Beach_at_Jervis_Bay_National_Park.jpg",
  cardImg: "/images/Hyams_Beach_at_Jervis_Bay_National_Park.jpg",
  accentColor: "bg-cyan-500",
  region: "South Coast, NSW",
  lastUpdated: "2026-10-15",
  tripLength: "weekend",
  description: {
    en: "About 2.5 hours south of Sydney, Jervis Bay is famous for three things: the whitest sand in Australia (Hyams Beach, technically a separate bay), resident dolphins you can swim with, and the only place in NSW where kangaroos regularly hop along the beach at dawn and dusk. Add Booderee National Park's white-sand beaches, the white-cliff Green Patch, and stunning bushwalks, and you have one of the most unique coastal experiences in Australia.", ja: "シドニーから南へ約2.5時間、ジャービス・ベイは3つのことで有名です。オーストラリアで最も白い砂（ハイアムズ・ビーチ、厳密には別の入り江）、一緒に泳げる定住イルカ、そしてNSWで唯一、カンガルーが明け方と夕暮れに浜辺を跳ねて歩く場所。ブーデリー国立公園の白砂のビーチ、白い崖のグリーン・パッチ、見事なブッシュウォークを加えれば、オーストラリアでもっとも個性的な海岸体験のひとつになります。", zh: "杰维斯湾位于悉尼以南约 2.5 小时车程处，以三样东西闻名：澳大利亚最白的沙滩（海姆斯海滩，严格来说属于另一个海湾）、可以与之共游的常驻海豚，以及新南威尔士州唯一一处袋鼠常在黎明和黄昏沿沙滩跳跃的地方。再加上布德雷国家公园的白沙滩、白色悬崖的 Green Patch 以及绝美的丛林步道，你就拥有了澳大利亚最独特的海岸体验之一。",
    ko: "시드니에서 남쪽으로 약 2.5시간, 저비스 베이에는 세 가지가 유명합니다: 호주에서 가장 흰 모래 (하임스 비치, 엄밀히는 별도 만), 함께 수영할 수 있는 상주 돌고래, 그리고 NSW에서 캥거루가 새벽과 황혼에 해변을 따라 이동하는 유일한 장소. 부디리 내셔널 파크의 하얀 모래 해변, 하얀 절벽 그린 패치, 환상적인 숲 산책을 더하면 호주에서 가장 독특한 해안 체험 중 하나가 됩니다."
  },
  highlights: [
    { en: "Hyams Beach (whitest sand in Australia)", ja: "ハイアムズ・ビーチ（オーストラリアで最も白い砂）", zh: "海姆斯海滩（澳大利亚最白的沙滩）", ko: "하임스 비치 (호주에서 가장 흰 모래)", icon: "beach" },
    { en: "Swim with wild dolphins", ja: "野生のイルカと泳ぐ", zh: "与野生海豚共游", ko: "야생 돌고래와 수영", icon: "swim" },
    { en: "Kangaroos on the beach at dawn", ja: "明け方のビーチでカンガルー", zh: "黎明时分沙滩上的袋鼠", ko: "새벽 해변의 캥거루", icon: "wheat" },
    { en: "Booderee National Park bushwalks", ja: "ブーデリー国立公園のブッシュウォーク", zh: "布德雷国家公园丛林步道", ko: "부디리 내셔널 파크 산책", icon: "hiking" },
  ],
  bestTime: { en: "Sep–May (warm water for swimming); dawn/dusk for kangaroos year-round", ja: "9–5月（泳ぐのに暖かい水温）。カンガルーは一年中、明け方／夕暮れに", zh: "9 月至次年 5 月（水温温暖适合游泳）；袋鼠全年在黎明/黄昏出没", ko: "9~5월 (수영 따뜻한 바다); 캥거루는 연중 새벽/황혼" },
  gettingThere: { en: "Drive via Princes Hwy south to Huskisson (2.5hrs). No direct train — car or tour bus only.", ja: "Princes Highwayを南下してハスキソンへ（2.5時間）。直通列車はなし — 車かツアーバスのみ。", zh: "沿Princes Highway向南驾车前往赫斯基森（2.5 小时）。没有直达火车 — 只能自驾或乘旅游大巴。", ko: "Princes Highway 남쪽으로 허스키슨까지 운전 (2.5시간). 직행 기차 없음 — 자동차 또는 투어 버스만." },
  suggestedDays: { en: "2–3 days (weekend works well)", ja: "2–3日（週末で十分）", zh: "2–3 天（周末出行即可）", ko: "2~3일 (주말이면 충분)" },
  howToGetThere: {
    en: "**By car:** Head south on the Princes Highway (M1) from Sydney, exit at the Jervis Bay turn-off just past Nowra. The drive to Huskisson takes about 2.5 hours without traffic. Add 30 minutes on a Friday afternoon in summer. Parking in Huskisson is paid ($5/hr) during peak season — the free lot is a 10-minute walk from the main beach.\n\n**By tour bus:** Several operators run day trips from Sydney ($99–$149 AUD return) — most include a dolphin cruise, Hyams Beach visit, and Booderee National Park entry. A good option if you don't want to drive, though you'll be on a schedule.\n\n**No train option:** There's no direct train to Jervis Bay. The closest station is Kiama (2 hrs from Central), then it's a 45-minute drive south. A car is really the best option to see the different beaches and Booderee anyway.", ja: "**車で：** シドニーからPrinces Highway（M1）を南へ進み、ノーラを過ぎた先のジャービス・ベイ出口で降ります。ハスキソンまでの所要時間は渋滞がなければ約2.5時間。夏の金曜午後は30分ほど余分にかかります。繁忙期のハスキソンは駐車が有料（$5/時間）— 無料駐車場はメインビーチから徒歩10分です。\\n\\n**ツアーバスで：** いくつかの業者がシドニー発の日帰りツアーを運行しています（往復$99–$149 AUD）— 多くはイルカクルーズ、ハイアムズ・ビーチ訪問、ブーデリー国立公園入場を含みます。運転したくない人には良い選択ですが、スケジュールに沿うことになります。\\n\\n**列車はありません：** ジャービス・ベイへの直通列車はありません。最寄りの駅はキアマ（セントラルから2時間）で、そこから南へ45分のドライブです。さまざまなビーチとブーデリーを見るなら、いずれにしても車が最良の選択です。", zh: "**自驾：** 从悉尼沿Princes Highway（M1）向南，在刚过诺拉的杰维斯湾出口下高速。不堵车时到赫斯基森约需 2.5 小时。夏季周五下午要多花 30 分钟。旺季时赫斯基森停车收费（$5/小时）— 免费停车场距主海滩步行 10 分钟。\\n\\n**乘旅游大巴：** 几家运营商提供从悉尼出发的一日游（往返 $99–$149 AUD）— 大多含观海豚游船、海姆斯海滩游览和布德雷国家公园门票。不想开车的话是不错的选择，不过行程要按表走。\\n\\n**没有火车：** 没有直达杰维斯湾的火车。最近的火车站是基亚马（距中央车站 2 小时），之后再向南驾车 45 分钟。无论如何，想看不同的海滩和布德雷，租车确实是最好选择。",
    ko: "**자동차:** 시드니에서 Princes Highway(M1)를 타고 남쪽으로, Nowra를 지나 Jervis Bay 방향으로 진출. 허스키슨까지 약 2.5시간. 여름 금요일 오후에는 30분 추가. 성수기에는 허스키슨 주차가 유료($5/시간) — 무료 주차장은 메인 비치에서 도보 10분.\n\n**투어 버스:** 여러 업체가 시드니에서 당일치기 운영 ($99~$149 AUD 왕복) — 대부분 돌고래 크루즈, Hyams Beach, Booderee 국립공원 포함. 운전하기 싫다면 좋은 선택이나 일정에 맞춰야 합니다.\n\n**기차 없음:** Jervis Bay로 직행 기차는 없습니다. 가장 가까운 역은 Kiama(시드니 센트럴에서 2시간)에서 남쪽으로 45분 운전. 여러 해변과 Booderee를 보려면 자동차가 가장 좋습니다."
  },
  bestTimeDetailed: {
    en: "**Summer (Dec–Feb):** Peak season — warm water (22–24°C), long daylight hours, and the best conditions for dolphin-swimming. The downside: crowds, higher prices, and holiday traffic on the Princes Highway. Book accommodation months ahead.\n\n**Autumn (Mar–May):** The sweet spot. The water is still warm from summer, the crowds thin out after Easter, and the kangaroos are more active on the beach at dawn. This is when locals say it's at its best.\n\n**Winter (Jun–Aug):** The quietest time. Too cold for extended swimming (14–16°C water), but the whale migration is spectacular — humpbacks pass close to shore Jun–Jul (north) and Sep–Oct (south). The kangaroos come out earlier and stay later.\n\n**Spring (Sep–Nov):** Warming up again. Dolphins are active, the wildflowers are out in Booderee, and the water becomes swimmable by November. Fewer crowds than summer but beautiful conditions.", ja: "**夏（12–2月）：** ハイシーズン — 暖かい水温（22–24°C）、長い日照時間、イルカと泳ぐのに最適な条件。難点は混雑、物価の上昇、Princes Highwayの行楽渋滞。宿は数か月前に予約を。\\n\\n**秋（3–5月）：** ベストシーズン。海は夏の暖かさが残り、イースターを過ぎると混雑も落ち着き、明け方のビーチではカンガルーがより活発に。地元の人が「一番いい時期」と言うのはこの頃です。\\n\\n**冬（6–8月）：** 最も静かな時期。長時間の遊泳には寒すぎますが（水温14–16°C）、クジラの回遊は圧巻 — ザトウクジラが6–7月（北上）と9–10月（南下）に海岸近くを通過します。カンガルーは出てくるのが早く、帰るのも遅くなります。\\n\\n**春（9–11月）：** 再び暖かくなります。イルカは活発で、ブーデリーでは野花が咲き、11月には泳げる水温に。夏より人は少なく、美しいコンディションです。", zh: "**夏季（12–2 月）：** 旺季 — 温暖的海水（22–24°C）、漫长的日照时间，以及与海豚共游的最佳条件。缺点是拥挤、物价上涨，以及Princes Highway上的假日车流。住宿需提前数月预订。\\n\\n**秋季（3–5 月）：** 黄金时段。海水仍带着夏日的温暖，复活节后人潮渐退，黎明时分沙滩上的袋鼠也更活跃。当地人认为这是一年中最美好的时候。\\n\\n**冬季（6–8 月）：** 最安静的时期。水温偏低（14–16°C），不适合长时间游泳，但鲸鱼迁徙蔚为壮观 — 座头鲸在 6–7 月（北上）和 9–10 月（南下）靠近海岸经过。袋鼠出没更早，停留更晚。\\n\\n**春季（9–11 月）：** 再度回暖。海豚活跃，布德雷野花盛开，到 11 月水温已适合游泳。人比夏季少，景色却十分迷人。",
    ko: "**여름 (12~2월):** 성수기 — 따뜻한 바다(22~24°C), 긴 일조량, 돌고래 수영에 최적 조건. 단점: 인파, 높은 가격, Princes Highway 휴가 교통. 숙소는 몇 달 전에 예약.\n\n**가을 (3~5월):** 최적기. 수온이 여름의 따뜻함 유지, 부활절 이후 인파 감소, 새벽 해변에서 캥거루 활동 증가. 현지인들이 가장 좋은 시기라고 말하는 때.\n\n**겨울 (6~8월):** 가장 한산한 시기. 장시간 수영에는 너무 추움(수온 14~16°C), 하지만 고래 이동이 장관입니다 — 혹등고래가 6~7월(북상), 9~10월(남하)에 해안 가까이를 지나갑니다. 캥거루가 더 일찍 나와 더 늦게까지 활동.\n\n**봄 (9~11월):** 다시 따뜻해지는 시기. 돌고래 활동적, Booderee에 야생화 만발, 11월이면 수영 가능. 여름보다 인파 적고 아름다운 조건."
  },
  topThingsToDo: {
    ja: [
        { title: "\u30cf\u30a4\u30a2\u30e0\u30ba\u30fb\u30d3\u30fc\u30c1\u3067\u65e5\u306e\u51fa\u3092\u773a\u3081\u308b", description: "\u30aa\u30fc\u30b9\u30c8\u30e9\u30ea\u30a2\u3067\u6700\u3082\u767d\u3044\u7802\uff08\u30ae\u30cd\u30b9\u8a8d\u5b9a\uff09 \u2014 \u65e5\u306e\u51fa\u524d\u306b\u6c34\u7b52\u5165\u308a\u306e\u30b3\u30fc\u30d2\u30fc\u3092\u6301\u3063\u3066\u51fa\u304b\u3051\u307e\u3057\u3087\u3046\u3002\u7802\u306f\u7d14\u7c8b\u306a\u767d\u3044\u30b7\u30ea\u30ab\u3067\u3001\u590f\u3067\u3082\u8db3\u5143\u306f\u6dbc\u3057\u3044\u307e\u307e\u3067\u3059\u3002\u65e5\u306e\u51fa\u6642\u306b\u6e7e\u304c\u93e1\u306e\u3088\u3046\u306b\u9759\u307e\u308b\u6761\u4ef6\u306f\u3001\u5199\u771f\u5bb6\u306e\u5922\u3067\u3059\u3002" },
        { title: "\u91ce\u751f\u306e\u30a4\u30eb\u30ab\u3068\u6cf3\u3050", description: "\u30b8\u30e3\u30fc\u30d3\u30b9\u30fb\u30d9\u30a4\u306b\u306f\u7d04100\u982d\u306e\u30d0\u30f3\u30c9\u30a6\u30a4\u30eb\u30ab\u306e\u5b9a\u4f4f\u7fa4\u304c\u751f\u606f\u3057\u3066\u3044\u307e\u3059\u3002\u30cf\u30b9\u30ad\u30bd\u30f3\u767a\u306eDolphin Watch Cruises\u306f2\u6642\u9593\u306e\u30a8\u30b3\u8a8d\u8a3c\u30c4\u30a2\u30fc\u3092\u904b\u884c\u3057\u3001\u906d\u9047\u7387\u306f95%\u4ee5\u4e0a\u3067\u3059\u3002\u8a8d\u53ef\u4e8b\u696d\u8005\u3067\u306f\u30a6\u30a7\u30c3\u30c8\u30b9\u30fc\u30c4\u306e\u63d0\u4f9b\u4ed8\u304d\u3067\u6d77\u4e2d\u904a\u6cf3\u3082\u8a31\u53ef\u3055\u308c\u3066\u3044\u307e\u3059\u3002" },
        { title: "\u660e\u3051\u65b9\u306e\u30d3\u30fc\u30c1\u3067\u30ab\u30f3\u30ac\u30eb\u30fc\u3092\u898b\u3064\u3051\u308b", description: "NSW\u3067\u30a4\u30fc\u30b9\u30bf\u30f3\u30fb\u30b0\u30ec\u30fc\u30fb\u30ab\u30f3\u30ac\u30eb\u30fc\u304c\u5b9a\u671f\u7684\u306b\u30d3\u30fc\u30c1\u3092\u8df3\u306d\u3066\u6b69\u304f\u552f\u4e00\u306e\u5834\u6240\u3067\u3059\u3002\u65e5\u306e\u51fa\u76f4\u524d\u306b\u3001\u30b8\u30e3\u30fc\u30d3\u30b9\u30fb\u30d9\u30a4\u30fb\u30d3\u30ec\u30c3\u30b8\u306e\u8349\u5730\u3001\u307e\u305f\u306f\u30d6\u30fc\u30c7\u30ea\u30fc\u56fd\u7acb\u516c\u5712\u306e\u30b0\u30ea\u30fc\u30f3\u30fb\u30d1\u30c3\u30c1\u3078\u5411\u304b\u3044\u307e\u3057\u3087\u3046\u3002\u8ddd\u96e2\u3092\u4fdd\u3063\u3066\u304f\u3060\u3055\u3044 \u2014 \u52d5\u7269\u5712\u306e\u52d5\u7269\u3067\u306f\u306a\u304f\u91ce\u751f\u3067\u3059\u3002" },
        { title: "\u30d6\u30fc\u30c7\u30ea\u30fc\u56fd\u7acb\u516c\u5712\u3092\u63a2\u7d22\u3059\u308b", description: "\u304b\u3064\u3066\u306f\u6d77\u8ecd\u57fa\u5730\u3067\u3057\u305f\u304c\u3001\u4eca\u306fNSW\u3067\u6700\u3082\u7f8e\u3057\u3044\u56fd\u7acb\u516c\u5712\u306e\u3072\u3068\u3064\u3067\u3059 \u2014 \u767d\u7802\u306e\u30d3\u30fc\u30c1\uff08\u30b0\u30ea\u30fc\u30f3\u30fb\u30d1\u30c3\u30c1\u3001\u30b1\u30a4\u30d6\u30fb\u30d3\u30fc\u30c1\u3001\u30de\u30ec\u30fc\u30ba\u30fb\u30d3\u30fc\u30c1\uff09\u3001\u30a2\u30dc\u30ea\u30b8\u30cb\u306e\u5ca9\u58c1\u753b\u3001\u6d77\u5cb8\u306e\u904a\u6b69\u9053\u3002\u5165\u5834\u6599\u306f\u8eca1\u53f0\u3042\u305f\u308a\u7d04$13 AUD\u3067\u3059\u3002\u690d\u7269\u5712\u306f\u96a0\u308c\u305f\u898b\u3069\u3053\u308d\u3067\u3059\u3002" },
        { title: "White Sands Walk\u3092\u6b69\u304f", description: "\u30cf\u30b9\u30ad\u30bd\u30f3\u3068\u30cf\u30a4\u30a2\u30e0\u30ba\u30fb\u30d3\u30fc\u30c1\u3092\u7d50\u30763km\u306e\u6d77\u5cb8\u30c8\u30ec\u30a4\u30eb\u3067\u3001\u30b9\u30af\u30ea\u30d6\u30ea\u30fc\u30fb\u30ac\u30e0\u306e\u68ee\u3068\u6d77\u5cb8\u306e\u30d2\u30fc\u30b9\u30e9\u30f3\u30c9\u3092\u901a\u308a\u307e\u3059\u3002\u306a\u3060\u3089\u304b\u306a\u52fe\u914d\u3067\u3001\u3042\u3089\u3086\u308b\u4f53\u529b\u30ec\u30d9\u30eb\u306b\u9069\u3057\u3066\u3044\u307e\u3059\u3002\u30b3\u30c8\u30c9\u30ea\u3068\u30ef\u30e9\u30d3\u30fc\u306b\u76ee\u3092\u914d\u308a\u307e\u3057\u3087\u3046\u3002" },
        { title: "\u30de\u30ec\u30fc\u30ba\u30fb\u30d3\u30fc\u30c1\u307e\u305f\u306f\u30db\u30fc\u30eb\u30fb\u30a4\u30f3\u30fb\u30b6\u30fb\u30a6\u30a9\u30fc\u30eb\u3067\u30b7\u30e5\u30ce\u30fc\u30b1\u30ea\u30f3\u30b0", description: "\u30d6\u30fc\u30c7\u30ea\u30fc\u5185\u306e\u4fdd\u8b77\u3055\u308c\u305f\u5165\u308a\u6c5f\u3067\u3001\u900f\u660e\u5ea6\u306f\u629c\u7fa4\u3001\u30a6\u30a3\u30fc\u30c7\u30a3\u30fb\u30b7\u30fc\u30c9\u30e9\u30b4\u30f3\u3084\u8272\u3068\u308a\u3069\u308a\u306e\u30ea\u30fc\u30d5\u30d5\u30a3\u30c3\u30b7\u30e5\u304c\u898b\u3089\u308c\u307e\u3059\u3002\u30b7\u30e5\u30ce\u30fc\u30b1\u30eb\u7528\u5177\u306f\u5fc5\u305a\u6301\u53c2\u3057\u3066\u304f\u3060\u3055\u3044 \u2014 \u73fe\u5730\u3067\u306e\u30ec\u30f3\u30bf\u30eb\u306f\u3042\u308a\u307e\u305b\u3093\u3002\u7a4f\u3084\u304b\u3067\u66c7\u3063\u305f\u65e5\u304c\u6700\u826f\u306e\u6761\u4ef6\u3067\u3059\uff08\u7802\u306e\u7167\u308a\u8fd4\u3057\u304c\u5c11\u306a\u304f\u306a\u308a\u307e\u3059\uff09\u3002" },
        { title: "\u30b0\u30ea\u30fc\u30f3\u30a6\u30a7\u30eb\u30fb\u30dd\u30a4\u30f3\u30c8\u3067\u30ab\u30ad\u3092\u5473\u308f\u3046", description: "\u30b8\u30e3\u30fc\u30d3\u30b9\u30fb\u30d9\u30a4\u304b\u3089\u5317\u3078\u308f\u305a\u304b15\u5206\u3001\u30b0\u30ea\u30fc\u30f3\u30a6\u30a7\u30eb\u30fb\u30dd\u30a4\u30f3\u30c8\u306e\u30ab\u30ad\u990a\u6b96\u5834\u3067\u306f\u3001\u305d\u306e\u5834\u3067\u6bbb\u3092\u958b\u3051\u305f\u30b7\u30c9\u30cb\u30fc\u30fb\u30ed\u30c3\u30af\u30fb\u30aa\u30a4\u30b9\u30bf\u30fc\u3092\u5c0f\u5c4b\u304b\u3089\u76f4\u58f2\u3057\u3066\u3044\u307e\u3059 \u2014 12\u500b\u3067$15\u2013$20 AUD\u3002\u76ee\u6307\u3059\u306a\u3089Jim Wilds Oyster Service\u3067\u3059\u3002\u6c34\u8fba\u306e\u30d4\u30af\u30cb\u30c3\u30af\u30c6\u30fc\u30d6\u30eb\u3067\u5473\u308f\u3044\u307e\u3057\u3087\u3046\u3002" },
      ],
    zh: [
        { title: "\u5728\u6d77\u59c6\u65af\u6d77\u6ee9\u770b\u65e5\u51fa", description: "\u6fb3\u5927\u5229\u4e9a\u6700\u767d\u7684\u6c99\u6ee9\uff08\u7ecf\u5409\u5c3c\u65af\u8ba4\u8bc1\uff09\u2014 \u5e26\u4e0a\u4fdd\u6e29\u74f6\u88c5\u7684\u5496\u5561\uff0c\u5929\u521a\u4eae\u5c31\u5230\u3002\u6c99\u5b50\u662f\u7eaf\u767d\u7684\u4e8c\u6c27\u5316\u7845\uff0c\u590f\u5929\u8e29\u4e0a\u53bb\u4e5f\u4f9d\u7136\u51c9\u723d\u3002\u65e5\u51fa\u65f6\u6d77\u6e7e\u5e73\u9759\u5982\u955c\uff0c\u662f\u6444\u5f71\u5e08\u7684\u68a6\u60f3\u3002" },
        { title: "\u4e0e\u91ce\u751f\u6d77\u8c5a\u5171\u6e38", description: "\u6770\u7ef4\u65af\u6e7e\u662f\u7ea6 100 \u53ea\u5bbd\u543b\u6d77\u8c5a\u5e38\u9a7b\u7684\u5bb6\u56ed\u3002\u4ece\u8d6b\u65af\u57fa\u68ee\u51fa\u53d1\u7684 Dolphin Watch Cruises \u63d0\u4f9b 2 \u5c0f\u65f6\u7684\u751f\u6001\u8ba4\u8bc1\u884c\u7a0b\uff0c\u76ee\u51fb\u7387\u8d85\u8fc7 95%\u3002\u6301\u724c\u8fd0\u8425\u5546\u5141\u8bb8\u6e38\u5ba2\u4e0b\u6c34\u4e0e\u6d77\u8c5a\u5171\u6e38\uff0c\u5e76\u63d0\u4f9b\u6f5c\u6c34\u670d\u3002" },
        { title: "\u9ece\u660e\u65f6\u5206\u5728\u6c99\u6ee9\u4e0a\u5bfb\u627e\u888b\u9f20", description: "\u8fd9\u662f\u65b0\u5357\u5a01\u5c14\u58eb\u5dde\u552f\u4e00\u4e00\u5904\u4e1c\u90e8\u7070\u888b\u9f20\u7ecf\u5e38\u5728\u6c99\u6ee9\u4e0a\u8df3\u8dc3\u7684\u5730\u65b9\u3002\u65e5\u51fa\u524d\u5230\u6770\u7ef4\u65af\u6e7e\u6751\u6216\u5e03\u5fb7\u96f7\u56fd\u5bb6\u516c\u56ed\u7684 Green Patch \u4e00\u5e26\u7684\u8349\u5730\u8fb9\u7f18\u3002\u8bf7\u4fdd\u6301\u8ddd\u79bb \u2014 \u5b83\u4eec\u662f\u91ce\u751f\u52a8\u7269\uff0c\u4e0d\u662f\u52a8\u7269\u56ed\u91cc\u7684\u52a8\u7269\u3002" },
        { title: "\u63a2\u7d22\u5e03\u5fb7\u96f7\u56fd\u5bb6\u516c\u56ed", description: "\u8fd9\u91cc\u66fe\u662f\u6d77\u519b\u57fa\u5730\uff0c\u5982\u4eca\u662f\u65b0\u5357\u5a01\u5c14\u58eb\u5dde\u6700\u7f8e\u7684\u56fd\u5bb6\u516c\u56ed\u4e4b\u4e00 \u2014 \u767d\u6c99\u6ee9\uff08Green Patch\u3001Cave Beach\u3001Murray's Beach\uff09\u3001\u539f\u4f4f\u6c11\u5ca9\u753b\u9057\u5740\u548c\u6d77\u5cb8\u6b65\u9053\u3002\u95e8\u7968\u6bcf\u8f86\u8f66\u7ea6 $13 AUD\u3002\u690d\u7269\u56ed\u662f\u4e00\u5904\u9690\u85cf\u7684\u5b9d\u5730\u3002" },
        { title: "\u8d70\u4e00\u8d70White Sands Walk", description: "\u4e00\u6761 3 \u516c\u91cc\u7684\u6d77\u5cb8\u6b65\u9053\uff0c\u7a7f\u8fc7\u6849\u6811\u6797\u548c\u6d77\u5cb8\u704c\u6728\u8352\u5730\uff0c\u8fde\u63a5\u8d6b\u65af\u57fa\u68ee\u4e0e\u6d77\u59c6\u65af\u6d77\u6ee9\u3002\u5761\u5ea6\u5e73\u7f13\uff0c\u9002\u5408\u5404\u79cd\u4f53\u529b\u6c34\u5e73\u3002\u7559\u610f\u7434\u9e1f\u548c\u5c0f\u888b\u9f20\u3002" },
        { title: "\u5728 Murrays Beach \u6216 Hole in the Wall \u6d6e\u6f5c", description: "\u5e03\u5fb7\u96f7\u56ed\u533a\u5185\u53d7\u4fdd\u62a4\u7684\u5c0f\u6d77\u6e7e\uff0c\u80fd\u89c1\u5ea6\u6781\u4f73\uff0c\u6709\u8349\u6d77\u9f99\u548c\u8272\u5f69\u6591\u6593\u7684\u7901\u77f3\u9c7c\u7c7b\u3002\u8bf7\u81ea\u5907\u6d6e\u6f5c\u88c5\u5907 \u2014 \u73b0\u573a\u4e0d\u63d0\u4f9b\u79df\u8d41\u3002\u98ce\u5e73\u6d6a\u9759\u7684\u9634\u5929\u6761\u4ef6\u6700\u597d\uff0c\u56e0\u4e3a\u6c99\u9762\u53cd\u5149\u8f83\u5f31\u3002" },
        { title: "\u5728\u683c\u6797\u5a01\u5c14\u89d2\u54c1\u751f\u869d", description: "\u5728\u6770\u7ef4\u65af\u6e7e\u4ee5\u5317\u4ec5 15 \u5206\u949f\u8f66\u7a0b\uff0c\u683c\u6797\u5a01\u5c14\u89d2\u7684\u751f\u869d\u517b\u6b96\u573a\u5728\u68da\u5c4b\u91cc\u51fa\u552e\u73b0\u5f00\u7684\u6089\u5c3c\u5ca9\u869d \u2014 \u4e00\u6253 $15\u2013$20 AUD\u3002\u8ba4\u51c6 Jim Wilds Oyster Service\u3002\u53ef\u5c31\u7740\u6d77\u6ee8\u91ce\u9910\u684c\u4eab\u7528\u3002" },
      ],
    en: [
      { title: "Watch sunrise at Hyams Beach", description: "The whitest sand in Australia (Guinness-certified) — get there at dawn with a thermos of coffee. The sand is pure white silica that stays cool underfoot even in summer. The bay glass-out conditions at sunrise are a photographer's dream." },
      { title: "Swim with wild dolphins", description: "Jervis Bay is home to a resident pod of about 100 bottlenose dolphins. Dolphin Watch Cruises from Huskisson run 2-hour eco-certified tours with a 95%+ sighting rate. In-water swimming (wetsuit provided) is permitted with licensed operators." },
      { title: "Spot kangaroos on the beach at dawn", description: "The only place in NSW where eastern grey kangaroos regularly hop along the beach. Head to the grassy verges at Jervis Bay Village or Green Patch in Booderee National Park just before sunrise. Keep your distance — they're wild, not zoo animals." },
      { title: "Explore Booderee National Park", description: "Formerly a navy base, now one of NSW's most beautiful national parks — white-sand beaches (Green Patch, Cave Beach, Murray's Beach), Aboriginal rock art sites, and coastal walking trails. Entry is about $13 per vehicle. The botanical gardens are a hidden gem." },
      { title: "Walk the White Sands Walk", description: "A 3km coastal trail connecting Huskisson to Hyams Beach through Scribbly Gum forest and coastal heathland. Gentle grade, suitable for all fitness levels. Keep an eye out for lyrebirds and wallabies." },
      { title: "Snorkel at Murrays Beach or Hole in the Wall", description: "Protected coves inside Booderee with excellent visibility, weedy sea dragons, and colourful reef fish. Bring your own snorkel gear — no hire on-site. Best conditions are on calm, overcast days (less glare on the sand)." },
      { title: "Oyster tasting at Greenwell Point", description: "Just 15 minutes north of Jervis Bay, the Greenwell Point oyster farms sell freshly shucked Sydney Rock Oysters from the shed — $15–$20 AUD for a dozen. The Jim Wilds Oyster Service is the one to look for. Eat them on the waterfront picnic tables." },
    ],
    ko: [
      { title: "Hyams Beach 일출 감상", description: "호주에서 가장 흰 모래(기네스 인증) — 보온병 커피 들고 새벽에 도착. 여름에도 발 아래 시원한 순백색 실리카 모래. 일출 때 만이 잔잔해지는 순간은 사진작가의 꿈." },
      { title: "야생 돌고래와 수영", description: "Jervis Bay에는 약 100마리의 병코돌고래 상주. 허스키슨 출발 Dolphin Watch Cruises의 2시간 에코 인증 투어, 95% 이상 관측율. 라이선스 업체를 통해 (잠수복 제공) 인워터 수영 가능." },
      { title: "새벽 해변 캥거루 관찰", description: "NSW에서 캥거루가 정기적으로 해변을 따라 이동하는 유일한 장소. 일출 직전 Jervis Bay Village 또는 Booderee 국립공원의 Green Patch 잔디 지역으로. 거리 유지 — 야생 동물입니다." },
      { title: "Booderee 국립공원 탐험", description: "과거 해군 기지였지만 현재 NSW에서 가장 아름다운 국립공원 중 하나 — 하얀 모래 해변(Green Patch, Cave Beach, Murray's Beach), 원주민 암각화 유적지, 해안 산책로. 차량당 약 $13 AUD. 식물원은 숨겨진 보석." },
      { title: "White Sands Walk 산책", description: "허스키슨에서 Hyams Beach까지 3km 해안 트레일, Scribbly Gum 숲과 해안 관목지를 통과. 완만한 경사로 모든 체력 수준 적합. 거문조와 왈라비 관찰 가능." },
      { title: "Murrays Beach 또는 Hole in the Wall 스노클링", description: "Booderee 내 보호된 후미, 뛰어난 시야, weedy sea dragon, 다양한 색상의 암초 물고기. 스노클 장비 직접 지참 — 현장 대여 없음. 흐린 날(모래 눈부심 적음)에 최적." },
      { title: "Greenwell Point에서 굴 시식", description: "Jervis Bay에서 북쪽으로 15분, Greenwell Point 굴 농장에서 직접 깐 시드니 락 오이스터 — 12개에 $15~$20 AUD. Jim Wilds Oyster Service 추천. 해변 피크닉 테이블에서 즐기세요." },
    ]
  },
  proTips: {
    ja: [
        { tip: "\u30a4\u30eb\u30ab\u30af\u30eb\u30fc\u30ba\u306f\u5348\u524d\u306e\u6700\u521d\u306e\u4fbf\u3092\u4e88\u7d04\u3059\u308b", detail: "\u5348\u524d8\u664230\u5206\u306e\u30af\u30eb\u30fc\u30ba\u306f\u3001\u9045\u3044\u4fbf\u3088\u308a\u3082\u6d77\u304c\u7a4f\u3084\u304b\u3067\u30a4\u30eb\u30ab\u306e\u52d5\u304d\u3082\u6d3b\u767a\u3067\u3059\u3002\u5348\u524d11\u6642\u3054\u308d\u304b\u3089\u5f37\u307e\u308b\u6d77\u98a8\u3082\u907f\u3051\u3089\u308c\u307e\u3059\u3002\u3053\u306e\u98a8\u304c\u51fa\u308b\u3068\u6e7e\u304c\u6ce2\u7acb\u3061\u3001\u30a4\u30eb\u30ab\u3092\u898b\u3064\u3051\u306b\u304f\u304f\u306a\u308a\u307e\u3059\u3002" },
        { tip: "\u5915\u66ae\u308c\u7528\u306b\u866b\u3088\u3051\u3092\u6301\u53c2\u3059\u308b", detail: "\u30b8\u30e3\u30fc\u30d3\u30b9\u30fb\u30d9\u30a4\u5468\u8fba\u306e\u6d77\u5cb8\u306e\u4f4e\u6728\u5730\u5e2f\u306f\u3001\u660e\u3051\u65b9\u3068\u5915\u66ae\u308c\u306b\u868a\u306e\u683c\u597d\u306e\u7e04\u5f35\u308a\u306b\u306a\u308a\u307e\u3059\u3002\u866b\u3088\u3051\u306f\u3001\u590f\u306e\u98a8\u306e\u306a\u3044\u65e5\u306b\u51fa\u308b\u30a2\u30d6\u3082\u5bc4\u305b\u3064\u3051\u307e\u305b\u3093\u3002" },
        { tip: "\u663c\u98df\u7528\u306e\u98df\u6599\u306f\u5348\u524d11\u6642\u524d\u306b\u30cf\u30b9\u30ad\u30bd\u30f3\u3067\u8cb7\u3046", detail: "Huskisson General Store\u306e\u30d9\u30fc\u30ab\u30ea\u30fc\u306f\u3001\u9031\u672b\u306f\u6b63\u5348\u307e\u3067\u306b\u30d1\u30a4\u3068\u30bd\u30fc\u30bb\u30fc\u30b8\u30ed\u30fc\u30eb\u304c\u58f2\u308a\u5207\u308c\u307e\u3059\u3002IGA\u306b\u306f\u57fa\u672c\u7684\u306a\u98df\u6599\u304c\u3042\u308a\u307e\u3059\u304c\u3001\u30c7\u30ea\u306e\u54c1\u305e\u308d\u3048\u306f\u9650\u3089\u308c\u307e\u3059\u3002\u9014\u4e2d\u306e\u30ce\u30fc\u30e9\u306e\u30b9\u30fc\u30d1\u30fc\u30de\u30fc\u30b1\u30c3\u30c8\u3067\u8cb7\u3044\u8fbc\u3093\u3067\u304a\u304d\u307e\u3057\u3087\u3046\u3002" },
        { tip: "\u3067\u304d\u308c\u3070\u5b66\u6821\u306e\u4f11\u6687\u671f\u9593\u306f\u907f\u3051\u308b", detail: "\u30b8\u30e3\u30fc\u30d3\u30b9\u30fb\u30d9\u30a4\u306fNSW\u306e\u5bb6\u65cf\u9023\u308c\u306b\u4eba\u6c17\u3067\u3059 \u2014 \u5b66\u6821\u306e\u4f11\u6687\u671f\u9593\uff08\u7279\u306b\u30a4\u30fc\u30b9\u30bf\u30fc\u3068\u30af\u30ea\u30b9\u30de\u30b9\uff09\u306f\u6df7\u96d1\u304c2\u500d\u306b\u306a\u308a\u307e\u3059\u3002\u5b66\u671f\u4e2d\u3068\u4f11\u6687\u4e2d\u306e\u9055\u3044\u306f\u96f2\u6ce5\u306e\u5dee\u3067\u3059\u3002" },
      ],
    zh: [
        { tip: "\u89c2\u6d77\u8c5a\u6e38\u8239\u8bf7\u9884\u8ba2\u6e05\u6668\u7b2c\u4e00\u73ed", detail: "\u65e9\u4e0a 8:30 \u7684\u90a3\u73ed\u6d77\u6c34\u66f4\u5e73\u9759\uff0c\u6d77\u8c5a\u4e5f\u66f4\u6d3b\u8dc3\u3002\u4f60\u8fd8\u80fd\u8d76\u5728\u4e0a\u5348 11 \u70b9\u5de6\u53f3\u8d77\u7684\u6d77\u98ce\u4e4b\u524d\u51fa\u6d77\uff0c\u90a3\u65f6\u6d77\u6e7e\u4f1a\u53d8\u5f97\u98a0\u7c38\uff0c\u66f4\u96be\u53d1\u73b0\u6d77\u8c5a\u3002" },
        { tip: "\u9ec4\u660f\u51fa\u884c\u8bb0\u5f97\u5e26\u9a71\u868a\u6db2", detail: "\u6770\u7ef4\u65af\u6e7e\u5468\u8fb9\u7684\u6d77\u5cb8\u704c\u6728\u5730\u5728\u9ece\u660e\u548c\u9ec4\u660f\u662f\u868a\u5b50\u7684\u91cd\u707e\u533a\u3002\u9a71\u868a\u6db2\u8fd8\u80fd\u9a71\u8d76\u590f\u5b63\u65e0\u98ce\u65e5\u5b50\u91cc\u51fa\u73b0\u7684\u9a6c\u8747\u3002" },
        { tip: "\u4e0a\u5348 11 \u70b9\u524d\u5728\u8d6b\u65af\u57fa\u68ee\u5907\u597d\u5348\u9910", detail: "\u8d6b\u65af\u57fa\u68ee\u6742\u8d27\u5e97\u7684\u9762\u5305\u623f\u5468\u672b\u4e00\u5230\u4e2d\u5348\u5c31\u4f1a\u5356\u5149\u8089\u6d3e\u548c\u9999\u80a0\u5377\u3002IGA \u6709\u57fa\u672c\u98df\u6750\uff0c\u4f46\u719f\u98df\u9009\u62e9\u6709\u9650\u3002\u6765\u7a0b\u65f6\u5728\u8bfa\u62c9\u7684\u8d85\u5e02\u5148\u91c7\u8d2d\u597d\u3002" },
        { tip: "\u5c3d\u91cf\u907f\u5f00\u5b66\u6821\u5047\u671f", detail: "\u6770\u7ef4\u65af\u6e7e\u662f\u65b0\u5357\u5a01\u5c14\u58eb\u5dde\u5bb6\u5ead\u7684\u631a\u7231 \u2014 \u5b66\u6821\u5047\u671f\u671f\u95f4\uff0c\u5c24\u5176\u662f\u590d\u6d3b\u8282\u548c\u5723\u8bde\u8282\uff0c\u4eba\u6d41\u5bc6\u5ea6\u4f1a\u7ffb\u500d\u3002\u5b66\u671f\u5185\u4e0e\u5047\u671f\u7684\u5dee\u522b\u5929\u5dee\u5730\u522b\u3002" },
      ],
    en: [
      { tip: "Book the dolphin cruise for the first morning slot", detail: "The 8:30am cruise has calmer water and more active dolphins than later runs. You also beat the sea breeze that picks up around 11am, which can make the bay choppy and spotting harder." },
      { tip: "Pack mosquito repellent for dusk", detail: "The coastal bushland around Jervis Bay is prime mosquito territory at dawn and dusk. The repellent will also deter the March flies that come out on still summer days." },
      { tip: "Get lunch supplies in Huskisson before 11am", detail: "The Huskisson General Store bakery sells out of pies and sausage rolls by midday on weekends. The IGA has basic supplies but limited deli options. Stock up on the way in at the Nowra supermarket." },
      { tip: "Avoid school holidays if you can", detail: "Jervis Bay is a favourite for NSW families — school holiday periods (especially Easter and Christmas) double the crowd density. The difference between term-time and holiday is night and day." },
    ],
    ko: [
      { tip: "돌고래 크루즈 첫 아침 시간대 예약", detail: "오전 8:30 크루즈는 더 잔잔한 바다와 더 활동적인 돌고래를 만날 기회. 오전 11시경 해풍이 불기 전이라 만이 출렁이지 않음." },
      { tip: "해질녘 모기퇴치제 필수", detail: "Jervis Bay 주변 해안 관목지는 새벽과 해질녘 모기 천국. 모기퇴치제는 여름 날씨에 나타나는 등에도 효과적." },
      { tip: "오전 11시 전에 허스키슨에서 점심 준비", detail: "허스키슨 제너럴 스토어 베이커리는 주말 정오면 파이와 소시지 롤 매진. IGA에 기본 식품은 있지만 델리 옵션 제한. Nowra 슈퍼마켓에서 미리 준비." },
      { tip: "방학 기간 피하기", detail: "Jervis Bay는 NSW 가족들에게 인기 — 방학(특히 부활절과 크리스마스)에는 인파가 두 배. 학기 중과 방학의 차이는 극명합니다." },
    ]
  },
  attractions: [
    {
      name: { en: "Hyams Beach sunrise", ja: "ハイアムズ・ビーチの日の出", zh: "海姆斯海滩日出", ko: "하임스 비치 일출" },
      blurb: {
        en: "Often-cited as having the world's whitest sand — pack a thermos, walk at dawn, and watch the bay glass out. Calm for swimming at both ends.", ja: "世界一白い砂を持つとよく言われるビーチ — 水筒を持って明け方に散歩し、入り江が鏡のように静まる瞬間を眺めましょう。両端とも遊泳に穏やかです。", zh: "常被称为拥有世界上最白的沙滩 — 带上保温瓶，黎明时分散步，看海湾渐渐平静如镜。两端都水波不兴，适合游泳。",
        ko: "세계에서 가장 흰 모래로 자주 인용되는 해변 — 보온병 챙겨 새벽에 산책하며 만이 잔잔해지는 순간을 즐기세요. 양쪽 끝 모두 수영에 적합.",
      },
      time: { en: "2 hrs", ja: "2時間", zh: "2小时", ko: "2시간" },
      cost: { en: "Free", ja: "無料", zh: "免费", ko: "무료" },
    },
    {
      name: { en: "Dolphin-watching cruise (Jervis Bay Wild)", ja: "イルカ観賞クルーズ（Jervis Bay Wild）", zh: "观海豚游船（Jervis Bay Wild）", ko: "돌고래 관람 크루즈 (Jervis Bay Wild)" },
      blurb: {
        en: "2-hour eco-cruise from Huskisson with a 95%+ dolphin sighting rate year-round. Permits permit the boat to drift in close — pods often swim alongside for several minutes.", ja: "ハスキソン発の2時間エコクルーズ。一年を通してイルカ遭遇率95%以上。許可を得た船は近づいて漂うことができ、群れが数分間船と並んで泳ぐこともよくあります。", zh: "从赫斯基森出发的 2 小时生态游船，全年海豚目击率超过 95%。持证允许船只靠近漂流 — 海豚群常常与船同行数分钟。",
        ko: "허스키슨에서 출발하는 2시간 에코 크루즈 연중 95% 이상 돌고래 관측 확률. 보트가 가까이 떠들 권리가 있어 무리가 수 분간 배와 함께 헤엄치는 장면도 흔합니다.",
      },
      time: { en: "2.5 hrs (incl. boarding)", ja: "2.5時間（乗船含む）", zh: "2.5 小时（含登船）", ko: "2.5시간 (탑승 포함)" },
      cost: { en: "From $90 AUD (adult); children cheaper", ja: "大人$90 AUDから、子供は割安", zh: "成人 $90 AUD 起；儿童更便宜", ko: "성인 $90 AUD부터; 어린이 할인" },
    },
    {
      name: { en: "Booderee bushwalk + kangaroos at dawn", ja: "ブーデリーのブッシュウォーク＋明け方のカンガルー", zh: "布德雷丛林步道 + 黎明袋鼠", ko: "부디리 산책 + 새벽 캥거루" },
      blurb: {
        en: "Booderee National Park (entry ~$13 AUD/vehicle) at the right edge of the bay — white-sand beaches plus resident eastern-grey kangaroos on the lawn at Jervis Bay village at dawn.", ja: "入り江の右手にあるブーデリー国立公園（入場料 車1台あたり約$13 AUD）— 白砂のビーチ、そして明け方にはジャービス・ベイ・ビレッジの芝生で見られる定住のイースタン・グレー・カンガルー。", zh: "位于海湾右缘的布德雷国家公园（每辆车入场约 $13 AUD）— 白沙滩，以及黎明时分在杰维斯湾村草坪上栖息的东部灰袋鼠。",
        ko: "만 우측 끝의 부디리 국립공원 (입장료 차량당 약 $13 AUD) — 하얀 모래 해변과 함께 Jervis Bay 마을의 잔디밭에서 새벽에 만날 수 있는 동회색 캥거루.",
      },
      time: { en: "Half day", ja: "半日", zh: "半天", ko: "반나절" },
      cost: { en: "~ $13 AUD per vehicle (check current pass)", ja: "車1台あたり約$13 AUD（最新のパスを確認）", zh: "每辆车约 $13 AUD（请确认当前通行证）", ko: "차량당 약 $13 AUD (현행 패스 확인)" },
    },
    {
      name: { en: "Cape St George Lighthouse ruins", ja: "セント・ジョージ岬灯台跡", zh: "圣乔治角灯塔废墟", ko: "케이프 세인트 조지 등대 폐허" },
      blurb: {
        en: "The roofless ruins of an 1860 lighthouse on the cliff top in Booderee, reached by 3km of unsealed road. It is the best whale-watching platform in the park from June to November; park entry is $13 a vehicle.",
        ja: "ブーデリーの崖上にある1860年灯台の屋根のない廃墟で、未舗装路3kmの先。6月〜11月は公園で最高のホエールウォッチング台、公園入場は車1台$13。",
        zh: "布德里悬崖上一座1860年灯塔的无顶废墟，需走3公里土路。6月至11月是园内最好的观鲸平台；公园门票每车 $13。",
        ko: "부디리의 절벽 위 1860년 등대의 지붕 없는 폐허, 비포장 3km. 6~11월은 공원 최고의 고래 관측대, 공원 입장 차량당 $13.",
      },
      time: { en: "45 mins", ja: "45分", zh: "45分钟", ko: "45분" },
      cost: { en: "$13 vehicle park entry", ja: "公園入場 車1台$13", zh: "公园门票每车 $13", ko: "공원 입장 차량당 $13" },
    },
    {
      name: { en: "Honeymoon Bay", ja: "ハネムーン・ベイ", zh: "蜜月湾", ko: "허니문 베이" },
      blurb: {
        en: "A sheltered cove inside Booderee with flat rocks, clear water and a day-use picnic area, good for snorkelling when the swell is down. The gate closes in the evening and the same park entry covers it.",
        ja: "ブーデリー内の入り江で、平らな岩、澄んだ水、日帰り用ピクニック場があり、うねりが低いときはシュノーケルに良い。門は夕方に閉まり、同じ公園入場料で入れます。",
        zh: "布德里园内的避风小湾，有平岩、清水和日间野餐区，浪小时适合浮潜。闸门傍晚关闭，同一张公园门票即可进入。",
        ko: "부디리 안쪽의 아늑한 작은 만으로 평평한 바위, 맑은 물, 당일 피크닉 구역이 있고 스웰이 낮을 때 스노클링에 좋음. 문은 저녁에 닫고 같은 공원 입장료로 들어감.",
      },
      time: { en: "2 hrs", ja: "2時間", zh: "2小时", ko: "2시간" },
      cost: { en: "$13 vehicle park entry", ja: "公園入場 車1台$13", zh: "公园门票每车 $13", ko: "공원 입장 차량당 $13" },
    },
    {
      name: { en: "Huskisson Maritime Museum", ja: "ハスキソン海事博物館", zh: "赫斯基森海事博物馆", ko: "허스키슨 해양박물관" },
      blurb: {
        en: "The Jervis Bay Maritime Museum tells the bay's fishing, shipbuilding and Koori history around the restored Lady Denman ferry. Adult entry is about $10 and an hour covers it properly.",
        ja: "復元されたレディ・デンマン号のフェリーを中心に、湾の漁業、造船、先住民の歴史を伝える博物館。大人約$10、1時間で十分に見て回れます。",
        zh: "以修复的Lady Denman号渡轮为中心，讲述海湾的渔业、造船与原住民历史。成人约 $10，一小时可看得充分。",
        ko: "복원된 레이디 덴먼 페리를 중심으로 만의 어업, 조선, 원주민 역사를 전하는 박물관. 성인 약 $10, 한 시간이면 충분히 봄.",
      },
      time: { en: "1 hr", ja: "1時間", zh: "1小时", ko: "1시간" },
      cost: { en: "$10 adult, $5 child", ja: "大人$10、子供$5", zh: "成人 $10、儿童 $5", ko: "성인 $10, 어린이 $5" },
    },
  ],
};

export default jervisBay;
