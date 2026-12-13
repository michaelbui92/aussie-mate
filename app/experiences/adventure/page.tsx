// Server component — bilingual Sydney/NSW adventure guide.
// Stub structure: hero, sections, safety, packing, emergency.
// Content intentionally brief so the team can flesh it out with the
// real data per-adventure (Blue Mountains, Snowies, coastal walks etc).

import PageHero from "@/components/PageHero";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { pageMeta } from "@/lib/page-meta";
import {En, Ja, Ko, Zh} from "@/components/LangBlocks";
import { pickLocale } from "@/lib/locale";
import EditorialSection, {
  type EditorialSectionData,
} from "@/components/EditorialSection";
import { Mountain, Shield, AlertTriangle, Sun, MapPin } from "@/components/Icons";
import { seoFor, withSeo } from "@/lib/seo";

type AdventureSection = Omit<EditorialSectionData, "items"> & {
  items: Array<{ label: string; koLabel?: string; jaLabel?: string; zhLabel?: string; en: string; ko: string; ja?: string; zh?: string }>;
};

const sections: AdventureSection[] = [
  {
    id: "blue-mountains",
    iconKey: "Mountain",
    accent: "sky",
    title: "Blue Mountains day hikes",
    koTitle: "블루마운틴 당일 하이킹",
    jaTitle: "\u30d6\u30eb\u30fc\u30fb\u30de\u30a6\u30f3\u30c6\u30f3\u30ba\u306e\u65e5\u5e30\u308a\u30cf\u30a4\u30ad\u30f3\u30b0",
    zhTitle: "\u84dd\u5c71\u4e00\u65e5\u5f92\u6b65",
    desc: "World Heritage bushwalks within 2 hours of Sydney",
    koDesc: "시드니에서 2시간 거리의 세계유산 bushwalk",
    jaDesc: "\u30b7\u30c9\u30cb\u30fc\u304b\u30892\u6642\u9593\u4ee5\u5185\u306e\u4e16\u754c\u907a\u7523\u30d6\u30c3\u30b7\u30e5\u30a6\u30a9\u30fc\u30af",
    zhDesc: "\u8ddd\u6089\u5c3c2\u5c0f\u65f6\u5185\u7684\u4e16\u754c\u9057\u4ea7\u4e1b\u6797\u6b65\u9053",
    items: [
      { label: "The Three Sisters Walk",
      jaLabel: "\u30b9\u30ea\u30fc\u30fb\u30b7\u30b9\u30bf\u30fc\u30ba\u30fb\u30a6\u30a9\u30fc\u30af",
      zhLabel: "\u4e09\u59d0\u59b9\u5cf0\u6b65\u9053",
      koLabel: "Three Sisters \uc0b0\ucc45\ub85c", en: "Easy 1km flat walk from Katoomba Station to Echo Point. The most iconic Blue Mountains view — the three sandstone pillars at sunrise are unforgettable. Wheelchair-accessible. Free. Go early (before 9am) to beat the tour bus crowds.", ja: "カトゥーンバ駅からエコー・ポイントまでの1kmの平坦な道のりを気軽に散策。最も象徴的なブルー・マウンテンズの眺め——日の出の三つの砂岩の柱は忘れられません。車椅子対応。無料。ツアーバスの混雑を避けるため早めに(午前9時前に)行きましょう。", zh: "从卡通巴车站到回声角轻松平坦的1公里步道。蓝山最具标志性的景观——日出时分的三座砂岩柱令人难忘。无障碍轮椅通行。免费。请尽早前往(上午9点前)以避开旅游大巴的人潮。", ko: "카툼바역에서 에코 포인트까지 1km 평지 산책. 가장 상징적인 블루마운틴 전망 — 일출의 세 사암 기둥은 잊을 수 없습니다. 휠체어 접근 가능. 무료. 투어 버스가 오기 전인 오전 9시 이전에 가세요." },
      { label: "Wentworth Falls Loop",
      jaLabel: "\u30a6\u30a7\u30f3\u30c8\u30ef\u30fc\u30b9\u30fb\u30d5\u30a9\u30fc\u30eb\u30ba\u30fb\u30eb\u30fc\u30d7",
      zhLabel: "\u6e29\u7279\u6c83\u65af\u7011\u5e03\u73af\u7ebf",
      koLabel: "Wentworth Falls \uc21c\ud658 \ucf54\uc2a4", en: "Moderate 3km loop past three lookouts and the base of the falls. Allow 2 hours. The National Pass section cuts along the cliff face — stunning but has steep stairs. Bring water and a light jacket for the spray at the base.", ja: "3つの展望台と滝のふもとを巡る中級者向け3kmループ。所要2時間。ナショナル・パス区間は崖の岩壁に沿って続きます——見事ですが急な階段があります。水と、ふもとの水しぶき対策に薄手のジャケットを持参してください。", zh: "途经三处观景台和瀑布底部的3公里中等难度环线。需2小时。国家步道(National Pass)段沿崖壁而行——景色惊艳但有陡峭台阶。请带水和一件薄外套，以应对瀑布底部的飞沫。", ko: "세 전망대와 폭포 아래를 지나는 3km 중급 루프. 2시간 소요. National Pass 구간은 절벽면을 따라 이어집니다 — 환상적이지만 가파른 계단이 있습니다. 물과 폭포 물보라를 대비한 얇은 재킷을 챙기세요." },
      { label: "Grand Canyon Track",
      jaLabel: "\u30b0\u30e9\u30f3\u30c9\u30fb\u30ad\u30e3\u30cb\u30aa\u30f3\u30fb\u30c8\u30e9\u30c3\u30af",
      zhLabel: "Grand Canyon\u6b65\u9053",
      koLabel: "Grand Canyon \ud2b8\ub799", en: "6km loop through ancient rainforest, past waterfalls and under cliff overhangs. 3-4 hours. Steep stairs in places — proper hiking shoes required. Start from Evans Lookout. The fern-covered walls and trickling creeks make it feel like a different world.", ja: "太古の熱帯雨林、滝、崖の張り出しの下を通る6kmループ。3〜4時間。所々に急な階段——適切なハイキングシューズが必要。エバンズ・ルックアウトから出発。シダに覆われた壁とせせらぐ小川が、まるで別世界のような感覚を生み出します。", zh: "穿越古老雨林、途经瀑布和崖壁悬岩的6公里环线。3〜4小时。部分路段台阶陡峭——需要正规的徒步鞋。从埃文斯观景台出发。覆满蕨类的岩壁和潺潺溪流让人仿佛置身另一个世界。", ko: "고대 우림, 폭포, 절벽 아래를 지나는 6km 루프. 3-4시간. 곳곳에 가파른 계단 — 적절한 하이킹화 필요. Evans Lookout에서 시작. 양치류로 덮인 벽과 졸졸 흐르는 시내가 완전히 다른 세상 같은 느낌을 줍니다." },
      { label: "Lockleys Pylon Walk",
      jaLabel: "Lockleys Pylon \u30a6\u30a9\u30fc\u30af",
      zhLabel: "Lockleys Pylon\u6b65\u9053",
      koLabel: "Lockleys Pylon \uc0b0\ucc45\ub85c", en: "A quieter alternative to the Three Sisters — 5km return from the Nepean Lookout carpark with panoramic views across the Megalong Valley. Less crowded than Echo Point and the valley views are just as spectacular. Allow 2-3 hours. The track is well-graded but narrow in sections.", ja: "スリー・シスターズの静かな代替コース——ネピアン・ルックアウトの駐車場から5km往復で、メガロング・バレーを一望するパノラマ。エコー・ポイントより混雑が少なく、谷の眺めも同じくらい素晴らしい。所要2〜3時間。道はよく整備されていますが、一部狭い区間があります。", zh: "三姐妹峰之外的清静选择——从尼皮恩观景台停车场往返5公里，可饱览梅加隆谷全景。比回声角人少，谷地风光同样壮观。需2〜3小时。步道修整良好，但部分路段较窄。", ko: "Three Sisters의 조용한 대안 — Nepean Lookout 주차장에서 5km 왕복, Megalong Valley의 파노라마 뷰. Echo Point보다 한적하고 계곡 전망도 훌륭합니다. 2-3시간 소요. 잘 정비된 트랙이지만 일부 구간은 좁습니다." },
    ],
  },
  {
    id: "coastal-walks",
    iconKey: "MapPin",
    accent: "coast",
    title: "Coastal cliff walks",
    koTitle: "해안 절벽 산책",
    jaTitle: "\u6d77\u5cb8\u306e\u5d16\u6b69\u304d",
    zhTitle: "\u6d77\u5cb8\u60ac\u5d16\u6b65\u9053",
    desc: "Sydney's harbour and coastline from above",
    koDesc: "위에서 바라보는 시드니 항구와 해안선",
    jaDesc: "\u9ad8\u53f0\u304b\u3089\u898b\u308b\u30b7\u30c9\u30cb\u30fc\u306e\u30cf\u30fc\u30d0\u30fc\u3068\u6d77\u5cb8\u7dda",
    zhDesc: "\u4ece\u9ad8\u5904\u4fef\u77b0\u6089\u5c3c\u7684\u6d77\u6e2f\u4e0e\u6d77\u5cb8\u7ebf",
    items: [
      { label: "Bondi to Coogee Walk",
      jaLabel: "\u30dc\u30f3\u30c0\u30a4\u301c\u30af\u30fc\u30b8\u30fc\u6d77\u5cb8\u30a6\u30a9\u30fc\u30af",
      zhLabel: "\u90a6\u8fea\u81f3\u5e93\u5409\u6b65\u9053",
      koLabel: "Bondi to Coogee \uc0b0\ucc45\ub85c", en: "The classic 6km coastal walk. Takes 2 hours one way, passing Tamarama, Bronte, and Clovelly beaches. Lots of cafes, ocean pools, and photo stops. Do it early morning (before 8am) to avoid the heat and crowds — the light over the ocean at that hour is worth the early alarm.", ja: "定番の6km海岸ウォーク。片道2時間で、タマラマ、ブロンティ、クロベリーの各ビーチを通ります。カフェ、オーシャン・プール、写真スポットがたくさん。暑さと混雑を避けるため早朝(午前8時前)に行きましょう——その時間の海に差す光は早起きの価値があります。", zh: "经典6公里海岸步道。单程2小时，途经塔玛拉玛、布朗特和克洛夫利海滩。咖啡馆、海洋泳池和拍照点众多。请在清晨(上午8点前)前往以避开炎热与人潮——那个时辰洒在海面上的光线，值得你早起。", ko: "클래식 6km 해안 산책. 편도 2시간, Tamarama, Bronte, Clovelly 해변을 지납니다. 카페, 바다 수영장, 사진 명소가 많습니다. 더위와 인파를 피해 이른 아침(오전 8시 전)에 가세요 — 그 시간의 바다 위 빛은 일찍 일어날 가치가 있습니다." },
      { label: "Manly to Spit Walk",
      jaLabel: "\u30de\u30f3\u30ea\u30fc\u301c\u30b9\u30d4\u30c3\u30c8\u30fb\u30a6\u30a9\u30fc\u30af",
      zhLabel: "\u66fc\u5229\u81f3\u65af\u76ae\u7279\u6b65\u9053",
      koLabel: "Manly to Spit \uc0b0\ucc45\ub85c", en: "10km through Sydney Harbour National Park on the north shore. 3-4 hours. Quietest on weekdays — you'll pass secluded beaches, Aboriginal rock engravings at Grotto Point, and gorgeous harbour views. End with fish and chips at the Spit Bridge kiosk. Bring more water than you think — there are no shops along the way.", ja: "北岸のシドニー港国立公園を10km。3〜4時間。平日が最も静かです——人けのないビーチ、グロット・ポイントのアボリジナル岩刻画、美しい港の眺めを通ります。スピット・ブリッジの売店でフィッシュ・アンド・チップスで締めくくり。思っているより多くの水を持参してください——途中に店がありません。", zh: "穿越北岸悉尼港国家公园的10公里步道。3〜4小时。平日最为清静——你会经过幽静的海滩、格罗托角的原住民岩刻，以及迷人的海港风光。最后在斯皮特桥小吃亭吃炸鱼薯条收尾。请比想象中多带些水——沿途没有商店。", ko: "시드니 항구 북쪽 해안의 국립공원을 가로지르는 10km. 3-4시간. 평일이 가장 한적합니다 — 한적한 해변, Grotto Point의 원주민 암각화, 아름다운 항구 전망을 지납니다. Spit Bridge 매점에서 피시앤칩스로 마무리하세요. 예상보다 많은 물을 가져가세요 — 길에 상점이 없습니다." },
      { label: "Coogee to Maroubra",
      jaLabel: "\u30af\u30fc\u30b8\u30fc\u301c\u30de\u30eb\u30fc\u30d6\u30e9",
      zhLabel: "\u5e93\u5409\u81f3\u9a6c\u9c81\u5e03\u62c9",
      koLabel: "Coogee to Maroubra", en: "A quieter alternative to the Bondi-Coogee walk. 4km one way past Mahon Pool, Lurline Bay, the historic Deserted Beach club, and the dramatic Maroubra headland. The Maroubra rock platform at the end is excellent for gentle body surfing (swim between the flags).", ja: "ボンダイ〜クージー・ウォークの静かな代替コース。片道4kmで、マホン・プール、ラーリン・ベイ、歴史あるデザーテッド・ビーチ・クラブ、そして劇的なマルーブラ・ヘッドランドを通ります。終点のマルーブラ岩礁はゆるやかなボディサーフィンに最適(旗の間で泳いでください)。", zh: "邦迪至库吉步道之外的清静选择。单程4公里，途经马洪泳池、勒林湾、历史悠久的荒漠海滩俱乐部，以及壮观的马鲁布拉海岬。终点处的马鲁布拉岩台非常适合温和的身体冲浪(请在红黄旗之间游泳)。", ko: "Bondi-Coogee보다 한적한 대안. 4km 편도, Mahon Pool, Lurline Bay, 역사적인 Deserted Beach 클럽, 극적인 Maroubra 절벽을 지납니다. 끝의 Maroubra 암석 플랫폼은 가벼운 바디서핑에 좋습니다(깃발 사이에서 수영)." },
    ],
  },
  {
    id: "royal-national-park",
    iconKey: "Mountain",
    accent: "coast",
    title: "Royal National Park",
    koTitle: "로열 내셔널 파크",
    jaTitle: "\u30ed\u30a4\u30e4\u30eb\u30fb\u30ca\u30b7\u30e7\u30ca\u30eb\u30fb\u30d1\u30fc\u30af",
    zhTitle: "\u7687\u5bb6\u56fd\u5bb6\u516c\u56ed",
    desc: "Australia's oldest national park — coastal cliffs and hidden beaches",
    koDesc: "호주 최초의 국립공원 — 해안 절벽과 숨겨진 해변",
    jaDesc: "\u30aa\u30fc\u30b9\u30c8\u30e9\u30ea\u30a2\u6700\u53e4\u306e\u56fd\u7acb\u516c\u5712 \u2014 \u6d77\u5cb8\u306e\u5d16\u3068\u96a0\u308c\u305f\u30d3\u30fc\u30c1",
    zhDesc: "\u6fb3\u5927\u5229\u4e9a\u6700\u53e4\u8001\u7684\u56fd\u5bb6\u516c\u56ed\u2014\u2014\u6d77\u5cb8\u60ac\u5d16\u548c\u9690\u85cf\u6d77\u6ee9",
    items: [
      { label: "Coast Track (overnight)",
      jaLabel: "\u30b3\u30fc\u30b9\u30c8\u30fb\u30c8\u30e9\u30c3\u30af\uff081\u6cca\uff09",
      zhLabel: "\u6d77\u5cb8\u6b65\u9053\uff08\u8fc7\u591c\uff09",
      koLabel: "Coast Track (1\ubc15)", en: "A 26km multi-day walk along dramatic sandstone cliffs, through pockets of rainforest, and past empty beaches. The full track takes 2 days with camping at North Era. Highlights: the Figure Eight Pools (check tides!), Eagle Rock, and the view from Big Marley Hill. Book camping permits online before you go.", ja: "劇的な砂岩の崖、点在する熱帯雨林、そして誰もいないビーチ沿いを歩く26kmの数日間トレック。全行程はノース・エラでキャンプしながら2日。ハイライト:フィギュア・エイト・プール(潮汐を必ず確認!)、イーグル・ロック、ビッグ・マーリー・ヒルからの眺め。出発前にオンラインでキャンプ許可を予約してください。", zh: "沿壮观砂岩崖壁、穿行片片雨林、途经空旷海滩的26公里多日步道。全程需2天，在北伊拉露营。亮点:8字泳池(务必查看潮汐!)、鹰岩，以及大马利山的景色。出发前请在线预订露营许可。", ko: "드라마틱한 사암 절벽, 우림 지역, 텅 빈 해변을 따라 이어지는 26km 다일간 산책로. 전체 트랙은 North Era에서 캠핑하며 2일 소요. 하이라이트: Figure Eight Pools(조수 확인 필수!), Eagle Rock, Big Marley Hill 전망. 캠핑 허가는 사전 온라인 예약 필수." },
      { label: "Wattamolla Beach & lagoon",
      jaLabel: "Wattamolla \u30d3\u30fc\u30c1\uff06\u6f5f\u6e56",
      zhLabel: "Wattamolla\u6d77\u6ee9\u4e0e\u6f5f\u6e56",
      koLabel: "Wattamolla \ud574\ubcc0 & \uc11d\ud638", en: "A beautiful beach with a protected lagoon fed by a waterfall — one of the safest swimming spots in the park. The waterfall pool is perfect for families. Walk across the sand to the ocean beach beyond. Park entry ~$12 per vehicle. Gets busy on summer weekends — arrive by 9am or go on a weekday.", ja: "滝が注ぐ保護された潟湖がある美しいビーチ——公園内でも最も安全な遊泳スポットの一つ。滝の水たまりは家族連れに最適。砂浜を渡って先の海のビーチまで歩いてみましょう。公園入場料は車1台あたり約$12。夏の週末は混雑します——午前9時までに到着するか、平日に行きましょう。", zh: "一处美丽的沙滩，拥有由瀑布注入的受保护潟湖——园内最安全的游泳点之一。瀑布水潭非常适合家庭。可穿过沙滩走到远处的海洋海滩。公园门票每辆车约$12。夏季周末人多——请在上午9点前到达，或选择平日前往。", ko: "폭포수 공급을 받는 보호된 석호가 있는 아름다운 해변 — 공원 내 가장 안전한 수영 명소. 폭포수 웅덩이는 가족에게 완벽. 모래사장을 건너 너머의 바다 해변으로 걸어가보세요. 공원 입장료 차량당 약 $12. 여름 주말은 붐빔 — 오전 9시까지 도착하거나 평일에 가세요." },
      { label: "Bundeena to Wedding Cake Rock",
      jaLabel: "\u30d6\u30f3\u30c7\u30a3\u30fc\u30ca\u301c\u30a6\u30a7\u30c7\u30a3\u30f3\u30b0\u30fb\u30b1\u30fc\u30ad\u30fb\u30ed\u30c3\u30af",
      zhLabel: "\u672c\u8fea\u7eb3\u81f3\u5a5a\u793c\u86cb\u7cd5\u5ca9",
      koLabel: "Bundeena to Wedding Cake Rock", en: "An easy 4km return walk from Bundeena village to the iconic Wedding Cake Rock — a white sandstone formation on the edge of the cliff. The rock itself is fenced off (it's unstable and sections have collapsed), but the coastal views from the nearby lookouts are spectacular. Combine with lunch at the Bundeena Ferry wharf cafes.", ja: "ブンディーナ村から象徴的なウェディング・ケーキ・ロックまでの気軽な4km往復ウォーク——崖の縁にある白い砂岩の岩層。岩自体は立入禁止の柵で囲まれています(不安定で一部が崩落しているため)が、近くの展望台からの海岸の眺めは見事です。ブンディーナ・フェリー桟橋のカフェでのランチと組み合わせましょう。", zh: "从本迪纳村到标志性婚礼蛋糕岩的轻松4公里往返步道——崖边的一处白色砂岩岩层。岩石本身已被围栏隔离(它不稳定，已有部分坍塌)，但附近观景台的海岸风光极为壮观。可与本迪纳渡轮码头咖啡馆的午餐搭配。", ko: "Bundeena 마을에서 상징적인 Wedding Cake Rock까지 4km 왕복 쉬운 산책 — 절벽 가장자리의 흰 사암 구조물. 바위 자체는 울타리가 쳐져 있습니다(불안정하고 일부 붕괴됨)만, 근처 전망대의 해안 전망은 장관입니다. Bundeena Ferry 선착장 카페에서 점심과 결합하세요." },
    ],
  },
  {
    id: "snowy-mountains",
    iconKey: "Mountain",
    accent: "stone",
    title: "Snowy Mountains in summer",
    koTitle: "여름 스노위 마운틴",
    jaTitle: "\u590f\u306e\u30b9\u30ce\u30fc\u30a6\u30a3\u30fc\u30fb\u30de\u30a6\u30f3\u30c6\u30f3\u30ba",
    zhTitle: "\u590f\u5b63\u7684\u96ea\u5c71",
    desc: "5+ hours from Sydney — worth the drive for hiking and mountain biking",
    koDesc: "시드니에서 5시간 이상 — 하이킹과 산악자전거를 위해 운전할 가치가 있습니다",
    jaDesc: "\u30b7\u30c9\u30cb\u30fc\u304b\u30895\u6642\u9593\u4ee5\u4e0a \u2014 \u30cf\u30a4\u30ad\u30f3\u30b0\u3068\u30de\u30a6\u30f3\u30c6\u30f3\u30d0\u30a4\u30af\u306e\u305f\u3081\u306b\u904b\u8ee2\u3059\u308b\u4fa1\u5024\u3042\u308a",
    zhDesc: "\u8ddd\u6089\u5c3c5\u5c0f\u65f6\u4ee5\u4e0a\u2014\u2014\u4e3a\u5f92\u6b65\u548c\u5c71\u5730\u9a91\u884c\u800c\u9a71\u8f66\u7edd\u5bf9\u503c\u5f97",
    items: [
      { label: "Mount Kosciuszko Summit Walk",
      jaLabel: "\u30b3\u30b8\u30aa\u30b9\u30b3\u5c71\u9802\u30a6\u30a9\u30fc\u30af",
      zhLabel: "\u79d1\u4fee\u65af\u79d1\u5c71\u767b\u9876\u6b65\u9053",
      koLabel: "Mount Kosciuszko \uc815\uc0c1 \uc0b0\ucc45\ub85c", en: "Australia's highest peak (2,228m). The easiest route is 13km return from Thredbo top station — a metal walkway that's manageable for anyone with reasonable fitness. 4-5 hours. The summit is above the treeline — bring layers even in summer, it can be 10°C cooler than the valley.", ja: "オーストラリア最高峰(2,228m)。最も楽なルートはスレッドボー山頂駅からの13km往復——相応の体力があれば誰にでも歩ける金属製の歩道です。4〜5時間。山頂は森林限界の上——夏でも重ね着を。谷より10°C低いこともあります。", zh: "澳大利亚最高峰(2,228米)。最轻松的路线是从斯雷德博山顶站往返13公里——一条只要体力尚可的人都能应付的金属步道。4〜5小时。山顶位于林线之上——即使夏天也要带保暖衣物，可能比山谷低10°C。", ko: "호주 최고봉(2,228m). 가장 쉬운 코스는 Thredbo 정상역에서 13km 왕복 — 적정 체력이면 누구나 가능한 금속 데크길. 4-5시간. 정상은 수목 한계선 위 — 여름에도 겹쳐 입을 옷 필수, 계곡보다 10°C 낮을 수 있습니다." },
      { label: "Thredbo Mountain Biking",
      jaLabel: "\u30b9\u30ec\u30c3\u30c9\u30dc\u30fc\u306e\u30de\u30a6\u30f3\u30c6\u30f3\u30d0\u30a4\u30af",
      zhLabel: "\u65af\u96f7\u5fb7\u535a\u5c71\u5730\u9a91\u884c",
      koLabel: "Thredbo \uc0b0\uc545\uc790\uc804\uac70", en: "Chairlift-served downhill mountain biking trails — from flowy green runs to black diamond single-track. Bike and armour hire available on-site. The scenic chairlift ride up ($36 AUD) is worth it even if you're not riding — the views over the Snowy River valley are stunning in summer.", ja: "チェアリフトで上るダウンヒル・マウンテンバイクトレイル——流れるようなグリーンコースからブラックダイヤモンドのシングルトラックまで。バイクとプロテクターのレンタルは現地で可能。眺めの良いチェアリフト($36 AUD)はライダーでなくても価値があります——夏のスノーウィー・リバー渓谷の眺めは見事です。", zh: "由缆椅送达的下坡山地车道——从顺畅的绿色道到黑钻级单行道。现场可租借自行车和护具。观景缆椅($36 AUD)即使不骑车也值得一坐——夏季雪河河谷的景色令人惊艳。", ko: "체어리프트로 올라가는 다운힐 마운틴 바이크 트레일 — 초급 플로우부터 블랙 다이아몬드 싱글트랙까지. 현장에서 바이크와 장비 대여 가능. 경치 좋은 체어리프트($36 AUD)는 라이더가 아니어도 가치 있음 — 여름 스노이 리버 계곡 전망이 환상적입니다." },
      { label: "Yarrangobilly Caves & thermal pool",
      jaLabel: "\u30e4\u30e9\u30f3\u30b4\u30d3\u30ea\u30fc\u6d1e\u7a9f\uff06\u5929\u7136\u6e29\u6cc9",
      zhLabel: "\u4e9a\u5170\u6208\u6bd4\u5229\u6d1e\u7a74\u4e0e\u6e29\u6cc9\u6c60",
      koLabel: "Yarrangobilly \ub3d9\uad74 & \uc628\ucc9c", en: "A 30-minute drive from Kiandra — limestone caves (guided tours from $25 AUD) and a natural thermal pool that stays 27°C year-round. The pool is a 30-minute walk downhill from the carpark. Free entry. The cave tours are small groups and fill up on weekends — book ahead on the NSW National Parks website.", ja: "キアンドラから車で30分——石灰岩洞窟($25 AUDからのガイドツアー)と、年間を通して27°Cを保つ天然温泉。温泉は駐車場から下り坂を30分歩きます。入場無料。洞窟ツアーは少人数制で週末はすぐ埋まるため、NSW国立公園のウェブサイトで事前予約を。", zh: "距基安德拉30分钟车程——石灰岩溶洞($25 AUD起的导览团)和全年保持27°C的天然温泉。温泉距停车场有30分钟的下坡步行。免费入场。溶洞团为小团体，周末很快满员——请在NSW国家公园网站提前预订。", ko: "Kiandra에서 차로 30분 — 석회암 동굴($25 AUD부터 가이드 투어)과 연중 27°C를 유지하는 자연 온천. 온천은 주차장에서 내리막 30분 도보. 무료 입장. 동굴 투어는 소규모 그룹이라 주말에 금방 찹니다 — NSW 국립공원 웹사이트에서 사전 예약." },
    ],
  },
  {
    id: "adrenalin",
    iconKey: "Target",
    accent: "sunset",
    title: "Adrenalin \u2014 height, rope and air",
    koTitle: "아드레날린 — 높이, 로프, 하늘",
    jaTitle: "\u30a2\u30c9\u30ec\u30ca\u30ea\u30f3 \u2014 \u9ad8\u3055\u3001\u30ed\u30fc\u30d7\u3001\u7a7a",
    zhTitle: "\u80be\u4e0a\u817a\u7d20\u2014\u2014\u9ad8\u5ea6\u3001\u7ef3\u7d22\u4e0e\u5929\u7a7a",
    desc: "Climbs, jumps and flights you can book this week, with what each one costs",
    koDesc: "이번 주에 예약할 수 있는 등반, 점프, 비행, 그리고 각각의 비용",
    jaDesc: "\u4eca\u9031\u4e88\u7d04\u3067\u304d\u308b\u767b\u6500\u3001\u30b8\u30e3\u30f3\u30d7\u3001\u98db\u884c\u3068\u3001\u305d\u308c\u305e\u308c\u306e\u8cbb\u7528",
    zhDesc: "\u672c\u5468\u5c31\u80fd\u9884\u8ba2\u7684\u6500\u722c\u3001\u8df3\u8dc3\u4e0e\u98de\u884c\uff0c\u4ee5\u53ca\u5404\u81ea\u7684\u4ef7\u683c",
    items: [
      { label: "BridgeClimb", jaLabel: "\u30d6\u30ea\u30c3\u30b8\u30af\u30e9\u30a4\u30e0", zhLabel: "\u5927\u6865\u6500\u722c", koLabel: "\ube0c\ub9ac\uc9c0\ud074\ub77c\uc784", en: "The Harbour Bridge climb runs 3.5 hours including briefing, and costs from $298 AUD \u2014 dawn and night climbs sit at the top of the range. You are clipped on the whole way and the guide talks you up the ladders and catwalks to the summit arch. No loose items, no phones; photos are taken for you. Book several days ahead.", ja: "\u30cf\u30fc\u30d0\u30fc\u30d6\u30ea\u30c3\u30b8\u306e\u767b\u6500\u306f\u30d6\u30ea\u30fc\u30d5\u30a3\u30f3\u30b0\u8fbc\u307f3.5\u6642\u9593\u3001$298 AUD\u304b\u3089 \u2014 \u591c\u660e\u3051\u3068\u591c\u306e\u56de\u306f\u6700\u9ad8\u5024\u3067\u3059\u3002\u5e38\u6642\u30af\u30ea\u30c3\u30d7\u3055\u308c\u3001\u30ac\u30a4\u30c9\u304c\u306f\u3057\u3054\u3068\u30ad\u30e3\u30c3\u30c8\u30a6\u30a9\u30fc\u30af\u3092\u9802\u90e8\u30a2\u30fc\u30c1\u307e\u3067\u5c0e\u304d\u307e\u3059\u3002\u843d\u4e0b\u7269\u3068\u30b9\u30de\u30db\u306f\u4e0d\u53ef\u3001\u5199\u771f\u306f\u64ae\u3063\u3066\u3082\u3089\u3048\u307e\u3059\u3002\u6570\u65e5\u524d\u306b\u4e88\u7d04\u3092\u3002", zh: "\u6d77\u6e2f\u5927\u6865\u6500\u722c\u542b\u8bb2\u89e3\u5171 3.5 \u5c0f\u65f6\uff0c$298 AUD \u8d77\u2014\u2014\u9ece\u660e\u573a\u548c\u591c\u573a\u5728\u4ef7\u683c\u4e0a\u9650\u3002\u5168\u7a0b\u6263\u6302\u5b89\u5168\u7ef3\uff0c\u5411\u5bfc\u5e26\u4f60\u8d70\u68af\u5b50\u548c\u68c0\u4fee\u9053\u5230\u9876\u90e8\u62f1\u67b6\u3002\u4e0d\u80fd\u5e26\u96f6\u6563\u7269\u54c1\u548c\u624b\u673a\uff0c\u4f1a\u6709\u4eba\u66ff\u4f60\u62cd\u7167\u3002\u63d0\u524d\u51e0\u5929\u9884\u8ba2\u3002", ko: "하버 브리지 등반은 브리핑 포함 3.5시간, $298 AUD부터 — 새벽과 야간 클라임이 최고가입니다. 전 구간 클립으로 연결되고 가이드가 사다리와 캣워크를 정상 아치까지 안내합니다. 낙하물과 휴대폰은 안 되고 사진은 대신 찍어 줍니다. 며칠 전에 예약하세요." },
      { label: "Sydney Tower Skywalk", jaLabel: "\u30b7\u30c9\u30cb\u30fc\u30fb\u30bf\u30ef\u30fc\u30fb\u30b9\u30ab\u30a4\u30a6\u30a9\u30fc\u30af", zhLabel: "\u6089\u5c3c\u5854\u7a7a\u4e2d\u6f2b\u6b65", koLabel: "\uc2dc\ub4dc\ub2c8 \ud0c0\uc6cc \uc2a4\uce74\uc774\uc6cc\ud06c", en: "An open-air platform on the tower roof at 268 metres, with harnesses and a glass floor section, reached by an internal stair from the observation deck. Tickets are about $99 AUD, 60\u201390 minutes, and include the deck. Weather can close it \u2014 book a flexible slot and check before travelling.", ja: "\u30bf\u30ef\u30fc\u5c4b\u4e0a268\u30e1\u30fc\u30c8\u30eb\u306e\u958b\u653e\u3055\u308c\u305f\u30c7\u30c3\u30ad\u3067\u3001\u30cf\u30fc\u30cd\u30b9\u3068\u30ac\u30e9\u30b9\u5e8a\u306e\u533a\u9593\u304c\u3042\u308a\u3001\u5c55\u671b\u968e\u304b\u3089\u5185\u90e8\u968e\u6bb5\u3067\u4e0a\u304c\u308a\u307e\u3059\u3002\u30c1\u30b1\u30c3\u30c8\u306f\u7d04$99 AUD\u300160\u301c90\u5206\u3001\u5c55\u671b\u968e\u8fbc\u307f\u3002\u5929\u5019\u3067\u9589\u9396\u304c\u3042\u308b\u305f\u3081\u3001\u5909\u66f4\u53ef\u80fd\u306a\u67a0\u3092\u53d6\u308a\u3001\u51fa\u767a\u524d\u306b\u78ba\u8a8d\u3092\u3002", zh: "\u5854\u9876 268 \u7c73\u5904\u7684\u9732\u5929\u5e73\u53f0\uff0c\u6709\u5b89\u5168\u5e26\u548c\u4e00\u6bb5\u73bb\u7483\u5730\u677f\uff0c\u4ece\u89c2\u666f\u5c42\u7ecf\u5185\u90e8\u697c\u68af\u4e0a\u53bb\u3002\u7968\u4ef7\u7ea6 $99 AUD\uff0c60\u201390 \u5206\u949f\uff0c\u542b\u89c2\u666f\u5c42\u3002\u5929\u6c14\u4e0d\u597d\u4f1a\u5173\u95ed\u2014\u2014\u8ba2\u53ef\u6539\u671f\u7684\u65f6\u6bb5\uff0c\u51fa\u53d1\u524d\u786e\u8ba4\u3002", ko: "타워 옥상 268m의 개방 데크로 하네스와 유리 바닥 구간이 있으며 전망대에서 내부 계단으로 올라갑니다. 티켓은 약 $99 AUD, 60–90분, 전망대 포함. 날씨에 폐쇄될 수 있으니 변경 가능한 시간을 잡고 출발 전 확인하세요." },
      { label: "Canyoning, Blue Mountains", jaLabel: "\u30ad\u30e3\u30cb\u30aa\u30cb\u30f3\u30b0\uff08\u30d6\u30eb\u30fc\u30fb\u30de\u30a6\u30f3\u30c6\u30f3\u30ba\uff09", zhLabel: "\u84dd\u5c71\u6eaa\u8c37\u63a2\u9669", koLabel: "\ube14\ub8e8\ub9c8\uc6b4\ud2f4 \uce90\ub140\ub2dd", en: "Half-day guided canyoning in the Wolgan and Newnes valleys \u2014 wetsuit, harness and helmet provided, abseils into slots, swims through dark water and a lot of scrambling. About $225 AUD, five to six hours door to door, no experience needed but reasonable fitness is. Water is cold even in summer; take wool socks.", ja: "\u30a6\u30a9\u30eb\u30ac\u30f3\u3068\u30cb\u30e5\u30fc\u30f3\u30ba\u306e\u8c37\u3067\u306e\u534a\u65e5\u30ac\u30a4\u30c9\u4ed8\u304d\u30ad\u30e3\u30cb\u30aa\u30cb\u30f3\u30b0 \u2014 \u30a6\u30a7\u30c3\u30c8\u30b9\u30fc\u30c4\u3001\u30cf\u30fc\u30cd\u30b9\u3001\u30d8\u30eb\u30e1\u30c3\u30c8\u8fbc\u307f\u3001\u30b9\u30ed\u30c3\u30c8\u3078\u306e\u61f8\u5782\u4e0b\u964d\u3001\u6697\u3044\u6c34\u306e\u6cf3\u304e\u3001\u591a\u304f\u306e\u5ca9\u767b\u308a\u3002\u7d04$225 AUD\u3001\u5f80\u5fa95\u301c6\u6642\u9593\u3001\u7d4c\u9a13\u4e0d\u8981\u3060\u304c\u76f8\u5fdc\u306e\u4f53\u529b\u306f\u5fc5\u8981\u3002\u590f\u3067\u3082\u6c34\u306f\u51b7\u305f\u3044\u3001\u30a6\u30fc\u30eb\u306e\u9774\u4e0b\u3092\u3002", zh: "\u5728 Wolgan \u548c Newnes \u8c37\u8fdb\u884c\u7684\u534a\u65e5\u6709\u5411\u5bfc\u6eaa\u8c37\u63a2\u9669\u2014\u2014\u63d0\u4f9b\u6e7f\u5f0f\u6f5c\u6c34\u670d\u3001\u5b89\u5168\u5e26\u548c\u5934\u76d4\uff0c\u7ef3\u964d\u8fdb\u5165\u7a84\u7f1d\u3001\u6e38\u8fc7\u9ed1\u6c34\u3001\u5927\u91cf\u6500\u722c\u3002\u7ea6 $225 AUD\uff0c\u6765\u5f80\u4e94\u5230\u516d\u5c0f\u65f6\uff0c\u65e0\u9700\u7ecf\u9a8c\u4f46\u9700\u76f8\u5f53\u4f53\u80fd\u3002\u590f\u5929\u6c34\u4e5f\u5f88\u51b7\uff0c\u5e26\u7f8a\u6bdb\u889c\u3002", ko: "Wolgan과 Newnes 계곡의 반나절 가이드 캐녀닝 — 웻수트, 하네스, 헬멧 제공, 좁은 틈으로 하강, 어두운 물 수영, 많은 스크램블. 약 $225 AUD, 왕복 5–6시간, 경험은 필요 없지만 상당한 체력이 필요합니다. 여름에도 물이 차가우니 울 양말을 신으세요." },
      { label: "Abseiling", jaLabel: "\u61f8\u5782\u4e0b\u964d", zhLabel: "\u7ef3\u964d", koLabel: "\ud558\uac15(\uc560\ube0c\uc138\uc77c)", en: "Learn to back off a 30-metre cliff on a guided half-day at Katoomba or Blackheath, from about $145 AUD with all gear supplied. You start on a 5-metre practice wall and work up. The moment of leaning back over the edge is the whole course; nobody gets pushed. Half day, morning sessions.", ja: "\u30ab\u30c8\u30a5\u30fc\u30f3\u30d0\u304b\u30d6\u30e9\u30c3\u30af\u30d2\u30fc\u30b9\u306e\u534a\u65e5\u30ac\u30a4\u30c9\u306730\u30e1\u30fc\u30c8\u30eb\u306e\u5d16\u304b\u3089\u5f8c\u308d\u5411\u304d\u306b\u964d\u308a\u308b\u6280\u8853\u3092\u5b66\u3073\u307e\u3059\u3002\u7d04$145 AUD\u3067\u88c5\u5099\u8fbc\u307f\u30025\u30e1\u30fc\u30c8\u30eb\u306e\u7df4\u7fd2\u58c1\u304b\u3089\u59cb\u3081\u3066\u6bb5\u968e\u3092\u4e0a\u3052\u307e\u3059\u3002\u7e01\u3067\u5f8c\u308d\u306b\u53cd\u308b\u77ac\u9593\u304c\u30b3\u30fc\u30b9\u306e\u3059\u3079\u3066\u3001\u62bc\u3057\u51fa\u3055\u308c\u308b\u4eba\u306f\u3044\u307e\u305b\u3093\u3002\u534a\u65e5\u3001\u5348\u524d\u306e\u56de\u3002", zh: "\u5728\u5361\u901a\u5df4\u6216\u5e03\u83b1\u514b\u5e0c\u601d\u7684\u534a\u65e5\u8bfe\u7a0b\u91cc\u5b66\u4e60\u4ece 30 \u7c73\u5d16\u58c1\u540e\u4ef0\u4e0b\u964d\uff0c\u7ea6 $145 AUD\uff0c\u88c5\u5907\u5168\u542b\u3002\u5148\u5728 5 \u7c73\u7ec3\u4e60\u5899\u5f00\u59cb\uff0c\u9010\u6b65\u52a0\u9ad8\u3002\u5728\u5d16\u8fb9\u5411\u540e\u4ef0\u7684\u90a3\u4e00\u523b\u5c31\u662f\u6574\u95e8\u8bfe\uff1b\u6ca1\u4eba\u4f1a\u88ab\u63a8\u4e0b\u53bb\u3002\u534a\u65e5\uff0c\u4e0a\u5348\u573a\u3002", ko: "카툼바나 블랙히스의 반나절 가이드에서 30m 절벽에서 뒤로 물러나 내려가는 법을 배웁니다. 약 $145 AUD에 장비 포함. 5m 연습벽에서 시작해 단계적으로 올라갑니다. 절벽에서 뒤로 젖히는 순간이 코스의 전부이며 아무도 밀지 않습니다. 반나절, 오전 세션." },
      { label: "Rock climbing", jaLabel: "\u30ed\u30c3\u30af\u30af\u30e9\u30a4\u30df\u30f3\u30b0", zhLabel: "\u6500\u5ca9", koLabel: "\uc554\ubcbd \ub4f1\ubc18", en: "Guided half-days on Blue Mountains sandstone run about $200 AUD with ropes, harnesses and shoes included; the grade range starts at beginner. If you would rather learn indoors first, city gyms sell day passes for about $25 with hire gear and a belay induction. Climbs are graded and the guides set routes to your level.", ja: "\u30d6\u30eb\u30fc\u30fb\u30de\u30a6\u30f3\u30c6\u30f3\u30ba\u306e\u7802\u5ca9\u3067\u306e\u534a\u65e5\u30ac\u30a4\u30c9\u306f\u30ed\u30fc\u30d7\u3001\u30cf\u30fc\u30cd\u30b9\u3001\u9774\u8fbc\u307f\u3067\u7d04$200 AUD\u3001\u30b0\u30ec\u30fc\u30c9\u306f\u521d\u5fc3\u8005\u304b\u3089\u3002\u307e\u305a\u5c4b\u5185\u3067\u899a\u3048\u308b\u306a\u3089\u5e02\u5185\u306e\u30b8\u30e0\u304c\u30ec\u30f3\u30bf\u30eb\u3068\u30d3\u30ec\u30a4\u8b1b\u7fd2\u8fbc\u307f\u306e1\u65e5\u5238\u7d04$25\u3002\u8ab2\u984c\u306f\u30b0\u30ec\u30fc\u30c9\u5206\u3051\u3055\u308c\u3001\u30ac\u30a4\u30c9\u304c\u30ec\u30d9\u30eb\u306b\u5408\u308f\u305b\u3066\u30eb\u30fc\u30c8\u3092\u8a2d\u5b9a\u3057\u307e\u3059\u3002", zh: "\u84dd\u5c71\u7802\u5ca9\u4e0a\u7684\u534a\u65e5\u6709\u5411\u5bfc\u6500\u5ca9\u7ea6 $200 AUD\uff0c\u542b\u7ef3\u3001\u5b89\u5168\u5e26\u548c\u978b\uff1b\u96be\u5ea6\u4ece\u521d\u5b66\u8005\u8d77\u3002\u60f3\u5148\u5728\u5ba4\u5185\u5b66\uff0c\u5e02\u533a\u6500\u5ca9\u9986\u5356\u7ea6 $25 \u7684\u4e00\u65e5\u7968\uff0c\u542b\u79df\u501f\u88c5\u5907\u548c\u4fdd\u62a4\u5458\u57f9\u8bad\u3002\u8def\u7ebf\u5206\u96be\u5ea6\uff0c\u5411\u5bfc\u4f1a\u6309\u4f60\u7684\u6c34\u5e73\u8bbe\u7ebf\u3002", ko: "블루마운틴 사암의 반나절 가이드는 로프, 하네스, 암벽화 포함 약 $200 AUD이고 난이도는 초보부터입니다. 실내에서 먼저 배우려면 시내 암장이 대여 장비와 빌레이 교육 포함 약 $25 일일권을 팝니다. 루트는 등급이 있고 가이드가 수준에 맞춰 설정합니다." },
      { label: "Tandem skydive, Wollongong", jaLabel: "\u30bf\u30f3\u30c7\u30e0\u30fb\u30b9\u30ab\u30a4\u30c0\u30a4\u30d3\u30f3\u30b0\uff08\u30a6\u30ed\u30f3\u30b4\u30f3\uff09", zhLabel: "\u5367\u9f99\u5c97\u53cc\u4eba\u8df3\u4f1e", koLabel: "\uc6b8\ub7f0\uacf5 \ud0e0\ub364 \uc2a4\uce74\uc774\ub2e4\uc774\ube59", en: "Beach landings at North Wollongong, an hour south by train, jumping from up to 15,000 feet \u2014 about $319 AUD with the video package extra. You get 60 seconds of freefall and roughly five minutes under canopy over the escarpment. Book a morning slot; afternoon wind holds are common. No experience required.", ja: "\u5317\u30a6\u30ed\u30f3\u30b4\u30f3\u306e\u30d3\u30fc\u30c1\u7740\u5730\u3001\u96fb\u8eca\u3067\u5357\u30781\u6642\u9593\u3001\u6700\u592715,000\u30d5\u30a3\u30fc\u30c8\u304b\u3089 \u2014 \u7d04$319 AUD\u3001\u6620\u50cf\u306f\u5225\u6599\u91d1\u300260\u79d2\u306e\u81ea\u7531\u843d\u4e0b\u3068\u3001\u5d16\u306e\u4e0a\u3067\u306e\u7d045\u5206\u306e\u30d1\u30e9\u30b7\u30e5\u30fc\u30c8\u964d\u4e0b\u3002\u5348\u524d\u306e\u67a0\u3092\u4e88\u7d04\u3001\u5348\u5f8c\u306e\u98a8\u306b\u3088\u308b\u5f85\u6a5f\u306f\u3088\u304f\u3042\u308a\u307e\u3059\u3002\u7d4c\u9a13\u4e0d\u8981\u3002", zh: "\u5728\u5317\u5367\u9f99\u5c97\u6d77\u6ee9\u7740\u9646\uff0c\u5750\u706b\u8f66\u5357\u4e0b\u4e00\u5c0f\u65f6\uff0c\u4ece\u6700\u9ad8 15,000 \u82f1\u5c3a\u8df3\u4e0b\u2014\u2014\u7ea6 $319 AUD\uff0c\u89c6\u9891\u5957\u9910\u53e6\u8ba1\u3002\u6709 60 \u79d2\u81ea\u7531\u843d\u4f53\uff0c\u4e4b\u540e\u5728\u5d16\u58c1\u4e0a\u7a7a\u7ea6\u4e94\u5206\u949f\u4f1e\u964d\u3002\u8ba2\u4e0a\u5348\u573a\uff1b\u4e0b\u5348\u5e38\u56e0\u98ce\u53d6\u6d88\u3002\u65e0\u9700\u7ecf\u9a8c\u3002", ko: "북울런공 해변 착지, 기차로 남쪽 1시간, 최대 15,000피트에서 — 약 $319 AUD, 영상 패키지는 별도. 60초 자유낙하와 절벽 위 약 5분의 낙하산 비행. 오전 시간을 예약하세요; 오후 바람 대기는 흔합니다. 경험 불필요." },
      { label: "Tandem paragliding, Stanwell Park", jaLabel: "\u30bf\u30f3\u30c7\u30e0\u30fb\u30d1\u30e9\u30b0\u30e9\u30a4\u30c7\u30a3\u30f3\u30b0\uff08\u30b9\u30bf\u30f3\u30a6\u30a7\u30eb\u30fb\u30d1\u30fc\u30af\uff09", zhLabel: "Stanwell Park \u53cc\u4eba\u6ed1\u7fd4\u4f1e", koLabel: "\uc2a4\ud0e0\uc6f0 \ud30c\ud06c \ud0e0\ub364 \ud328\ub7ec\uae00\ub77c\uc774\ub529", en: "The Bald Hill launch above Stanwell Park is one of the country's oldest flying sites, and tandem flights run from about $275 AUD for 20\u201330 minutes over the escarpment and the beach. Pilots fly on wind direction; you may wait an hour or be called off. Cliff launch means a few running steps and then nothing under your feet.", ja: "\u30b9\u30bf\u30f3\u30a6\u30a7\u30eb\u30fb\u30d1\u30fc\u30af\u4e0a\u306e\u30dc\u30fc\u30eb\u30c9\u30fb\u30d2\u30eb\u767a\u9032\u5834\u306f\u56fd\u5185\u6700\u53e4\u306e\u30d5\u30e9\u30a4\u30c8\u30b5\u30a4\u30c8\u306e\u3072\u3068\u3064\u3067\u3001\u5d16\u3068\u30d3\u30fc\u30c1\u306e\u4e0a20\u301c30\u5206\u306e\u30bf\u30f3\u30c7\u30e0\u304c\u7d04$275 AUD\u304b\u3089\u3002\u98a8\u5411\u304d\u6b21\u7b2c\u30671\u6642\u9593\u5f85\u3064\u304b\u4e2d\u6b62\u306b\u306a\u308b\u3053\u3068\u3082\u3002\u5d16\u767a\u9032\u306f\u6570\u6b69\u8d70\u3063\u3066\u8db3\u5143\u304c\u306a\u304f\u306a\u308b\u611f\u899a\u3067\u3059\u3002", zh: "Stanwell Park \u4e0a\u65b9\u7684 Bald Hill \u8d77\u98de\u573a\u662f\u5168\u56fd\u6700\u65e9\u7684\u98de\u884c\u573a\u5730\u4e4b\u4e00\uff0c\u5d16\u58c1\u4e0e\u6d77\u6ee9\u4e0a\u7a7a 20\u201330 \u5206\u949f\u7684\u53cc\u4eba\u98de\u884c\u7ea6 $275 AUD \u8d77\u3002\u98de\u884c\u5458\u770b\u98ce\u5411\uff0c\u53ef\u80fd\u8981\u7b49\u4e00\u5c0f\u65f6\u6216\u88ab\u53d6\u6d88\u3002\u5d16\u8fb9\u8d77\u98de\u610f\u5473\u7740\u8dd1\u51e0\u6b65\u4e4b\u540e\u811a\u4e0b\u5c31\u4ec0\u4e48\u90fd\u6ca1\u6709\u4e86\u3002", ko: "Stanwell Park 위 Bald Hill 이륙장은 국내에서 가장 오래된 비행장 중 하나이며 절벽과 해변 위 20–30분 탠덤 비행이 약 $275 AUD부터입니다. 조종사는 풍향에 따라 날며 한 시간을 기다리거나 취소될 수 있습니다. 절벽 이륙은 몇 걸음 달리면 발밑이 사라지는 느낌입니다." },
      { label: "Hot-air ballooning, Camden", jaLabel: "\u71b1\u6c17\u7403\uff08\u30ab\u30e0\u30c7\u30f3\uff09", zhLabel: "\u5361\u59c6\u767b\u70ed\u6c14\u7403", koLabel: "\ucea0\ub4e0 \uc5f4\uae30\uad6c", en: "Sunrise flights over the Camden countryside, south-west of the city, about an hour's drive \u2014 from $349 AUD including the inflation, an hour aloft and the drive back to the launch site. You are in a basket with a pilot and a handful of others, drifting at treetop height. Flights are weather-dependent and cancelled for wind or cloud.", ja: "\u5e02\u306e\u5357\u897f\u30ab\u30e0\u30c7\u30f3\u306e\u7530\u5712\u4e0a\u7a7a\u306e\u65e5\u306e\u51fa\u30d5\u30e9\u30a4\u30c8\u3001\u8eca\u3067\u7d041\u6642\u9593 \u2014 \u81a8\u5f35\u4f5c\u696d\u3001\u7a7a\u4e2d1\u6642\u9593\u3001\u767a\u9032\u5730\u3078\u306e\u9001\u8fce\u8fbc\u307f\u3067$349 AUD\u304b\u3089\u3002\u30d1\u30a4\u30ed\u30c3\u30c8\u3068\u6570\u4eba\u3068\u540c\u3058\u304b\u3054\u3067\u3001\u6728\u306e\u9ad8\u3055\u3092\u6f02\u3044\u307e\u3059\u3002\u5929\u5019\u6b21\u7b2c\u3067\u3001\u98a8\u3084\u96f2\u3067\u4e2d\u6b62\u306b\u306a\u308a\u307e\u3059\u3002", zh: "\u5728\u57ce\u5e02\u897f\u5357\u5361\u59c6\u767b\u4e61\u95f4\u4e0a\u7a7a\u770b\u65e5\u51fa\u98de\u884c\uff0c\u8f66\u7a0b\u7ea6\u4e00\u5c0f\u65f6\u2014\u2014$349 AUD \u8d77\uff0c\u542b\u5145\u6c14\u3001\u7a7a\u4e2d\u4e00\u5c0f\u65f6\u548c\u9001\u56de\u8d77\u98de\u70b9\u3002\u4f60\u548c\u98de\u884c\u5458\u53ca\u5c11\u6570\u51e0\u4eba\u540c\u5728\u4e00\u4e2a\u540a\u7bee\u91cc\uff0c\u5728\u6811\u68a2\u9ad8\u5ea6\u6f02\u6d6e\u3002\u53d7\u5929\u6c14\u5f71\u54cd\uff0c\u9047\u98ce\u6216\u4e91\u4f1a\u53d6\u6d88\u3002", ko: "도시 남서쪽 캠든 시골 상공의 일출 비행, 차로 약 1시간 — 부풀리기, 공중 1시간, 이륙지 복귀 포함 $349 AUD부터. 조종사와 몇 명이 같은 바구니에 타고 나무 높이에서 떠다닙니다. 날씨에 좌우되며 바람이나 구름에 취소됩니다." },
      { label: "Mountain biking", jaLabel: "\u30de\u30a6\u30f3\u30c6\u30f3\u30d0\u30a4\u30af", zhLabel: "\u5c71\u5730\u81ea\u884c\u8f66", koLabel: "\uc0b0\uc545\uc790\uc804\uac70", en: "GreenValleys at Freemans Reach runs built trails from green to double-black on a day pass of about $45, with shuttles and hire on site. Ourimbah State Forest on the Central Coast is free, signposted and steep in the black sections. Both need a helmet, a working rear brake and more water than you think.", ja: "\u30d5\u30ea\u30fc\u30de\u30f3\u30ba\u30fb\u30ea\u30fc\u30c1\u306e GreenValleys \u306f\u7dd1\u304b\u3089\u30c0\u30d6\u30eb\u30d6\u30e9\u30c3\u30af\u307e\u3067\u306e\u9020\u6210\u30b3\u30fc\u30b9\u30921\u65e5\u5238\u7d04$45\u3067\u958b\u653e\u3057\u3001\u9001\u8fce\u3068\u30ec\u30f3\u30bf\u30eb\u3082\u3042\u308a\u307e\u3059\u3002\u30bb\u30f3\u30c8\u30e9\u30eb\u30fb\u30b3\u30fc\u30b9\u30c8\u306e Ourimbah \u5dde\u6709\u6797\u306f\u7121\u6599\u3001\u6a19\u8b58\u3042\u308a\u3001\u9ed2\u3044\u533a\u9593\u306f\u6025\u3067\u3059\u3002\u3069\u3061\u3089\u3082\u30d8\u30eb\u30e1\u30c3\u30c8\u3001\u52b9\u304f\u30ea\u30a2\u30d6\u30ec\u30fc\u30ad\u3001\u601d\u3046\u4ee5\u4e0a\u306e\u6c34\u304c\u5fc5\u8981\u3067\u3059\u3002", zh: "Freemans Reach \u7684 GreenValleys \u6709\u4ece\u7eff\u9053\u5230\u53cc\u9ed1\u9053\u7684\u4fee\u5efa\u8d5b\u9053\uff0c\u65e5\u7968\u7ea6 $45\uff0c\u73b0\u573a\u6709\u63a5\u9a73\u548c\u79df\u8f66\u3002\u4e2d\u592e\u6d77\u5cb8\u7684 Ourimbah \u5dde\u6709\u6797\u514d\u8d39\u3001\u6709\u6807\u8bc6\uff0c\u9ed1\u8272\u8def\u6bb5\u5f88\u9661\u3002\u4e24\u5904\u90fd\u9700\u8981\u5934\u76d4\u3001\u597d\u7528\u7684\u540e\u5239\uff0c\u4ee5\u53ca\u6bd4\u4f60\u60f3\u7684\u66f4\u591a\u7684\u6c34\u3002", ko: "Freemans Reach의 GreenValleys는 그린부터 더블 블랙까지 조성된 트레일을 일일권 약 $45에 운영하고 셔틀과 대여도 있습니다. 센트럴 코스트의 Ourimbah 주유림은 무료이고 표지가 있으며 블랙 구간은 급합니다. 둘 다 헬멧, 잘 듣는 뒷브레이크, 생각보다 많은 물이 필요합니다." },
    ],
  },
  {
    id: "adrenalin-water",
    iconKey: "SurfBoard",
    accent: "coast",
    title: "Adrenalin \u2014 on the water",
    koTitle: "아드레날린 — 물 위에서",
    jaTitle: "\u30a2\u30c9\u30ec\u30ca\u30ea\u30f3 \u2014 \u6c34\u306e\u4e0a\u3067",
    zhTitle: "\u80be\u4e0a\u817a\u7d20\u2014\u2014\u6c34\u4e0a",
    desc: "Surf, paddle, kayak and dive lessons, and one very fast boat",
    koDesc: "서핑, 패들, 카약, 다이빙 강습, 그리고 아주 빠른 배 한 척",
    jaDesc: "\u30b5\u30fc\u30d5\u3001\u30d1\u30c9\u30eb\u3001\u30ab\u30e4\u30c3\u30af\u3001\u30c0\u30a4\u30d3\u30f3\u30b0\u306e\u30ec\u30c3\u30b9\u30f3\u3068\u3001\u3068\u3066\u3082\u901f\u3044\u8239",
    zhDesc: "\u51b2\u6d6a\u3001\u5212\u6868\u3001\u76ae\u5212\u8247\u4e0e\u6f5c\u6c34\u8bfe\u7a0b\uff0c\u8fd8\u6709\u4e00\u8258\u975e\u5e38\u5feb\u7684\u8239",
    items: [
      { label: "Surf lessons", jaLabel: "\u30b5\u30fc\u30d5\u30ec\u30c3\u30b9\u30f3", zhLabel: "\u51b2\u6d6a\u8bfe", koLabel: "\uc11c\ud551 \ub808\uc2a8", en: "Two-hour beginner group lessons at Bondi and Manly cost $100\u2013$120 AUD with board and wetsuit included; three-lesson packages bring it nearer $250. Schools run in the flagged area with a 1:8 instructor ratio and most guarantee you stand up in the first session. Early morning is calmer and less crowded.", ja: "\u30dc\u30f3\u30c0\u30a4\u3068\u30de\u30f3\u30ea\u30fc\u306e2\u6642\u9593\u30d3\u30ae\u30ca\u30fc\u30fb\u30b0\u30eb\u30fc\u30d7\u30ec\u30c3\u30b9\u30f3\u306f\u30dc\u30fc\u30c9\u3068\u30a6\u30a7\u30c3\u30c8\u30b9\u30fc\u30c4\u8fbc\u307f\u3067$100\u301c$120 AUD\u30013\u56de\u30d1\u30c3\u30af\u306f$250\u524d\u5f8c\u3002\u65d7\u306e\u533a\u57df\u3067\u30a4\u30f3\u30b9\u30c8\u30e9\u30af\u30bf\u30fc1\u5bfe8\u3067\u884c\u3044\u3001\u591a\u304f\u306f\u521d\u56de\u3067\u7acb\u3066\u308b\u3068\u4fdd\u8a3c\u3057\u307e\u3059\u3002\u65e9\u671d\u306f\u7a4f\u3084\u304b\u3067\u7a7a\u3044\u3066\u3044\u307e\u3059\u3002", zh: "\u90a6\u8fea\u548c Manly \u7684\u4e24\u5c0f\u65f6\u521d\u5b66\u8005\u56e2\u4f53\u8bfe\u542b\u677f\u548c\u6e7f\u5f0f\u6f5c\u6c34\u670d $100\u2013$120 AUD\uff1b\u4e09\u8282\u8bfe\u5957\u9910\u7ea6 $250\u3002\u5b66\u6821\u5728\u65d7\u5e1c\u533a\u8fdb\u884c\uff0c\u6559\u7ec3\u6bd4\u4f8b 1:8\uff0c\u591a\u6570\u4fdd\u8bc1\u7b2c\u4e00\u8282\u8bfe\u5c31\u80fd\u7ad9\u8d77\u6765\u3002\u6e05\u6668\u66f4\u5e73\u9759\u4e5f\u66f4\u7a7a\u3002", ko: "본다이와 맨리의 2시간 초보 그룹 레슨은 보드와 웻수트 포함 $100–$120 AUD, 3회 패키지는 $250 안팎. 학교는 깃발 구역에서 강사 1:8로 진행하고 대부분 첫 세션에 일어서기를 보장합니다. 이른 아침이 더 잔잔하고 한적합니다." },
      { label: "Stand-up paddleboarding", jaLabel: "\u30b5\u30c3\u30d7", zhLabel: "\u7acb\u5f0f\u6868\u677f", koLabel: "SUP(\uc2a4\ud0e0\ub4dc\uc5c5 \ud328\ub4e4\ubcf4\ub4dc)", en: "Flat water at Balmoral, Rose Bay and Narrabeen Lake is where SUP is taught, with one-hour lessons around $60 including board and leash, and hourly hire from $40. Morning is glassy and the wind picks up after 11am. Stay inside the netted areas at Balmoral while you are learning.", ja: "SUP \u306f\u30d0\u30eb\u30e2\u30e9\u30eb\u3001\u30ed\u30fc\u30ba\u30fb\u30d9\u30a4\u3001\u30ca\u30e9\u30d3\u30fc\u30f3\u6e56\u306e\u30d5\u30e9\u30c3\u30c8\u306a\u6c34\u9762\u3067\u6559\u308f\u308a\u3001\u30dc\u30fc\u30c9\u3068\u30ea\u30fc\u30b7\u30e5\u8fbc\u307f\u306e1\u6642\u9593\u30ec\u30c3\u30b9\u30f3\u7d04$60\u3001\u6642\u9593\u8cb8\u3057$40\u304b\u3089\u3002\u671d\u306f\u93e1\u306e\u3088\u3046\u3067\u300111\u6642\u4ee5\u964d\u306b\u98a8\u304c\u4e0a\u304c\u308a\u307e\u3059\u3002\u7fd2\u3063\u3066\u3044\u308b\u9593\u306f\u30d0\u30eb\u30e2\u30e9\u30eb\u306e\u30cd\u30c3\u30c8\u5185\u306b\u3002", zh: "\u5728 Balmoral\u3001Rose Bay \u548c Narrabeen \u6e56\u7684\u5e73\u9759\u6c34\u9762\u6559\u6868\u677f\uff0c\u542b\u677f\u4e0e\u811a\u7ef3\u7684\u4e00\u5c0f\u65f6\u8bfe\u7ea6 $60\uff0c\u6309\u5c0f\u65f6\u79df $40 \u8d77\u3002\u65e9\u6668\u6c34\u9762\u5982\u955c\uff0c11 \u70b9\u540e\u8d77\u98ce\u3002\u5b66\u4e60\u65f6\u5f85\u5728 Balmoral \u7684\u9632\u9ca8\u7f51\u5185\u3002", ko: "SUP는 Balmoral, Rose Bay, Narrabeen 호수의 평평한 물에서 배우며 보드와 리시 포함 1시간 레슨 약 $60, 시간 대여 $40부터. 아침은 거울 같고 오전 11시 이후 바람이 붑니다. 배우는 동안 Balmoral 그물 안에 있으세요." },
      { label: "Sea kayaking, Middle Harbour", jaLabel: "\u30b7\u30fc\u30ab\u30e4\u30c3\u30af\uff08\u30df\u30c9\u30eb\u30fb\u30cf\u30fc\u30d0\u30fc\uff09", zhLabel: "Middle Harbour \u6d77\u4e0a\u76ae\u5212\u8247", koLabel: "\ubbf8\ub4e4 \ud558\ubc84 \uc528\uce74\uc57d", en: "Three-hour guided paddles out of the Spit and Roseville Bridge into Middle Harbour's bush-lined bays, about $110 AUD with a double kayak and all gear. Sheltered water, no surf, and a guide who knows the moorings. Reasonable fitness needed for the return leg against the tide.", ja: "\u30b9\u30d4\u30c3\u30c8\u3068\u30ed\u30fc\u30ba\u30d3\u30eb\u6a4b\u304b\u3089\u30df\u30c9\u30eb\u30fb\u30cf\u30fc\u30d0\u30fc\u306e\u68ee\u306b\u7e01\u53d6\u3089\u308c\u305f\u5165\u308a\u6c5f\u3078\u306e3\u6642\u9593\u30ac\u30a4\u30c9\u4ed8\u304d\u30d1\u30c9\u30eb\u3001\u30c0\u30d6\u30eb\u30ab\u30e4\u30c3\u30af\u3068\u88c5\u5099\u8fbc\u307f\u3067\u7d04$110 AUD\u3002\u5b88\u3089\u308c\u305f\u6c34\u9762\u3001\u6ce2\u306a\u3057\u3001\u4fc2\u7559\u3092\u77e5\u308b\u30ac\u30a4\u30c9\u4ed8\u304d\u3002\u5e30\u308a\u306e\u6f6e\u306b\u9006\u3089\u3046\u533a\u9593\u306b\u306f\u76f8\u5fdc\u306e\u4f53\u529b\u304c\u5fc5\u8981\u3067\u3059\u3002", zh: "\u4ece Spit \u548c Roseville \u6865\u5212\u8fdb Middle Harbour \u6797\u95f4\u6d77\u6e7e\u7684\u4e09\u5c0f\u65f6\u6709\u5411\u5bfc\u5212\u884c\uff0c\u542b\u53cc\u4eba\u76ae\u8247\u548c\u5168\u90e8\u88c5\u5907\u7ea6 $110 AUD\u3002\u6c34\u9762\u6709\u906e\u853d\u3001\u65e0\u6d6a\uff0c\u5411\u5bfc\u719f\u6089\u7cfb\u6cca\u60c5\u51b5\u3002\u8fd4\u7a0b\u9006\u6f6e\u9700\u8981\u76f8\u5f53\u4f53\u80fd\u3002", ko: "Spit과 Roseville 다리에서 미들 하버의 숲이 늘어선 만으로 나가는 3시간 가이드 패들, 2인 카약과 모든 장비 포함 약 $110 AUD. 가려진 물, 파도 없음, 계류를 아는 가이드. 돌아오는 조수 구간에 상당한 체력이 필요합니다." },
      { label: "Scuba, Bare Island", jaLabel: "\u30b9\u30ad\u30e5\u30fc\u30d0\uff08\u30d9\u30a2\u5cf6\uff09", zhLabel: "Bare Island \u6c34\u80ba\u6f5c\u6c34", koLabel: "\ubca0\uc5b4 \uc544\uc77c\ub79c\ub4dc \uc2a4\ucfe0\ubc84", en: "The reef off Bare Island at La Perouse is Sydney's most popular shore dive \u2014 weedy seadragons, port jackson sharks, cuttlefish and a cave swim-through in eight metres. Guided double dives with tanks and weights are about $150 AUD; you need Open Water certification. Enter on the northern side and watch the surge.", ja: "\u30e9\u30fb\u30da\u30eb\u30fc\u30ba\u306e\u30d9\u30a2\u5cf6\u6c96\u306e\u30ea\u30fc\u30d5\u306f\u30b7\u30c9\u30cb\u30fc\u3067\u6700\u3082\u4eba\u6c17\u306e\u30d3\u30fc\u30c1\u30c0\u30a4\u30d6 \u2014 \u30a6\u30a3\u30fc\u30c7\u30a3\u30fc\u30b7\u30fc\u30c9\u30e9\u30b4\u30f3\u3001\u30dd\u30fc\u30c8\u30b8\u30e3\u30af\u30bd\u30f3\u30b7\u30e3\u30fc\u30af\u3001\u30b3\u30a6\u30a4\u30ab\u30018\u30e1\u30fc\u30c8\u30eb\u306e\u6d1e\u7a9f\u3002\u30bf\u30f3\u30af\u3068\u30a6\u30a7\u30a4\u30c8\u8fbc\u307f\u306e\u30ac\u30a4\u30c9\u4ed8\u304d2\u672c\u3067\u7d04$150 AUD\u3001OW\u8a8d\u5b9a\u304c\u5fc5\u8981\u3002\u5317\u5074\u304b\u3089\u5165\u308a\u3001\u3046\u306d\u308a\u306b\u6ce8\u610f\u3092\u3002", zh: "\u62c9\u5f7c\u9c81\u5179 Bare Island \u5916\u7684\u7901\u77f3\u662f\u6089\u5c3c\u6700\u53d7\u6b22\u8fce\u7684\u5cb8\u6f5c\u70b9\u2014\u2014\u8349\u6d77\u9f99\u3001\u6770\u514b\u900a\u6e2f\u9ca8\u3001\u4e4c\u8d3c\uff0c\u8fd8\u6709 8 \u7c73\u6df1\u7684\u6d1e\u7a74\u7a7f\u884c\u3002\u542b\u6c14\u74f6\u548c\u914d\u91cd\u7684\u6709\u5411\u5bfc\u53cc\u6f5c\u7ea6 $150 AUD\uff1b\u9700\u5f00\u653e\u6c34\u57df\u8bc1\u4e66\u3002\u4ece\u5317\u4fa7\u5165\u6c34\uff0c\u6ce8\u610f\u6d8c\u6d6a\u3002", ko: "라페루즈 베어 아일랜드 앞 reef는 시드니에서 가장 인기 있는 해안 다이빙 — 위디 시드래곤, 포트잭슨 상어, 갑오징어, 8m 동굴 통과. 탱크와 웨이트 포함 가이드 2회 다이빙 약 $150 AUD, 오픈워터 자격 필요. 북쪽에서 입수하고 너울을 조심하세요." },
      { label: "Scuba, Shelly Beach", jaLabel: "\u30b9\u30ad\u30e5\u30fc\u30d0\uff08\u30b7\u30a7\u30ea\u30fc\u30fb\u30d3\u30fc\u30c1\uff09", zhLabel: "Shelly Beach \u6c34\u80ba\u6f5c\u6c34", koLabel: "\uc178\ub9ac \ube44\uce58 \uc2a4\ucfe0\ubc84", en: "The Cabbage Tree Bay aquatic reserve at Manly is a shore dive with a sandy entry, seagrass and a lot of fish habituated to divers \u2014 about $120 AUD for a guided dive with gear. It is also the best place in the city for a first ocean dive. No collecting, and stay off the bottom.", ja: "\u30de\u30f3\u30ea\u30fc\u306e\u30ad\u30e3\u30d9\u30c3\u30b8\u30fb\u30c4\u30ea\u30fc\u30fb\u30d9\u30a4\u6c34\u751f\u4fdd\u8b77\u533a\u306f\u7802\u306e\u30a8\u30f3\u30c8\u30ea\u30fc\u304c\u3042\u308b\u30d3\u30fc\u30c1\u30c0\u30a4\u30d6\u3067\u3001\u6d77\u8349\u3068\u30c0\u30a4\u30d0\u30fc\u306b\u6163\u308c\u305f\u591a\u304f\u306e\u9b5a\u304c\u3044\u307e\u3059 \u2014 \u88c5\u5099\u8fbc\u307f\u30ac\u30a4\u30c9\u30c0\u30a4\u30d6\u7d04$120 AUD\u3002\u5e02\u5185\u3067\u6700\u521d\u306e\u6d77\u30c0\u30a4\u30d6\u306b\u6700\u826f\u306e\u5834\u6240\u3067\u3082\u3042\u308a\u307e\u3059\u3002\u63a1\u53d6\u7981\u6b62\u3001\u5e95\u304b\u3089\u96e2\u308c\u3066\u3002", zh: "Manly \u7684 Cabbage Tree Bay \u6c34\u751f\u4fdd\u62a4\u533a\u662f\u6c99\u5e95\u5165\u6c34\u7684\u5cb8\u6f5c\u70b9\uff0c\u6709\u6d77\u8349\u548c\u8bb8\u591a\u4e60\u60ef\u6f5c\u6c34\u5458\u7684\u9c7c\u2014\u2014\u542b\u88c5\u5907\u7684\u6709\u5411\u5bfc\u6f5c\u6c34\u7ea6 $120 AUD\u3002\u8fd9\u91cc\u4e5f\u662f\u5168\u5e02\u7b2c\u4e00\u6b21\u6d77\u6f5c\u7684\u6700\u4f73\u5730\u70b9\u3002\u4e0d\u8bb8\u91c7\u96c6\uff0c\u522b\u8d34\u5e95\u3002", ko: "맨리 캐비지 트리 베이 수생보호구역은 모래 입수의 해안 다이빙으로 해초와 다이버에 익숙한 많은 물고기가 있습니다 — 장비 포함 가이드 다이빙 약 $120 AUD. 도시에서 첫 바다 다이빙에 가장 좋은 곳이기도 합니다. 채집 금지, 바닥에서 떨어지세요." },
      { label: "Jet boat", jaLabel: "\u30b8\u30a7\u30c3\u30c8\u30dc\u30fc\u30c8", zhLabel: "\u55b7\u5c04\u5feb\u8247", koLabel: "\uc81c\ud2b8\ubcf4\ud2b8", en: "Thirty minutes from Circular Quay at up to 75 km/h, with spins, fishtails and a soak \u2014 about $79 AUD adult, $59 child. It is the cheapest adrenalin in the city and needs no fitness at all. Ponchos are issued and are not a guarantee. Book online for a discount and take the last run of the day for the light.", ja: "\u30b5\u30fc\u30ad\u30e5\u30e9\u30fc\u30fb\u30ad\u30fc\u304b\u308930\u5206\u3001\u6700\u9ad875km/h\u3067\u30b9\u30d4\u30f3\u3001\u30c6\u30fc\u30eb\u30b9\u30e9\u30a4\u30c9\u3001\u6c34\u3057\u3076\u304d \u2014 \u5927\u4eba\u7d04$79 AUD\u3001\u5b50\u3069\u3082$59\u3002\u5e02\u5185\u3067\u6700\u3082\u5b89\u3044\u30a2\u30c9\u30ec\u30ca\u30ea\u30f3\u3067\u4f53\u529b\u4e0d\u8981\u3002\u30dd\u30f3\u30c1\u30e7\u306f\u914d\u3089\u308c\u307e\u3059\u304c\u4fdd\u8a3c\u306b\u306f\u306a\u308a\u307e\u305b\u3093\u3002\u30aa\u30f3\u30e9\u30a4\u30f3\u4e88\u7d04\u3067\u5272\u5f15\u3001\u5149\u306e\u305f\u3081\u306b\u6700\u7d42\u4fbf\u3092\u3002", zh: "\u4ece\u73af\u5f62\u7801\u5934\u51fa\u53d1\u4e09\u5341\u5206\u949f\uff0c\u65f6\u901f\u6700\u9ad8 75 \u516c\u91cc\uff0c\u6709\u7529\u5c3e\u3001\u65cb\u8f6c\u548c\u4e00\u8eab\u6c34\u2014\u2014\u6210\u4eba\u7ea6 $79 AUD\uff0c\u513f\u7ae5 $59\u3002\u8fd9\u662f\u5168\u57ce\u6700\u4fbf\u5b9c\u7684\u80be\u4e0a\u817a\u7d20\uff0c\u5b8c\u5168\u4e0d\u9700\u8981\u4f53\u80fd\u3002\u4f1a\u53d1\u96e8\u62ab\uff0c\u4f46\u4e0d\u4fdd\u8bc1\u4e0d\u6e7f\u3002\u7f51\u4e0a\u8ba2\u6709\u6298\u6263\uff0c\u9009\u5f53\u5929\u6700\u540e\u4e00\u73ed\u5149\u7ebf\u6700\u597d\u3002", ko: "서큘러 키에서 30분, 최고 시속 75km로 스핀과 꼬리 흔들기, 물세례 — 성인 약 $79 AUD, 어린이 $59. 도시에서 가장 싼 아드레날린이고 체력이 전혀 필요 없습니다. 판초를 주지만 보장은 아닙니다. 온라인 예약 할인을 받고 빛을 위해 마지막 운항을 타세요." },
    ],
  },
];

const safetyTips = [
  {
    icon: "Sun",
    title: "Australian sun is no joke",
    koTitle: "호주 햇볕은 만만치 않습니다",
    jaTitle: "\u30aa\u30fc\u30b9\u30c8\u30e9\u30ea\u30a2\u306e\u65e5\u5dee\u3057\u306f\u4fae\u308c\u307e\u305b\u3093",
    zhTitle: "\u6fb3\u5927\u5229\u4e9a\u7684\u592a\u9633\u53ef\u4e0d\u662f\u95f9\u7740\u73a9\u7684",
    en: "UV index regularly hits 11+ (Extreme) in summer. Apply SPF 50+ 20 minutes before going out and reapply every 2 hours. Bring 1L of water per person, per hour of activity. Wear a wide-brim hat and polarised sunglasses.", ja: "夏はUV指数が日常的に11+(極端)に達します。外出20分前にSPF 50+を塗り、2時間ごとに塗り直してください。活動1時間につき1人1Lの水を持参。つばの広い帽子と偏光サングラスを着用してください。", zh: "夏季紫外线指数常达11+(极高)。出门前20分钟涂抹SPF 50+防晒霜，并每2小时补涂。每人每小时活动请携带1升水。佩戴宽檐帽和偏光太阳镜。",
    ko: "여름에 자외선 지수가 정기적으로 11+(극도)까지 올라갑니다. 외출 20분 전에 SPF 50+을 바르고 2시간마다 다시 바르세요. 활동 1시간당 인당 1L의 물을 가져오세요. 챙 넓은 모자와 편광 선글라스를 착용하세요.",
  },
  {
    icon: "MapPin",
    title: "Tell someone where you're going",
    koTitle: "어디 가는지 꼭 알려두세요",
    jaTitle: "\u884c\u304d\u5148\u3092\u8ab0\u304b\u306b\u4f1d\u3048\u308b",
    zhTitle: "\u544a\u8bc9\u522b\u4eba\u4f60\u8981\u53bb\u54ea\u91cc",
    en: "Always tell a friend or leave a note with your planned route and return time. Most rescues in NSW national parks start because no one knew the walker was overdue. Carry a charged phone and a personal locator beacon for remote areas.", ja: "必ず友人に伝えるか、予定ルートと戻る時刻を書いたメモを残してください。NSW国立公園での遭難救助の多くは、歩行者が予定を過ぎていることに誰も気づかなかったことから始まります。充電済みの携帯電話と、遠隔地用のパーソナル・ロケーター・ビーコンを持参してください。", zh: "务必告知朋友，或留下写有预定路线和返回时间的便条。新南威尔士州国家公园的大多数救援，都起因于无人知晓徒步者已逾时未归。请携带电量充足的手机，前往偏远地区时带上个人定位信标。",
    ko: "항상 친구에게 알리거나 계획된 경로와 복귀 시간을 메모로 남겨두세요. NSW 국립공원의 대부분 구조 활동은 아무도 산책자가 시간 초과된 줄 몰랐기 때문에 시작됩니다. 충전된 휴대전화와 원격 지역용 개인 위치 표시기를 휴대하세요.",
  },
  {
    icon: "AlertTriangle",
    title: "Check conditions before you go",
    koTitle: "출발 전 날씨와 상황 확인",
    jaTitle: "\u51fa\u304b\u3051\u308b\u524d\u306b\u72b6\u6cc1\u3092\u78ba\u8a8d\u3059\u308b",
    zhTitle: "\u51fa\u53d1\u524d\u5148\u67e5\u770b\u60c5\u51b5",
    en: "NSW National Parks publishes track alerts (closures, hazards, weather). Bushwalkers should always check the alerts page for their chosen park the morning of. Bushfire risk in summer can close entire parks without notice.", ja: "NSW国立公園はトラックの情報(閉鎖、危険、天候)を公開しています。ブッシュウォーカーは当日の朝、選んだ公園の情報ページを必ず確認してください。夏の山火事リスクにより、予告なく公園全体が閉鎖されることがあります。", zh: "新南威尔士州国家公园会发布步道通告(封闭、危险、天气)。丛林徒步者应在当天早晨务必查看所选公园的通告页面。夏季的丛林火灾风险可能毫无预警地关闭整个公园。",
    ko: "NSW 국립공원은 트랙 알림(폐쇄, 위험, 날씨)을 게시합니다. Bushwalker는 당일 아침에 선택한 공원의 알림 페이지를 항상 확인해야 합니다. 여름철 산불 위험은 예고 없이 전체 공원을 폐쇄할 수 있습니다.",
  },
  {
    icon: "Shield",
    title: "Stick to marked trails",
    koTitle: "표시된 등산로만 이용하세요",
    jaTitle: "\u6a19\u8b58\u306e\u3042\u308b\u30c8\u30ec\u30a4\u30eb\u3092\u6b69\u304f",
    zhTitle: "\u8d70\u6807\u8bb0\u597d\u7684\u6b65\u9053",
    en: "Especially on coastal walks, the edge can be unstable. Stay on the path, watch children and dogs, and don't go past barriers. If the track is closed, the reason is usually 'someone died here recently'.", ja: "特に海岸ウォークでは、縁が不安定なことがあります。道を外れず、子供と犬に注意し、柵を越えないでください。トラックが閉鎖されているなら、その理由はたいてい「最近ここで人が亡くなった」ことです。", zh: "尤其在海岸步道上，崖边可能不稳定。请留在步道上，看管好孩童和狗，不要越过护栏。如果步道被关闭，原因通常是“最近有人在这里丧生”。",
    ko: "특히 해안 산책에서 가장자리가 불안정할 수 있습니다. 경로를 따라가고, 아이들과 개를 주의하며, 울타리 너머로 가지 마세요. 트랙이 폐쇄되었다면 이유는 보통 '누군가가 최근 여기서 죽었다'입니다.",
  },
];

const packingList = [
  { en: "1L+ water per person", ja: "1人あたり1L以上の水", zh: "每人1升以上的水", ko: "1인당 1L 이상의 물" },
  { en: "SPF 50+ sunscreen + reapply", ja: "SPF 50+ 日焼け止め+塗り直し", zh: "SPF 50+ 防晒霜+及时补涂", ko: "SPF 50+ 자외선 차단제 + 재도포" },
  { en: "Wide-brim hat", ja: "つばの広い帽子", zh: "宽檐帽", ko: "챙 넓은 모자" },
  { en: "Polarised sunglasses", ja: "偏光サングラス", zh: "偏光太阳镜", ko: "편광 선글라스" },
  { en: "Proper hiking shoes (not joggers)", ja: "適切なハイキングシューズ(ジョガーではなく)", zh: "正规徒步鞋(而非运动慢跑鞋)", ko: "적절한 하이킹화 (조거 아님)" },
  { en: "Light rain jacket (weather changes fast)", ja: "薄手のレインジャケット(天気は変わりやすい)", zh: "轻便雨衣(天气变化快)", ko: "얇은 비옷 (날씨는 빨리 변합니다)" },
  { en: "Snacks + lunch for full-day walks", ja: "行動食+終日ウォーク用の昼食", zh: "零食+全天步道的午餐", ko: "간식 + 종일 산책용 점심" },
  { en: "Charged phone + power bank", ja: "充電済みの携帯電話+モバイルバッテリー", zh: "满电手机+充电宝", ko: "충전된 휴대전화 + 보조 배터리" },
  { en: "First-aid basics", ja: "基本的な救急セット", zh: "基本急救用品", ko: "기본 응급 처치 키트" },
  { en: "Headlamp (in case you're out late)", ja: "ヘッドランプ（夜遅くまで外出する場合に備えて）", zh: "头灯（以防你晚归）", ko: "헤드램프 (늦게까지 밖에 있을 경우)" },
];

export async function generateMetadata(): Promise<Metadata> {
  // Per request, so the tab title and the search-result headline are in the reader's
  // language. The canonical and hreflang come from the root layout, which reads the same
  // header. `Metadata` is imported by every page that uses withSeo.
  const locale = ((await headers()).get("x-am-locale") ?? "en") as
    Parameters<typeof pageMeta>[1];
  return withSeo({

  ...seoFor("/experiences/adventure", locale),
  title: pageMeta("/experiences/adventure", locale).title,
  description: pageMeta("/experiences/adventure", locale).description,
  },
  "/experiences/adventure"
);
}


export default async function AdventurePage() {
  const locale = (((await headers()).get("x-am-locale") ?? "en") as Parameters<typeof pageMeta>[1]);
  return (
    <div className="bg-stone-50 dark:bg-darkbg min-h-screen">
      <PageHero image="/adventure.jpg" alt={pageMeta("/experiences/adventure", locale).title}>
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-sunset-ink mb-3">
            <En translated>Adventure</En>
            <Ja>アドベンチャー</Ja>
            <Zh>探险</Zh><Ko>어드벤처</Ko>
          </p>
          <h1 className="font-serif text-5xl md:text-7xl text-white leading-[0.95] mb-4">
            <En translated>Get out and go</En>
            <Ja>外へ出かけよう</Ja>
            <Zh>走出去，出发吧</Zh><Ko>밖으로 나가서</Ko>
          </h1>
          <p className="text-white/80 text-lg max-w-2xl leading-relaxed">
            <En translated>From coastal cliff walks two hours from Sydney to Australia&apos;s highest peak in the Snowies. Hiking, mountain biking, ocean swims, and the kind of outdoors that makes the harbour city feel bigger than its bridges.</En>
            <Ja>シドニーから2時間の海岸の崖歩きから、スノーウィー山脈にあるオーストラリア最高峰まで。ハイキング、マウンテンバイク、海での泳ぎ、そして港町を橋よりも大きく感じさせるようなアウトドア。</Ja>
            <Zh>从距悉尼两小时的海岸悬崖步道，到雪山地区澳大利亚的最高峰。徒步、山地骑行、海中畅泳，还有那种让这座海港城市显得比它的桥梁更辽阔的户外天地。</Zh>
            <Ko>시드니에서 2시간 거리의 해안 절벽 산책부터 스노위 마운틴의 호주 최고봉까지. 하이킹, 산악자전거, 바다 수영, 항구 도시를 다리보다 더 크게 만드는 야외 활동들.</Ko>
          </p>
      </PageHero>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        {/* Adventure sections */}
        <div className="space-y-12">
          {sections.map((section, i) => (
            <EditorialSection key={section.id} data={section} index={i} />
          ))}
        </div>

        {/* Safety section — dark editorial callout */}
        <section className="mt-16 mb-12">
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-1.5">
              <span className="shrink-0 w-8 h-8 rounded-xl bg-sunset/10 text-sunset-ink flex items-center justify-center">
                <AlertTriangle className="w-4 h-4" />
              </span>
              <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-sunset-ink">
                <En translated>Adventure safety</En>
                <Ja>アウトドアの安全</Ja>
                <Zh>户外安全</Zh><Ko>야외 활동 안전</Ko>
              </p>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-stone-900 dark:text-stone-100 mb-2">
              <En translated>Come back in one piece</En>
              <Ja>無事に帰ってくるために</Ja>
              <Zh>平安归来</Zh>
              <Ko>무사히 돌아오기</Ko>
            </h2>
            <p className="text-sm text-stone-500 dark:text-stone-400 max-w-2xl">
              <En translated>Australia&apos;s outdoors is beautiful and dangerous in equal measure. Take these seriously.</En>
              <Ja>オーストラリアのアウトドアは美しさと危険が同じくらいあります。以下を真剣に受け止めてください。</Ja>
              <Zh>澳大利亚的户外之美与危险并存，程度相当。请认真对待以下内容。</Zh>
              <Ko>호주의 야외는 아름답고 동시에 위험합니다. 다음 사항을 진지하게 받아들이세요.</Ko>
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {safetyTips.map((tip, i) => (
              <div
                key={tip.title}
                className={`reveal reveal-delay-${(i % 5) + 1} p-6 rounded-2xl bg-stone-900 dark:bg-stone-800 text-white border border-stone-800 dark:border-stone-700 shadow-lg`}
              >
                <div className="flex items-start gap-3 mb-3">
                  <span className="shrink-0 w-8 h-8 rounded-xl bg-sunset/20 text-sunset-ink flex items-center justify-center">
                    {tip.icon === "Sun" ? <Sun className="w-4 h-4" /> :
                     tip.icon === "AlertTriangle" ? <AlertTriangle className="w-4 h-4" /> :
                     tip.icon === "MapPin" ? <MapPin className="w-4 h-4" /> :
                     <Shield className="w-4 h-4" />}
                  </span>
                  <p className="font-serif text-lg leading-tight">
                    <En translated>{tip.title}</En>
                    <Ja>{tip.jaTitle ?? tip.title}</Ja>
                    <Zh>{tip.zhTitle ?? tip.title}</Zh>
                    <Ko>{tip.koTitle ?? tip.title}</Ko>
                  </p>
                </div>
                <p className="text-stone-300 text-sm leading-relaxed">
                  <En translated>{tip.en}</En>
                  <Ja>{pickLocale("ja", tip)}</Ja>
                  <Zh>{pickLocale("zh", tip)}</Zh>
                  <Ko>{tip.ko}</Ko>
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Packing list */}
        <section className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="shrink-0 w-8 h-8 rounded-xl bg-sky/10 text-sky flex items-center justify-center">
              <MapPin className="w-4 h-4" />
            </span>
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-sky">
              <En translated>Packing list</En>
              <Ja>持ち物リスト</Ja>
              <Zh>行李清单</Zh><Ko>준비물 체크리스트</Ko>
            </p>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-stone-900 dark:text-stone-100 mb-2">
            <En translated>What to bring on a day hike</En>
            <Ja>日帰りハイキングの持ち物</Ja>
            <Zh>一日徒步要带什么</Zh>
            <Ko>당일 하이킹 준비물</Ko>
          </h2>
          <p className="text-sm text-stone-500 dark:text-stone-400 max-w-2xl mb-6">
            <En translated>Skip the heavy backpack — most day walks in NSW need less than you think, but the essentials matter.</En>
            <Ja>重いバックパックはやめましょう — NSWの日帰り散策のほとんどは思うより少なくて済みますが、必需品は大切です。</Ja>
            <Zh>别背沉重的背包——新南威尔士州大多数一日步道需要的比你想象的少，但必需品很重要。</Zh>
            <Ko>무거운 배낭은 잊으세요 — NSW의 대부분의 당일 산책은 생각보다 적게 필요하지만, 필수품은 중요합니다.</Ko>
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {packingList.map((item, i) => (
              <div
                key={item.en}
                className={`reveal reveal-delay-${(i % 5) + 1} flex items-start gap-3 p-4 rounded-2xl bg-white dark:bg-dark-surface border border-stone-200/60 dark:border-dark-border hover:border-sky/40 hover:shadow-md transition-all`}
              >
                <span className="shrink-0 w-5 h-5 rounded-full bg-sky/10 text-sky flex items-center justify-center mt-0.5">
                  <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <p className="text-sm text-stone-700 dark:text-stone-300 leading-snug">
                  <En translated>{item.en}</En>
                  <Ja>{pickLocale("ja", item)}</Ja>
                  <Zh>{pickLocale("zh", item)}</Zh>
                  <Ko>{item.ko}</Ko>
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Emergency callout */}
        <section className="rounded-2xl bg-gradient-to-br from-stone-900 to-stone-800 dark:from-stone-800 dark:to-stone-900 text-white p-6 md:p-8 shadow-lg border border-stone-700/50">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-sunset mb-3">
            <En translated>Emergency</En>
            <Ja>緊急時の連絡先</Ja>
            <Zh>紧急情况</Zh><Ko>비상 연락</Ko>
          </p>
          <h2 className="font-serif text-2xl md:text-3xl mb-3 leading-tight">
            <En translated>If something goes wrong.</En>
            <Ja>もしものことがあったら。</Ja>
            <Zh>万一出了问题时。</Zh>
            <Ko>문제가 생기면.</Ko>
          </h2>
          <p className="text-stone-300 text-sm leading-relaxed mb-5 max-w-2xl">
            <En translated>Call 000 for police, fire, or ambulance. For bushwalkers, NSW Police Rescue and SES (State Emergency Service) handle land searches. Download the Emergency+ app before you go — it shares your exact GPS location with 000 dispatchers. For non-urgent help, contact the relevant NSW National Parks office.</En>
            <Ja>警察、消防、救急には000に電話してください。ブッシュウォーカーの場合、NSW警察救助隊とSES（州緊急サービス）が陸上捜索を担当します。出発前にEmergency+アプリをダウンロードしましょう — 000のオペレーターに正確なGPS位置を共有します。緊急でない相談は、該当するNSW国立公園事務所に連絡してください。</Ja>
            <Zh>报警、火警或救护车请拨打000。对于丛林徒步者，新南威尔士州警察救援队和SES（州紧急服务）负责陆地搜救。出发前请下载Emergency+应用——它会与000调度员共享你的精确GPS位置。非紧急求助请联系相关的新南威尔士州国家公园办事处。</Zh>
            <Ko>경찰, 소방, 구급차는 000으로 전화하세요. bushwalker의 경우 NSW 경찰 구조대와 SES(州 응급 서비스)가 육상 수색을 담당합니다. 가기 전에 Emergency+ 앱을 다운로드하세요 — 000 디스패처와 정확한 GPS 위치를 공유합니다. 긴급하지 않은 도움은 관련 NSW 국립공원 사무실에 연락하세요.</Ko>
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="tel:000" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sunset-ink hover:bg-sunset-light text-white text-sm font-medium transition-colors">
              <En translated>000 — Emergency</En>
              <Ja>{"000 \u2014 \u7dca\u6025"}</Ja>
              <Zh>{"000 \u2014 \u7d27\u6025"}</Zh>
              <Ko>{"000 \u2014 \uc751\uae09"}</Ko>
            </a>
            <a href="https://www.nationalparks.nsw.gov.au" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-white text-sm font-medium border border-stone-700 transition-colors">NSW National Parks ↗</a>
            <a href="https://www.ses.nsw.gov.au" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-white text-sm font-medium border border-stone-700 transition-colors">NSW SES ↗</a>
          </div>
        </section>
      </div>
    </div>
  );
}
