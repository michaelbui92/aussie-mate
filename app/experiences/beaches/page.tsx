// Server component — bilingual Sydney beaches guide.
// Practical info, safety, and editorial style.

import PageHero from "@/components/PageHero";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { pageMeta } from "@/lib/page-meta";
import {En, Ja, Ko, Zh} from "@/components/LangBlocks";
import { pickLocale } from "@/lib/locale";
import SeasonalEvents from "@/components/SeasonalEvents";
import EditorialSection, {
  type EditorialSectionData,
} from "@/components/EditorialSection";
import { Beach, Sun, MapPin, Shield, Flag, AlertTriangle, Umbrella } from "@/components/Icons";
import { seoFor, withSeo } from "@/lib/seo";

type BeachSection = Omit<EditorialSectionData, "items"> & {
  items: Array<{ label: string; koLabel?: string; jaLabel?: string; zhLabel?: string; en: string; ko: string; url?: string; ja?: string; zh?: string }>;
};

const sections: BeachSection[] = [
  {
    id: "bondi",
    iconKey: "Beach",
    accent: "coast",
    title: "Bondi Beach",
    koTitle: "본다이 비치",
    jaTitle: "\u30dc\u30f3\u30c0\u30a4\u30fb\u30d3\u30fc\u30c1",
    zhTitle: "\u90a6\u8fea\u6d77\u6ee9",
    desc: "Sydney's most famous beach — how to get there and what to expect",
    koDesc: "시드니에서 가장 유명한 해변 — 가는 방법과 즐기는 법",
    jaDesc: "\u30b7\u30c9\u30cb\u30fc\u3067\u6700\u3082\u6709\u540d\u306a\u30d3\u30fc\u30c1 \u2014 \u884c\u304d\u65b9\u3068\u898b\u3069\u3053\u308d",
    zhDesc: "\u6089\u5c3c\u6700\u8457\u540d\u7684\u6d77\u6ee9\u2014\u2014\u5982\u4f55\u524d\u5f80\u4ee5\u53ca\u6709\u4f55\u770b\u70b9",
    items: [
      { label: "How to Get There",
      jaLabel: "\u884c\u304d\u65b9",
      zhLabel: "\u5982\u4f55\u524d\u5f80",
      koLabel: "\uac00\ub294 \ubc29\ubc95", en: "Take bus 333 from the CBD (Bondi Junction or Circular Quay). Bus 380 also runs from Bondi Junction. Trip takes about 30 minutes from the city centre. Catch the train to Bondi Junction station first (T4 Eastern Suburbs line), then jump on the 333 bus — it's the last leg of the journey and passes through some of Sydney's nicest suburbs.", ja: "CBD（Bondi JunctionまたはCircular Quay）から333番のバスに乗ります。380番のバスもBondi Junctionから運行しています。市内中心部から約30分です。まず電車でBondi Junction駅まで行き（T4 Eastern Suburbs線）、その後333番のバスに乗ります — これが旅の最後の区間で、シドニーでも特に美しい郊外を通ります。", zh: "从CBD（邦迪枢纽站或环形码头）乘坐333路公交车。380路公交车也从邦迪枢纽站发车。从市中心出发约需30分钟。先乘火车到邦迪枢纽站（T4东郊线），然后换乘333路公交车——这是旅程的最后一段，途经悉尼最漂亮的一些郊区。", ko: "CBD에서 333번 버스를 타세요(Bondi Junction 또는 Circular Quay 출발). 380번 버스도 Bondi Junction에서 운행됩니다. 시내에서 약 30분 소요. 먼저 기차(T4 Eastern Suburbs Line)로 Bondi Junction 역까지 간 후 333번 버스를 타면 됩니다." },
      { label: "Best Time to Go",
      jaLabel: "\u304a\u3059\u3059\u3081\u306e\u6642\u671f",
      zhLabel: "\u6700\u4f73\u65f6\u95f4",
      koLabel: "\ubc29\ubb38 \ucd5c\uc801\uae30", en: "Weekday mornings are quietest — perfect for a relaxed swim. Weekends get packed, especially between 10am-4pm. Summer (Dec-Feb) is peak season with daytime temps around 26-30°C. Autumn (Mar-May) and spring (Sep-Nov) offer pleasant weather with fewer crowds.", ja: "平日の朝が最も空いています — ゆったり泳ぐのに最適です。週末は混雑し、特に午前10時から午後4時の間が最も混み合います。夏（12月〜2月）はピークシーズンで、日中の気温は26〜30°C程度です。秋（3月〜5月）と春（9月〜11月）は人が少なく快適な気候です。", zh: "平日上午最安静——非常适合悠闲地游泳。周末人很多，尤其是上午10点到下午4点之间。夏季（12月至2月）是旺季，白天气温约26-30°C。秋季（3月至5月）和春季（9月至11月）天气宜人，人也较少。", ko: "평일 아침이 가장 한적합니다 — 여유로운 수영에 완벽합니다. 주말은 특히 오전 10시-오후 4시 사이에 매우 붐빕니다. 여름(12월-2월)은 성수기로 주간 기온이 26-30°C입니다. 가을(3월-5월)과 봄(9월-11월)은 사람이 적고 날씨가 좋습니다." },
      { label: "Facilities",
      jaLabel: "\u65bd\u8a2d",
      zhLabel: "\u8bbe\u65bd",
      koLabel: "\ud3b8\uc758\uc2dc\uc124", en: "Public toilets, outdoor showers, change rooms, and lockers available. Bondi Pavilion has a café, bar, and community centre. Multiple surf schools operate on the southern end. Lifeguards patrol the flagged area year-round — swim between the red and yellow flags.", ja: "公衆トイレ、屋外シャワー、更衣室、ロッカーがあります。Bondi Pavilionにはカフェ、バー、コミュニティセンターがあります。南側では複数のサーフスクールが運営されています。ライフガードが一年を通して旗のエリアを巡回しています — 赤と黄色の旗の間で泳いでください。", zh: "设有公共厕所、室外淋浴、更衣室和储物柜。邦迪馆（Bondi Pavilion）有咖啡馆、酒吧和社区中心。南端有多家冲浪学校运营。救生员全年在旗帜区域巡逻——请在红黄旗之间游泳。", ko: "공중 화장실, 야외 샤워실, 탈의실, 사물함이 있습니다. Bondi Pavilion에는 카페, 바, 커뮤니티 센터가 있습니다. 남쪽 끝에서 여러 서핑 스쿨이 운영됩니다. 연중 구조원이 깃발 구역을 감시합니다 — 빨간색과 노란색 깃발 사이에서 수영하세요." },
      { label: "Bondi to Coogee Walk",
      jaLabel: "\u30dc\u30f3\u30c0\u30a4\u301c\u30af\u30fc\u30b8\u30fc\u6d77\u5cb8\u30a6\u30a9\u30fc\u30af",
      zhLabel: "\u90a6\u8fea\u81f3\u5e93\u5409\u6b65\u9053",
      koLabel: "Bondi to Coogee \uc0b0\ucc45\ub85c", en: "The famous 6km coastal walk starts at Bondi's southern end (past the Icebergs pool). Takes about 2 hours one way, passing Tamarama, Bronte, and Clovelly beaches. Lots of photo stops, cafes, and rock pools along the way. Do it early morning before it gets too hot.", ja: "有名な6kmの海岸遊歩道はボンダイの南端（Icebergsプールを過ぎた先）から始まります。片道約2時間で、Tamarama、Bronte、Clovellyの各ビーチを通ります。途中には写真スポット、カフェ、岩の潮だまりがたくさんあります。暑くなる前の早朝に行きましょう。", zh: "著名的6公里海岸步道从邦迪南端开始（经过Icebergs泳池）。单程约2小时，途经塔玛拉玛（Tamarama）、布朗特（Bronte）和克洛夫利（Clovelly）海滩。沿途有许多拍照点、咖啡馆和岩池。最好在天气变热之前的清晨前往。", ko: "유명한 6km 해안 산책로는 Bondi 남쪽 끝(Icebergs 수영장 지나)에서 시작됩니다. 편도 약 2시간, Tamarama, Bronte, Clovelly 해변을 지납니다. 사진 찍기 좋은 곳, 카페, 암석 수영장이 많습니다. 더워지기 전 이른 아침에 가보세요." },
      { label: "Icebergs Pool",
      jaLabel: "\u30a2\u30a4\u30b9\u30d0\u30fc\u30b0\u30b9\u30fb\u30d7\u30fc\u30eb",
      zhLabel: "Icebergs\u6cf3\u6c60",
      koLabel: "Icebergs \uc218\uc601\uc7a5", en: "The famous ocean pool at Bondi's southern end. Entry is about $9 AUD for adults. The pool is filled by ocean waves — cold but refreshing. Great photo spot overlooking the beach. Open every day except Christmas. The attached restaurant is a great spot for brunch.", ja: "ボンダイの南端にある有名なオーシャンプールです。入場料は大人約$9 AUDです。プールは海の波で満たされます — 冷たいですが爽快です。ビーチを見下ろす絶好の写真スポットです。クリスマスを除いて毎日営業しています。付設のレストランはブランチに最適です。", zh: "邦迪南端著名的海泳池。成人门票约$9 AUD。泳池由海浪注满——清凉爽快。俯瞰海滩的绝佳拍照点。除圣诞节外每天开放。附设的餐厅是享用早午餐的好去处。", ko: "Bondi 남쪽 끝에 있는 유명한 바다 수영장입니다. 입장료는 성인 약 $9 AUD입니다. 파도로 채워지는 수영장 — 차갑지만 상쾌합니다. 해변을 내려다보는 멋진 사진 명소입니다. 크리스마스 외에는 매일 운영합니다." },
      { label: "Full Bondi Guide",
      jaLabel: "\u30dc\u30f3\u30c0\u30a4\u5b8c\u5168\u30ac\u30a4\u30c9",
      zhLabel: "\u90a6\u8fea\u5b8c\u6574\u6307\u5357",
      koLabel: "\ubcf8\ub2e4\uc774 \uc644\uc804 \uac00\uc774\ub4dc", url: "/destinations/bondi-beach", en: "We've put together a complete Bondi destination guide — step-by-step transport from the CBD, the coastal walk, where to eat, and the best time to go. Click here for the full guide.", ja: "ボンダイの完全ガイドをまとめました — CBDからの交通手段を段階的に、海岸遊歩道、食事ができる場所、訪れるのに最適な時期まで。完全ガイドはこちらをクリック。", zh: "我们整理了一份完整的邦迪目的地指南——从CBD出发的分步交通指引、海岸步道、美食推荐以及最佳游览时间。点击此处查看完整指南。", ko: "본다이 완전 가이드를 준비했습니다 — 시내에서 가는 방법 단계별 안내, 해안 산책로, 맛집, 방문하기 좋은 시기까지. 전체 가이드는 여기를 클릭하세요." },
    ],
  },
  {
    id: "manly",
    iconKey: "Beach",
    accent: "sunset",
    title: "Manly Beach",
    koTitle: "맨리 비치",
    jaTitle: "\u30de\u30f3\u30ea\u30fc\u30fb\u30d3\u30fc\u30c1",
    zhTitle: "\u66fc\u5229\u6d77\u6ee9",
    desc: "The ferry ride alone is worth it — Sydney's northern beach paradise",
    koDesc: "페리 타는 것만으로도 가치 있는 — 시드니 북부의 해변 파라다이스",
    jaDesc: "\u30d5\u30a7\u30ea\u30fc\u306b\u4e57\u308b\u3060\u3051\u3067\u3082\u4fa1\u5024\u304c\u3042\u308b \u2014 \u30b7\u30c9\u30cb\u30fc\u5317\u90e8\u306e\u30d3\u30fc\u30c1\u30d1\u30e9\u30c0\u30a4\u30b9",
    zhDesc: "\u5355\u662f\u6e21\u8f6e\u4e4b\u65c5\u5c31\u503c\u5f97\u2014\u2014\u6089\u5c3c\u5317\u90e8\u7684\u6d77\u6ee9\u5929\u5802",
    items: [
      { label: "How to Get There",
      jaLabel: "\u884c\u304d\u65b9",
      zhLabel: "\u5982\u4f55\u524d\u5f80",
      koLabel: "\uac00\ub294 \ubc29\ubc95", en: "Take the F1 ferry from Circular Quay to Manly Wharf — a 30-minute scenic ride across the harbour. Opal fare is about $11 AUD each way. This is one of the best value experiences in Sydney. Alternatively, take the L90 bus from Wynyard Station (1 hour, cheaper but less scenic).", ja: "Circular QuayからManly WharfまでF1フェリーに乗ります — 港を横断する30分の絶景クルーズです。Opal運賃は片道約$11 AUDです。シドニーで最もコスパの良い体験のひとつです。あるいは、Wynyard駅からL90バスに乗る方法もあります（1時間、安いが景色は劣ります）。", zh: "从环形码头乘坐F1渡轮到曼利码头——30分钟横跨海港的风景之旅。Opal卡单程票价约$11 AUD。这是悉尼性价比最高的体验之一。或者，从温亚德站（Wynyard）乘坐L90路公交车（1小时，更便宜但景色稍逊）。", ko: "Circular Quay에서 Manly Wharf까지 F1 페리를 타세요 — 항구를 가로지르는 30분의 경치 좋은 항해입니다. Opal 요금은 편도 약 $11 AUD입니다. 시드니에서 가장 가성비 좋은 경험 중 하나입니다. 또는 Wynyard 역에서 L90 버스(1시간, 저렴하지만 경치는 덜함)를 탈 수 있습니다." },
      { label: "The Corso",
      jaLabel: "The Corso",
      zhLabel: "The Corso",
      koLabel: "The Corso", en: "The pedestrian-only strip that connects Manly Wharf directly to Manly Beach. Lined with cafes, restaurants, surf shops, and ice cream places. About 200 metres of pure beach-town energy. Grab a coffee or a cold drink and walk straight through to the sand.", ja: "Manly WharfとManly Beachを直接結ぶ歩行者専用の通りです。カフェ、レストラン、サーフショップ、アイスクリーム店が並んでいます。約200メートルの純粋なビーチタウンの活気。コーヒーや冷たい飲み物を買って、そのまま砂浜まで歩いて行きましょう。", zh: "这条步行街直接连接曼利码头和曼利海滩。两旁咖啡馆、餐厅、冲浪用品店和冰淇淋店林立。约200米的纯正海滨小镇活力。买杯咖啡或冷饮，径直走到沙滩上。", ko: "Manly Wharf에서 Manly Beach까지 직접 연결되는 보행자 전용 도로입니다. 카페, 레스토랑, 서핑숍, 아이스크림 가게가 늘어서 있습니다. 약 200m의 순수한 해변 마을 에너지. 커피나 시원한 음료를 사서 모래사장까지 걸어가보세요." },
      { label: "Surf Conditions",
      jaLabel: "\u30b5\u30fc\u30d5\u30a3\u30f3\u6761\u4ef6",
      zhLabel: "\u51b2\u6d6a\u6761\u4ef6",
      koLabel: "\uc11c\ud551 \uc870\uac74", en: "Manly has consistent waves year-round — popular with surfers. The southern end (South Steyne) is generally calmer, good for beginners. The northern end (Queenscliff and North Steyne) has bigger waves for experienced surfers. Swim between the flags — lifeguards patrol daily.", ja: "Manlyは一年を通して安定した波があり、サーファーに人気です。南側（South Steyne）は一般に穏やかで初心者に適しています。北側（QueenscliffとNorth Steyne）は上級者向けの大きな波があります。旗の間で泳いでください — ライフガードが毎日巡回しています。", zh: "曼利全年海浪稳定——深受冲浪者欢迎。南端（South Steyne）通常较平缓，适合初学者。北端（Queenscliff和North Steyne）浪更大，适合有经验的冲浪者。请在旗帜之间游泳——救生员每天巡逻。", ko: "Manly는 연중 일관된 파도가 있어 서퍼들에게 인기입니다. 남쪽 끝(South Steyne)은 일반적으로 잔잔해 초보자에게 좋고, 북쪽 끝(Queenscliff, North Steyne)은 경험자에게 큰 파도가 있습니다. 깃발 사이에서 수영하세요 — 구조원이 매일 순찰합니다." },
      { label: "Shelly Beach",
      jaLabel: "Shelly Beach",
      zhLabel: "Shelly Beach",
      koLabel: "Shelly Beach", en: "A sheltered beach just a 10-minute walk from Manly's main beach (head past the aquarium). Calm, protected waters — perfect for snorkelling, families, and beginner swimmers. Less crowded than Manly main beach. Good spot to see fish and occasional sea turtles.", ja: "Manly本メインビーチから徒歩10分（水族館を過ぎた先）にある入り江に守られたビーチです。穏やかで守られた海 — シュノーケリング、家族連れ、初心者の泳ぎ手に最適です。Manly本ビーチより混雑していません。魚や時折ウミガメが見られる良いスポットです。", zh: "一处受庇护的海湾海滩，距曼利主海滩步行10分钟（经过水族馆）。海水平静受保护——非常适合浮潜、家庭游玩和游泳初学者。比曼利主海滩人少。是观赏鱼类和偶尔出现海龟的好地方。", ko: "Manly 본해변에서 도보 10분 거리(수족관 지나서)의 보호된 해변입니다. 잔잔하고 보호된 바다 — 스노클링, 가족, 초보 수영객에게 완벽합니다. Manly 본해변보다 덜 붐빕니다. 물고기와 가끔 바다거북을 볼 수 있습니다." },
      { label: "Manly to Spit Walk",
      jaLabel: "\u30de\u30f3\u30ea\u30fc\u301c\u30b9\u30d4\u30c3\u30c8\u30fb\u30a6\u30a9\u30fc\u30af",
      zhLabel: "\u66fc\u5229\u81f3\u65af\u76ae\u7279\u6b65\u9053",
      koLabel: "Manly to Spit \uc0b0\ucc45\ub85c", en: "One of Sydney's best coastal walks — 10km from Manly to The Spit Bridge. Takes about 3-4 hours through national park, stunning viewpoints, secluded beaches. Start early and bring water and sunscreen. Public transport returns from The Spit to the city.", ja: "シドニー最高の海岸遊歩道のひとつ — ManlyからThe Spit Bridgeまで10kmです。国立公園、絶景の展望台、人里離れたビーチを通り、約3〜4時間かかります。早めに出発し、水と日焼け止めを持参してください。The Spitから市内へは公共交通で戻れます。", zh: "悉尼最好的海岸步道之一——从曼利到The Spit Bridge全长10公里。穿过国家公园、绝美观景点和幽静海滩，约需3-4小时。早点出发，带上水和防晒霜。从The Spit可乘公共交通返回市区。", ko: "시드니 최고의 해안 산책로 중 하나 — Manly에서 The Spit Bridge까지 10km입니다. 국립공원, 멋진 전망대, 한적한 해변을 지나 약 3-4시간 소요. 일찍 출발하고 물과 자외선 차단제를 챙기세요. The Spit에서 시내로 가는 대중교통이 있습니다." },
    ],
  },
  {
    id: "palm-beach",
    iconKey: "MapPin",
    accent: "coast",
    title: "Palm Beach & Northern Beaches",
    koTitle: "팜 비치 & 노던 비치",
    jaTitle: "\u30d1\u30fc\u30e0\u30fb\u30d3\u30fc\u30c1\uff06\u30ce\u30fc\u30b6\u30f3\u30fb\u30d3\u30fc\u30c1\u30ba",
    zhTitle: "\u68d5\u6988\u6ee9\u4e0e\u5317\u90e8\u6d77\u6ee9",
    desc: "Sydney's northernmost beaches — quieter, wilder, and absolutely stunning",
    koDesc: "시드니 최북단 해변 — 조용하고, 자연 그대로이며, 절대적으로 아름다운",
    jaDesc: "\u30b7\u30c9\u30cb\u30fc\u6700\u5317\u7aef\u306e\u30d3\u30fc\u30c1 \u2014 \u3088\u308a\u9759\u304b\u3067\u3001\u3088\u308a\u30ef\u30a4\u30eb\u30c9\u3067\u3001\u606f\u3092\u306e\u3080\u307b\u3069\u7f8e\u3057\u3044",
    zhDesc: "\u6089\u5c3c\u6700\u5317\u7aef\u7684\u6d77\u6ee9\u2014\u2014\u66f4\u5b89\u9759\u3001\u66f4\u539f\u59cb\uff0c\u7f8e\u5f97\u4ee4\u4eba\u60ca\u53f9",
    items: [
      { label: "How to Get There",
      jaLabel: "\u884c\u304d\u65b9",
      zhLabel: "\u5982\u4f55\u524d\u5f80",
      koLabel: "\uac00\ub294 \ubc29\ubc95", en: "Take the L90 bus from Wynyard Station (about 1.5 hours, Opal fare ~$5 AUD) or drive north via the A3 and Barrenjoey Road. The L90 runs along the coast past Dee Why, Collaroy, Mona Vale, and Newport before reaching Palm Beach. Driving from the CBD takes about 50 minutes outside peak times.", ja: "Wynyard駅からL90バス（約1.5時間、Opal運賃約$5 AUD）に乗るか、A3とBarrenjoey Road経由で北へドライブします。L90は海岸沿いをDee Why、Collaroy、Mona Vale、Newportを経てPalm Beachまで運行しています。CBDから車でピーク時以外は約50分です。", zh: "从温亚德站乘坐L90路公交车（约1.5小时，Opal票价约$5 AUD），或经A3和Barrenjoey Road向北驾车前往。L90沿海岸经过Dee Why、Collaroy、Mona Vale、Newport，到达棕榈滩。非高峰时段从CBD驾车约需50分钟。", ko: "Wynyard 역에서 L90 버스(약 1.5시간, Opal 요금 약 $5 AUD)를 타거나 A3와 Barrenjoey Road를 통해 북쪽으로 운전하세요. L90은 Dee Why, Collaroy, Mona Vale, Newport를 지나 해안을 따라 Palm Beach까지 운행됩니다. CBD에서 운전하면 피크 타임 외에 약 50분 소요." },
      { label: "Barrenjoey Lighthouse",
      jaLabel: "Barrenjoey \u706f\u53f0",
      zhLabel: "Barrenjoey\u706f\u5854",
      koLabel: "Barrenjoey \ub4f1\ub300", en: "The iconic lighthouse at the northern tip of Palm Beach. A 30-minute walk to the top with panoramic views of the ocean, Pittwater, and the Central Coast. The lighthouse itself dates from 1881 and is a heritage site. Open for tours on Sundays (check website). Sunset from here is spectacular.", ja: "Palm Beach北端にある象徴的な灯台です。頂上まで徒歩30分で、海、Pittwater、Central Coastのパノラマビューを楽しめます。灯台自体は1881年築の文化遺産です。日曜日にツアー開放（ウェブサイトで確認）。ここからの夕日は絶景です。", zh: "位于棕榈滩北端的标志性灯塔。步行30分钟登顶，可欣赏海洋、皮特沃特（Pittwater）和中央海岸的全景。灯塔本身建于1881年，是一处文化遗产。周日开放参观（请查看网站）。从这里看日落非常壮观。", ko: "Palm Beach 북쪽 끝에 있는 상징적인 등대입니다. 정상까지 30분 도보로 바다, Pittwater, Central Coast의 파노라마 뷰를 감상할 수 있습니다. 등대 자체는 1881년에 지어진 문화유산입니다. 일요일 투어 가능(웹사이트 확인). 여기서 보는 일몰이 장관입니다." },
      { label: "Home & Away Beach",
      jaLabel: "Home and Away \u30d3\u30fc\u30c1",
      zhLabel: "Home and Away\u6d77\u6ee9",
      koLabel: "\ud648 \uc564 \uc5b4\uc6e8\uc774 \ucd2c\uc601\uc9c0", en: "Palm Beach is the filming location for the famous Australian TV show 'Home and Away'. The palm trees on the main beach are recognisable from the show's opening credits. The surf club building also appears regularly. Fans of the show will recognise many spots along the beachfront.", ja: "Palm Beachは有名なオーストラリアのテレビ番組「Home and Away」のロケ地です。メインビーチのヤシの木は番組のオープニングクレジットで見覚えがあるはずです。サーフクラブの建物もよく登場します。番組のファンなら、海岸沿いの多くの場所に見覚えがあるでしょう。", zh: "棕榈滩是著名澳大利亚电视节目《Home and Away》的拍摄地。主海滩上的棕榈树在节目片头中一眼可辨。冲浪俱乐部大楼也经常出现。剧迷会认出海滨沿线的许多地点。", ko: "Palm Beach는 유명한 호주 TV 프로그램 'Home and Away'의 촬영지입니다. 본해변의 야자수는 프로그램 오프닝 크레딧에서 알아볼 수 있습니다. 서프 클럽 건물도 자주 등장합니다. 프로그램 팬이라면 해변가의 많은 장소를 알아볼 것입니다." },
      { label: "Pittwater & Kayaking",
      jaLabel: "\u30d4\u30c3\u30c8\u30a6\u30a9\u30fc\u30bf\u30fc\uff06\u30ab\u30e4\u30c3\u30af",
      zhLabel: "\u76ae\u7279\u6c83\u7279\u4e0e\u76ae\u5212\u8247",
      koLabel: "Pittwater & \uce74\uc57d", en: "The western side of Palm Beach faces Pittwater — a calm, sheltered waterway perfect for kayaking, paddleboarding, and sailing. Rentals available at the marina. You can paddle to the Basin, a popular campground with a beautiful beach on the western side. Book ahead for camping.", ja: "Palm Beachの西側はPittwaterに面しています — カヤック、パドルボード、セーリングに最適な穏やかで守られた水路です。マリーナでレンタルできます。西側に美しいビーチがある人気のキャンプ場Basinまでパドルで行けます。キャンプは事前予約を。", zh: "棕榈滩西侧面向皮特沃特——一条平静、受庇护的水道，非常适合划皮划艇、桨板冲浪和帆船。码头提供租赁。你可以划到The Basin，那是西侧一处热门露营地，拥有美丽的海滩。露营需提前预订。", ko: "Palm Beach 서쪽은 Pittwater를 마주하고 있습니다 — 카약, 패들보드, 요트에 완벽한 잔잔하고 보호된 수로입니다. 마리나에서 대여 가능합니다. 서쪽에 아름다운 해변이 있는 인기 캠핑장인 Basin까지 패들링할 수 있습니다. 캠핑은 사전 예약 필수." },
      { label: "Best Beaches Along the Way",
      jaLabel: "\u9053\u4e2d\u306e\u30d9\u30b9\u30c8\u30d3\u30fc\u30c1",
      zhLabel: "\u6cbf\u9014\u6700\u4f73\u6d77\u6ee9",
      koLabel: "\uac00\ub294 \uae38 \ucd5c\uace0\uc758 \ud574\ubcc0", en: "Dee Why Beach (great family beach with a lagoon), Collaroy Beach (famous for the collapsed beach house photos), Mona Vale (good surf break), Newport (chic beachside cafes), Avalon (village vibe with great food), Whale Beach (stunning and quiet). Each stop is worth exploring — take the bus and hop on and off.", ja: "Dee Why Beach（ラグーンがある家族向けの良いビーチ）、Collaroy Beach（崩壊したビーチハウスの写真で有名）、Mona Vale（良いサーフブレイク）、Newport（おしゃれな海辺のカフェ）、Avalon（美味しい料理と村の雰囲気）、Whale Beach（絶景で静か）。それぞれの停留所を探索する価値があります — バスに乗って自由に乗り降りしましょう。", zh: "Dee Why海滩（带泻湖的优质家庭海滩）、Collaroy海滩（因崩塌的海滨别墅照片而闻名）、Mona Vale（不错的冲浪点）、Newport（时尚的海边咖啡馆）、Avalon（村庄氛围，美食出众）、Whale Beach（绝美而宁静）。每一站都值得探索——乘公交车随心上下。", ko: "Dee Why Beach(라군이 있는 좋은 가족 해변), Collaroy Beach(무너진 해변가 주택 사진으로 유명), Mona Vale(좋은 파도), Newport(세련된 해변 카페), Avalon(좋은 음식이 있는 마을 분위기), Whale Beach(멋지고 조용함). 각 정류장을 탐험할 가치가 있습니다 — 버스를 타고 자유롭게 승하차하세요." },
    ],
  },
  {
    id: "bronte-coogee",
    iconKey: "Beach",
    accent: "coast",
    title: "Bronte, Coogee & Eastern Suburbs",
    koTitle: "브론티, 쿠지 & 이스턴 서브럽스",
    jaTitle: "\u30d6\u30ed\u30f3\u30c6\u30a3\u3001\u30af\u30fc\u30b8\u30fc\uff06Eastern Suburbs",
    zhTitle: "\u5e03\u6717\u7279\u3001\u5e93\u5409\u4e0e\u4e1c\u90ca",
    desc: "Hidden gems along Sydney's eastern coastline — quieter alternatives to Bondi",
    koDesc: "시드니 동부 해안선의 숨겨진 보석 — 본다이의 조용한 대안",
    jaDesc: "\u30b7\u30c9\u30cb\u30fc\u6771\u90e8\u306e\u6d77\u5cb8\u7dda\u306b\u96a0\u308c\u305f\u540d\u6240 \u2014 \u30dc\u30f3\u30c0\u30a4\u3088\u308a\u9759\u304b\u306a\u4ee3\u66ff\u6848",
    zhDesc: "\u6089\u5c3c\u4e1c\u90e8\u6d77\u5cb8\u7ebf\u4e0a\u7684\u9690\u85cf\u7470\u5b9d\u2014\u2014\u6bd4\u90a6\u8fea\u66f4\u6e05\u9759\u7684\u66ff\u4ee3\u9009\u62e9",
    items: [
      { label: "Bronte Beach",
      jaLabel: "\u30d6\u30ed\u30f3\u30c6\u30a3\u30fb\u30d3\u30fc\u30c1",
      zhLabel: "\u5e03\u6717\u7279\u6d77\u6ee9",
      koLabel: "Bronte Beach", en: "A small, family-friendly beach just 2km south of Bondi. Known for its ocean pool (free), large park with BBQ facilities, and a relaxed vibe. The Bronte to Bondi walk connects the two beaches along the cliffs. Best for a quieter swim or a picnic on the grass.", ja: "ボンダイから南へわずか2kmにある小さな家族向けのビーチです。オーシャンプール（無料）、BBQ設備のある広い公園、のんびりした雰囲気で知られています。Bronte to Bondiウォークが崖沿いに2つのビーチを結んでいます。静かに泳いだり芝生でピクニックをするのに最適です。", zh: "一处小巧的家庭友好型海滩，位于邦迪以南仅2公里处。以海泳池（免费）、带烧烤设施的大公园和轻松的氛围而闻名。Bronte to Bondi步道沿悬崖连接两处海滩。最适合安静地游泳或在草地上野餐。", ko: "Bondi에서 남쪽으로 2km 떨어진 작은 가족 친화적 해변입니다. 바다 수영장(무료), BBQ 시설이 있는 넓은 공원, 여유로운 분위기로 유명합니다. Bronte to Bondi 산책로가 절벽을 따라 두 해변을 연결합니다." },
      { label: "Coogee Beach",
      jaLabel: "\u30af\u30fc\u30b8\u30fc\u30fb\u30d3\u30fc\u30c1",
      zhLabel: "\u5e93\u5409\u6d77\u6ee9",
      koLabel: "Coogee Beach", en: "A beautiful crescent-shaped beach 4km south of Bondi. Bustling beachfront with cafes, restaurants, and pubs right on the sand. The Coogee Pavilion rooftop bar is a great spot for sunset drinks. The Wylie's Baths ocean pool at the southern end is a historic gem.", ja: "ボンダイから南へ4kmにある美しい三日月形のビーチです。砂浜のすぐ前にカフェ、レストラン、パブが並ぶ賑やかな海岸通りです。Coogee Pavilionの屋上バーは夕日を眺めながらの一杯に最適です。南端にあるWylie's Bathsオーシャンプールは歴史ある名所です。", zh: "位于邦迪以南4公里处一处美丽的月牙形海滩。海滨热闹非凡，咖啡馆、餐厅和酒吧就在沙滩边上。Coogee Pavilion屋顶酒吧是日落小酌的好地方。南端的Wylie's Baths海泳池是一处历史瑰宝。", ko: "Bondi에서 남쪽으로 4km 떨어진 아름다운 초승달 모양의 해변입니다. 모래사장 바로 앞에 카페, 레스토랑, 펍이 있는 활기찬 해변가입니다. Coogee Pavilion 옥상 바는 일몰 음주에 좋은 장소입니다." },
      { label: "Clovelly Beach",
      jaLabel: "\u30af\u30ed\u30d9\u30ea\u30fc\u30fb\u30d3\u30fc\u30c1",
      zhLabel: "\u514b\u6d1b\u592b\u5229\u6d77\u6ee9",
      koLabel: "Clovelly Beach", en: "A narrow, sheltered bay between Bronte and Coogee — more like a long pool than a typical beach. Perfect for snorkelling, calm swimming, and families. Protected from waves by the narrow entrance. The underwater trail has info plaques about marine life.", ja: "BronteとCoogeeの間にある狭く守られた入り江 — 典型的なビーチというより長いプールのような感じです。シュノーケリング、穏やかな水泳、家族に最適です。狭い入り口が波を防いでいます。海中遊歩道には海洋生物に関する情報パネルがあります。", zh: "位于布朗特和库吉之间一处狭窄受庇护的海湾——更像一个长长的泳池而非典型海滩。非常适合浮潜、平静游泳和家庭游玩。狭窄的入口挡住了海浪。水下步道设有介绍海洋生物的信息牌。", ko: "Bronte와 Coogee 사이의 좁고 보호된 만 — 전형적인 해변보다 긴 수영장에 가깝습니다. 스노클링, 잔잔한 수영, 가족에게 완벽합니다. 좁은 입구가 파도를 막아줍니다. 해저 산책로에는 해양 생물에 대한 정보 패널이 있습니다." },
      { label: "Gordon's Bay",
      jaLabel: "Gordon's Bay",
      zhLabel: "Gordon's Bay",
      koLabel: "Gordon's Bay", en: "A tiny secluded bay between Clovelly and Coogee. One of Sydney's best snorkelling spots with diverse marine life and a dedicated underwater nature trail. Hard to spot from the road — look for the stairs near the southern end of Clovelly Beach. Quiet even on busy days.", ja: "ClovellyとCoogeeの間にある小さな人里離れた入り江です。多様な海洋生物と専用の海中自然遊歩道がある、シドニー最高のシュノーケリングスポットのひとつです。道路からは見つけにくいです — Clovelly Beachの南端近くの階段を探してください。混雑する日でも静かです。", zh: "位于克洛夫利和库吉之间一处小巧幽静的海湾。拥有多样的海洋生物和专门的水下自然步道，是悉尼最好的浮潜点之一。从公路上很难发现——寻找克洛夫利海滩南端附近的楼梯。即使在繁忙的日子也很安静。", ko: "Clovelly와 Coogee 사이의 작은 한적한 만입니다. 다양한 해양 생물과 전용 해저 자연 산책로가 있는 시드니 최고의 스노클링 명소 중 하나입니다. 도로에서 찾기 어렵습니다 — Clovelly Beach 남쪽 끝 근처 계단을 찾으세요." },
    ],
  },
  {
    id: "harbour-beaches",
    iconKey: "Waves",
    accent: "coast",
    title: "Harbour beaches & ocean pools",
    koTitle: "하버 해변과 바다 수영장",
    jaTitle: "\u30cf\u30fc\u30d0\u30fc\u306e\u30d3\u30fc\u30c1\u3068\u30aa\u30fc\u30b7\u30e3\u30f3\u30d7\u30fc\u30eb",
    zhTitle: "\u6d77\u6e2f\u6d77\u6ee9\u4e0e\u6d77\u6cf3\u6c60",
    desc: "Calm, netted harbour swimming on the ferry line, plus the eastern beaches' rock pools",
    koDesc: "페리 노선에서 즐기는 잔잔한 그물 보호 수영, 그리고 동부 해변의 암석 수영장",
    jaDesc: "\u30d5\u30a7\u30ea\u30fc\u8def\u7dda\u6cbf\u3044\u306e\u7a4f\u3084\u304b\u3067\u30cd\u30c3\u30c8\u306b\u5b88\u3089\u308c\u305f\u30cf\u30fc\u30d0\u30fc\u904a\u6cf3\u3068\u3001\u6771\u90e8\u30d3\u30fc\u30c1\u306e\u5ca9\u306e\u6f6e\u3060\u307e\u308a\u30d7\u30fc\u30eb",
    zhDesc: "\u6e21\u8f6e\u6cbf\u7ebf\u5e73\u9759\u3001\u8bbe\u6709\u9632\u9ca8\u7f51\u7684\u6d77\u6e2f\u6e38\u6cf3\u70b9\uff0c\u4ee5\u53ca\u4e1c\u90ca\u6d77\u6ee9\u7684\u5ca9\u6c60",
    items: [
      { label: "Watsons Bay", jaLabel: "\u30ef\u30c8\u30bd\u30f3\u30ba\u30fb\u30d9\u30a4", zhLabel: "\u6c83\u68ee\u6e7e", koLabel: "Watsons Bay", en: "Take the F9 ferry from Circular Quay (about 25 minutes, standard Opal fare) and you land at a calm, sheltered beach with the sand right beside the wharf. Swimming here is flat water with no surf. The Gap lookout is a 10-minute walk south, Camp Cove five minutes north. The wharf kiosks do fish and chips \u2014 go on a weekday and the ferry ride is half the point.", ja: "\u30b5\u30fc\u30ad\u30e5\u30e9\u30fc\u30fb\u30ad\u30fc\u304b\u3089 F9 \u30d5\u30a7\u30ea\u30fc\u3067\u7d04 25 \u5206\uff08\u901a\u5e38\u306e\u30aa\u30d1\u30fc\u30eb\u904b\u8cc3\uff09\u3067\u3001\u8239\u7740\u304d\u5834\u306e\u3059\u3050\u6a2a\u306b\u7802\u6d5c\u304c\u5e83\u304c\u308b\u7a4f\u3084\u304b\u3067\u5b88\u3089\u308c\u305f\u30d3\u30fc\u30c1\u306b\u7740\u304d\u307e\u3059\u3002\u3053\u3053\u306f\u6ce2\u306e\u306a\u3044\u30d5\u30e9\u30c3\u30c8\u306a\u6c34\u9762\u3067\u3059\u3002The Gap \u306e\u5c55\u671b\u53f0\u306f\u5357\u3078\u5f92\u6b69 10 \u5206\u3001Camp Cove \u306f\u5317\u3078 5 \u5206\u3002\u8239\u7740\u304d\u5834\u306e\u58f2\u5e97\u3067\u306f\u30d5\u30a3\u30c3\u30b7\u30e5\u30fb\u30a2\u30f3\u30c9\u30fb\u30c1\u30c3\u30d7\u30b9\u304c\u8cb7\u3048\u307e\u3059 \u2014 \u5e73\u65e5\u306b\u884c\u3051\u3070\u30d5\u30a7\u30ea\u30fc\u306e\u6642\u9593\u3082\u542b\u3081\u3066\u697d\u3057\u3081\u307e\u3059\u3002", zh: "\u4ece\u73af\u5f62\u7801\u5934\u4e58 F9 \u6e21\u8f6e\u7ea6 25 \u5206\u949f\uff08\u666e\u901a Opal \u7968\u4ef7\uff09\uff0c\u4e0b\u8239\u5c31\u662f\u7801\u5934\u8fb9\u4e00\u7247\u5e73\u9759\u3001\u6709\u906e\u853d\u7684\u6d77\u6ee9\u3002\u8fd9\u91cc\u6c34\u9762\u5e73\u7f13\uff0c\u6ca1\u6709\u6d77\u6d6a\u3002The Gap \u89c2\u666f\u53f0\u5f80\u5357\u6b65\u884c 10 \u5206\u949f\uff0cCamp Cove \u5f80\u5317 5 \u5206\u949f\u3002\u7801\u5934\u5c0f\u5356\u90e8\u5356\u70b8\u9c7c\u85af\u6761\u2014\u2014\u6311\u5de5\u4f5c\u65e5\u53bb\uff0c\u6e21\u8f6e\u672c\u8eab\u5c31\u662f\u4e00\u534a\u7684\u4e50\u8da3\u3002", ko: "서큘러 키에서 F9 페리로 약 25분(일반 오팔 요금)이면 선착장 바로 옆 모래사장이 있는 잔잔하고 가려진 해변에 도착합니다. 파도 없는 평평한 물입니다. The Gap 전망대는 남쪽으로 도보 10분, Camp Cove는 북쪽으로 5분. 선착장 매점에서 피시앤칩스를 팝니다 — 평일에 가면 페리 타는 시간도 즐길 거리입니다." },
      { label: "Camp Cove", jaLabel: "\u30ad\u30e3\u30f3\u30d7\u30fb\u30b3\u30fc\u30f4", zhLabel: "Camp Cove", koLabel: "Camp Cove", en: "A small, sheltered cove five minutes past Watsons Bay along the harbour path \u2014 calm, clean and popular with families early in the day. Free, no net, no surf. Lady Bay just beyond is clothing-optional, so walk a little further if that suits. Parking is tight; the ferry is easier.", ja: "\u30ef\u30c8\u30bd\u30f3\u30ba\u30fb\u30d9\u30a4\u304b\u3089\u30cf\u30fc\u30d0\u30fc\u6cbf\u3044\u306e\u9053\u3092 5 \u5206\u9032\u3093\u3060\u5c0f\u3055\u306a\u5165\u308a\u6c5f \u2014 \u7a4f\u3084\u304b\u3067\u6e05\u6f54\u3001\u671d\u306f\u5bb6\u65cf\u9023\u308c\u306b\u4eba\u6c17\u3067\u3059\u3002\u7121\u6599\u3001\u30cd\u30c3\u30c8\u306a\u3057\u3001\u6ce2\u306a\u3057\u3002\u305d\u306e\u5148\u306e Lady Bay \u306f\u670d\u88c5\u81ea\u7531\u306a\u306e\u3067\u3001\u6c17\u306b\u306a\u308b\u306a\u3089\u3082\u3046\u5c11\u3057\u6b69\u304d\u307e\u3057\u3087\u3046\u3002\u99d0\u8eca\u5834\u306f\u5c11\u306a\u3081\u3001\u30d5\u30a7\u30ea\u30fc\u304c\u697d\u3067\u3059\u3002", zh: "\u4ece\u6c83\u68ee\u6e7e\u6cbf\u6d77\u6e2f\u6b65\u9053\u8d70 5 \u5206\u949f\u5c31\u5230\u7684\u4e00\u4e2a\u5c0f\u6d77\u6e7e\u2014\u2014\u5e73\u9759\u3001\u5e72\u51c0\uff0c\u4e0a\u5348\u5e38\u6709\u5bb6\u5ead\u524d\u6765\u3002\u514d\u8d39\uff0c\u65e0\u9632\u9ca8\u7f51\uff0c\u65e0\u6d6a\u3002\u518d\u5f80\u524d\u7684 Lady Bay \u53ef\u4ee5\u7a7f\u8863\u81ea\u7531\uff0c\u613f\u610f\u7684\u8bdd\u5c31\u591a\u8d70\u51e0\u6b65\u3002\u505c\u8f66\u4f4d\u7d27\u5f20\uff0c\u5750\u6e21\u8f6e\u66f4\u7701\u4e8b\u3002", ko: "Watsons Bay에서 하버 산책로를 따라 5분 거리의 작고 가려진 만 — 잔잔하고 깨끗하며 이른 시간에는 가족에게 인기입니다. 무료, 그물 없음, 파도 없음. 바로 너머 Lady Bay는 옷을 입어도 벗어도 되는 곳이라 원하면 조금 더 걸으세요. 주차 공간이 좁아 페리가 편합니다." },
      { label: "Nielsen Park & Shark Beach", jaLabel: "\u30cb\u30fc\u30eb\u30bb\u30f3\u30fb\u30d1\u30fc\u30af\u3068\u30b7\u30e3\u30fc\u30af\u30fb\u30d3\u30fc\u30c1", zhLabel: "Nielsen Park \u4e0e Shark Beach", koLabel: "Nielsen Park & Shark Beach", en: "Vaucluse harbour park with a netted swimming enclosure, shady grass, and a kiosk \u2014 the water is flat and the slope is gentle. Free entry; the net goes in for the summer season and the beach is patrolled then. Ferry to Watsons Bay then bus 325, or a 25-minute walk. Check NSW National Parks for net and seawall works before travelling.", ja: "\u30cd\u30c3\u30c8\u3067\u56f2\u308f\u308c\u305f\u904a\u6cf3\u533a\u3001\u6728\u9670\u306e\u829d\u751f\u3001\u58f2\u5e97\u304c\u3042\u308b\u30f4\u30a9\u30fc\u30af\u30eb\u30fc\u30ba\u306e\u30cf\u30fc\u30d0\u30fc\u516c\u5712 \u2014 \u6c34\u9762\u306f\u30d5\u30e9\u30c3\u30c8\u3067\u50be\u659c\u3082\u3086\u308b\u3084\u304b\u3067\u3059\u3002\u5165\u5712\u7121\u6599\u3002\u30cd\u30c3\u30c8\u306f\u590f\u306e\u30b7\u30fc\u30ba\u30f3\u306b\u8a2d\u7f6e\u3055\u308c\u3001\u305d\u306e\u9593\u306f\u76e3\u8996\u304c\u3064\u304d\u307e\u3059\u3002\u30d5\u30a7\u30ea\u30fc\u3067\u30ef\u30c8\u30bd\u30f3\u30ba\u30fb\u30d9\u30a4\u3078\u3001\u305d\u3053\u304b\u3089 325 \u756a\u30d0\u30b9\u3001\u307e\u305f\u306f\u5f92\u6b69 25 \u5206\u3002\u51fa\u304b\u3051\u308b\u524d\u306b NSW \u56fd\u7acb\u516c\u5712\u3067\u30cd\u30c3\u30c8\u3068\u8b77\u5cb8\u5de5\u4e8b\u306e\u72b6\u6cc1\u3092\u78ba\u8a8d\u3057\u307e\u3057\u3087\u3046\u3002", zh: "Vaucluse \u7684\u6d77\u6e2f\u516c\u56ed\uff0c\u8bbe\u6709\u9632\u9ca8\u7f51\u6cf3\u533a\u3001\u6709\u6811\u836b\u7684\u8349\u5730\u548c\u5c0f\u5356\u90e8\u2014\u2014\u6c34\u9762\u5e73\u7f13\u3001\u5761\u5ea6\u4e5f\u7f13\u3002\u514d\u8d39\u5165\u56ed\uff1b\u9632\u9ca8\u7f51\u590f\u5b63\u67b6\u8bbe\uff0c\u90a3\u65f6\u4e5f\u6709\u5de1\u903b\u3002\u4e58\u6e21\u8f6e\u5230\u6c83\u68ee\u6e7e\u518d\u8f6c 325 \u8def\u516c\u4ea4\uff0c\u6216\u6b65\u884c 25 \u5206\u949f\u3002\u51fa\u53d1\u524d\u5148\u5728 NSW \u56fd\u5bb6\u516c\u56ed\u5b98\u7f51\u67e5\u770b\u9632\u9ca8\u7f51\u4e0e\u6d77\u5824\u65bd\u5de5\u60c5\u51b5\u3002", ko: "그물 수영 구역과 그늘진 잔디, 매점이 있는 Vaucluse의 하버 공원 — 물이 평평하고 경사도 완만합니다. 무료 입장. 그물은 여름철에 설치되며 그 기간에는 순찰이 있습니다. 페리로 Watsons Bay까지 간 뒤 325번 버스, 또는 도보 25분. 떠나기 전 NSW 국립공원에서 그물과 해벽 공사 상황을 확인하세요." },
      { label: "Balmoral Beach", jaLabel: "\u30d0\u30eb\u30e2\u30e9\u30eb\u30fb\u30d3\u30fc\u30c1", zhLabel: "\u5df4\u5c14\u83ab\u52d2\u5c14\u6d77\u6ee9", koLabel: "Balmoral Beach", en: "Mosman's long harbour beach \u2014 calm water, two netted baths in summer, a grassy esplanade and cafes along the promenade. Free to swim; parking is paid and fills early, so bus 100 or 245 from the city is the sane option. Bathers' Pavilion at the northern end is the dress-up option; the kiosk at the rotunda does the opposite. Best on a weekday morning.", ja: "\u30e2\u30b9\u30de\u30f3\u306e\u9577\u3044\u30cf\u30fc\u30d0\u30fc\u30fb\u30d3\u30fc\u30c1 \u2014 \u7a4f\u3084\u304b\u306a\u6c34\u9762\u3001\u590f\u306b\u306f\u4e21\u7aef\u306b\u30cd\u30c3\u30c8\u306e\u904a\u6cf3\u533a\u3001\u829d\u751f\u306e\u904a\u6b69\u9053\u3068\u30ab\u30d5\u30a7\u304c\u4e26\u3073\u307e\u3059\u3002\u904a\u6cf3\u306f\u7121\u6599\u3002\u99d0\u8eca\u306f\u6709\u6599\u3067\u65e9\u304f\u57cb\u307e\u308b\u306e\u3067\u3001\u5e02\u5185\u304b\u3089 100 \u756a\u304b 245 \u756a\u30d0\u30b9\u304c\u8ce2\u660e\u3067\u3059\u3002\u5317\u7aef\u306e Bathers' Pavilion \u306f\u304d\u3061\u3093\u3068\u3057\u305f\u3044\u65e5\u306b\u3001\u30ed\u30bf\u30f3\u30c0\u306e\u58f2\u5e97\u306f\u305d\u306e\u9006\u306b\u3002\u5e73\u65e5\u306e\u671d\u304c\u4e00\u756a\u3067\u3059\u3002", zh: "Mosman \u72ed\u957f\u7684\u6d77\u6e2f\u6d77\u6ee9\u2014\u2014\u6c34\u9762\u5e73\u9759\uff0c\u590f\u5b63\u4e24\u7aef\u8bbe\u6709\u5e26\u9632\u9ca8\u7f51\u7684\u6cf3\u533a\uff0c\u6ee8\u6c34\u6b65\u9053\u65c1\u6709\u8349\u5730\u548c\u5496\u5561\u9986\u3002\u6e38\u6cf3\u514d\u8d39\uff1b\u505c\u8f66\u6536\u8d39\u4e14\u5f88\u65e9\u505c\u6ee1\uff0c\u4ece\u5e02\u533a\u5750 100 \u8def\u6216 245 \u8def\u516c\u4ea4\u66f4\u660e\u667a\u3002\u5317\u7aef\u7684 Bathers' Pavilion \u9002\u5408\u6b63\u5f0f\u7528\u9910\uff0c\u5706\u4ead\u5c0f\u5356\u90e8\u6b63\u76f8\u53cd\u3002\u6700\u4f73\u65f6\u6bb5\u662f\u5de5\u4f5c\u65e5\u4e0a\u5348\u3002", ko: "Mosman의 긴 하버 해변 — 잔잔한 물, 여름에는 양쪽 끝에 그물 수영 구역, 잔디 산책로와 카페가 늘어서 있습니다. 수영은 무료. 주차는 유료이고 일찍 만차라 시내에서 100번이나 245번 버스가 현명합니다. 북쪽 끝 Bathers' Pavilion은 격식 있는 선택, 회전 정자의 매점은 그 반대입니다. 평일 아침이 최고입니다." },
      { label: "Parsley Bay", jaLabel: "\u30d1\u30bb\u30ea\u30fb\u30d9\u30a4", zhLabel: "Parsley Bay", koLabel: "Parsley Bay", en: "A pocket-sized reserve in Vaucluse with a netted swimming area, a white footbridge, picnic tables and a playground. Free, sheltered from every wind, and shallow enough at the edges for small children. The walk in from Hopetoun Avenue takes five minutes. There is no cafe \u2014 bring lunch and water.", ja: "\u30f4\u30a9\u30fc\u30af\u30eb\u30fc\u30ba\u306e\u5c0f\u3055\u306a\u4fdd\u8b77\u533a\u3067\u3001\u30cd\u30c3\u30c8\u306e\u904a\u6cf3\u533a\u3001\u767d\u3044\u6b69\u9053\u6a4b\u3001\u30d4\u30af\u30cb\u30c3\u30af\u30c6\u30fc\u30d6\u30eb\u3001\u904a\u3073\u5834\u304c\u3042\u308a\u307e\u3059\u3002\u7121\u6599\u3067\u3001\u3069\u306e\u98a8\u304b\u3089\u3082\u5b88\u3089\u308c\u3001\u7aef\u306f\u5b50\u3069\u3082\u306b\u5341\u5206\u306a\u6d45\u3055\u3067\u3059\u3002Hopetoun Avenue \u304b\u3089\u5f92\u6b69 5 \u5206\u3002\u30ab\u30d5\u30a7\u306f\u306a\u3044\u306e\u3067\u663c\u98df\u3068\u6c34\u3092\u6301\u53c2\u3057\u3066\u304f\u3060\u3055\u3044\u3002", zh: "Vaucluse \u4e00\u5904\u5c0f\u5de7\u7684\u4fdd\u62a4\u533a\uff0c\u6709\u5e26\u9632\u9ca8\u7f51\u7684\u6cf3\u533a\u3001\u767d\u8272\u4eba\u884c\u6865\u3001\u91ce\u9910\u684c\u548c\u6e38\u4e50\u573a\u3002\u514d\u8d39\uff0c\u80fd\u6321\u4f4f\u5404\u4e2a\u65b9\u5411\u7684\u98ce\uff0c\u8fb9\u7f18\u6c34\u6d45\u9002\u5408\u5c0f\u5b69\u3002\u4ece Hopetoun Avenue \u6b65\u884c 5 \u5206\u949f\u5373\u5230\u3002\u6ca1\u6709\u5496\u5561\u9986\u2014\u2014\u81ea\u5e26\u5348\u9910\u548c\u6c34\u3002", ko: "Vaucluse의 아주 작은 보호구역으로 그물 수영 구역, 흰 인도교, 피크닉 테이블, 놀이터가 있습니다. 무료이고 모든 바람을 막아주며 가장자리는 아이에게 충분히 얕습니다. Hopetoun Avenue에서 도보 5분. 카페가 없으니 점심과 물을 챙기세요." },
      { label: "Mahon Pool, Maroubra", jaLabel: "\u30de\u30db\u30f3\u30fb\u30d7\u30fc\u30eb\uff08\u30de\u30eb\u30fc\u30d6\u30e9\uff09", zhLabel: "Maroubra \u7684 Mahon Pool", koLabel: "Mahon Pool, Maroubra", en: "A free rock pool cut into the headland at the northern end of Maroubra Beach \u2014 waves break over the rim and fill it, so it is cold, salty and bracing. Sunrise here is the local ritual. Bus 396 or 397 from the city, then a short walk from Marine Parade. No lifeguard on the pool itself; the beach is patrolled.", ja: "\u30de\u30eb\u30fc\u30d6\u30e9\u30fb\u30d3\u30fc\u30c1\u5317\u7aef\u306e\u5cac\u306b\u523b\u307e\u308c\u305f\u7121\u6599\u306e\u5ca9\u306e\u30d7\u30fc\u30eb \u2014 \u6ce2\u304c\u7e01\u3092\u8d8a\u3048\u3066\u6e80\u305f\u3059\u306e\u3067\u3001\u51b7\u305f\u304f\u5869\u6c17\u304c\u3042\u308a\u723d\u5feb\u3067\u3059\u3002\u3053\u3053\u3067\u306e\u65e5\u306e\u51fa\u306f\u5730\u5143\u306e\u7fd2\u6163\u3067\u3059\u3002\u5e02\u5185\u304b\u3089 396 \u756a\u304b 397 \u756a\u30d0\u30b9\u3001Marine Parade \u304b\u3089\u5c11\u3057\u6b69\u304d\u307e\u3059\u3002\u30d7\u30fc\u30eb\u81ea\u4f53\u306b\u30e9\u30a4\u30d5\u30ac\u30fc\u30c9\u306f\u3044\u307e\u305b\u3093\uff08\u30d3\u30fc\u30c1\u306f\u76e3\u8996\u3042\u308a\uff09\u3002", zh: "Maroubra \u6d77\u6ee9\u5317\u7aef\u5cac\u89d2\u4e0a\u51ff\u51fa\u7684\u514d\u8d39\u5ca9\u6c60\u2014\u2014\u6d77\u6d6a\u8d8a\u8fc7\u6c60\u6cbf\u704c\u8fdb\u6765\uff0c\u53c8\u51b7\u53c8\u54b8\uff0c\u63d0\u795e\u9192\u8111\u3002\u5728\u8fd9\u91cc\u770b\u65e5\u51fa\u662f\u5f53\u5730\u4eba\u7684\u4eea\u5f0f\u3002\u4ece\u5e02\u533a\u4e58 396 \u8def\u6216 397 \u8def\u516c\u4ea4\uff0c\u518d\u4ece Marine Parade \u6b65\u884c\u4e00\u5c0f\u6bb5\u3002\u6c60\u5b50\u672c\u8eab\u6ca1\u6709\u6551\u751f\u5458\uff08\u6d77\u6ee9\u6709\u5de1\u903b\uff09\u3002", ko: "Maroubra 해변 북쪽 끝 곶에 파인 무료 암석 수영장 — 파도가 가장자리를 넘어 채우기 때문에 차갑고 짜며 상쾌합니다. 여기서의 일출은 현지인의 의식입니다. 시내에서 396번이나 397번 버스, Marine Parade에서 짧게 걸으세요. 수영장 자체에는 구조원이 없습니다(해변은 순찰)." },
      { label: "Fairy Bower pool, Manly", jaLabel: "\u30d5\u30a7\u30a2\u30ea\u30fc\u30fb\u30d0\u30a6\u30a2\u30fc\u30fb\u30d7\u30fc\u30eb\uff08\u30de\u30f3\u30ea\u30fc\uff09", zhLabel: "Manly \u7684 Fairy Bower \u6cf3\u6c60", koLabel: "Fairy Bower pool, Manly", en: "A tiny triangular rock pool on the Manly oceanfront walk, free and filled by the tide, with the bronze sea-nymph sculpture 'Oceanides' on its wall. Shallow, warm and good for a dip with a snorkel \u2014 the rocky edges hold small fish. Ten minutes' walk from Manly Wharf along the promenade; combine it with the Shelly Beach path.", ja: "\u30de\u30f3\u30ea\u30fc\u6d77\u5cb8\u306e\u904a\u6b69\u9053\u306b\u3042\u308b\u5c0f\u3055\u306a\u4e09\u89d2\u5f62\u306e\u5ca9\u306e\u30d7\u30fc\u30eb\u3002\u7121\u6599\u3067\u6f6e\u306b\u6e80\u305f\u3055\u308c\u3001\u58c1\u306b\u306f\u9752\u9285\u306e\u6d77\u306e\u30cb\u30f3\u30d5\u50cf\u300cOceanides\u300d\u304c\u3042\u308a\u307e\u3059\u3002\u6d45\u304f\u6696\u304b\u304f\u3001\u30b7\u30e5\u30ce\u30fc\u30b1\u30eb\u3067\u306e\u3072\u3068\u6cf3\u304e\u306b\u826f\u3044 \u2014 \u5ca9\u306e\u7e01\u306b\u306f\u5c0f\u9b5a\u304c\u3044\u307e\u3059\u3002\u30de\u30f3\u30ea\u30fc\u30fb\u30ef\u30fc\u30d5\u304b\u3089\u904a\u6b69\u9053\u3092\u5f92\u6b69 10 \u5206\u3001\u30b7\u30a7\u30ea\u30fc\u30fb\u30d3\u30fc\u30c1\u3078\u306e\u9053\u3068\u7d44\u307f\u5408\u308f\u305b\u3089\u308c\u307e\u3059\u3002", zh: "Manly \u6d77\u6ee8\u6b65\u9053\u4e0a\u4e00\u5904\u4e09\u89d2\u5f62\u7684\u5c0f\u5ca9\u6c60\uff0c\u514d\u8d39\uff0c\u7531\u6f6e\u6c34\u6ce8\u6ee1\uff0c\u6c60\u58c1\u4e0a\u7acb\u7740\u9752\u94dc\u6d77\u4ed9\u5973\u96d5\u5851\u300aOceanides\u300b\u3002\u6c34\u6d45\u800c\u6e29\u6696\uff0c\u9002\u5408\u6234\u6d6e\u6f5c\u7ba1\u4e0b\u6c34\u6ce1\u4e00\u6ce1\u2014\u2014\u5ca9\u8fb9\u6709\u5c0f\u9c7c\u3002\u4ece Manly \u7801\u5934\u6cbf\u6b65\u9053\u6b65\u884c 10 \u5206\u949f\uff0c\u53ef\u4e0e\u901a\u5f80 Shelly Beach \u7684\u5c0f\u8def\u8fde\u7740\u8d70\u3002", ko: "Manly 해안 산책로에 있는 작은 삼각형 암석 수영장. 무료이고 조수가 채우며 벽에는 청동 바다 요정 조각 'Oceanides'가 있습니다. 얕고 따뜻해 스노클과 함께 물놀이하기 좋습니다 — 바위 가장자리에 작은 물고기가 있습니다. Manly 선착장에서 산책로로 도보 10분, Shelly Beach 길과 함께 다녀오세요." },
      { label: "South Curl Curl rock pool", jaLabel: "\u30b5\u30a6\u30b9\u30fb\u30ab\u30fc\u30eb\u30fb\u30ab\u30fc\u30eb\u5ca9\u306e\u30d7\u30fc\u30eb", zhLabel: "South Curl Curl \u5ca9\u6c60", koLabel: "South Curl Curl rock pool", en: "A 50-metre rock pool at the southern end of Curl Curl Beach, free and set right against the cliff. Long enough for laps, with a shallow section for wading. Bus 167 from the city to Curl Curl, then a five-minute walk. Swell can wash over the edge in a big sea \u2014 check the surf before you commit.", ja: "\u30ab\u30fc\u30eb\u30fb\u30ab\u30fc\u30eb\u30fb\u30d3\u30fc\u30c1\u5357\u7aef\u3001\u5d16\u306e\u3059\u3050\u305d\u3070\u306b\u3042\u308b 50 \u30e1\u30fc\u30c8\u30eb\u306e\u5ca9\u306e\u30d7\u30fc\u30eb\u3002\u7121\u6599\u3067\u3001\u5468\u56de\u306b\u306f\u5341\u5206\u306a\u9577\u3055\u304c\u3042\u308a\u3001\u8db3\u3092\u3064\u3051\u308b\u6d45\u3044\u533a\u9593\u3082\u3042\u308a\u307e\u3059\u3002\u5e02\u5185\u304b\u3089 167 \u756a\u30d0\u30b9\u3067\u30ab\u30fc\u30eb\u30fb\u30ab\u30fc\u30eb\u3001\u305d\u3053\u304b\u3089\u5f92\u6b69 5 \u5206\u3002\u5927\u304d\u306a\u3046\u306d\u308a\u3067\u306f\u7e01\u3092\u6ce2\u304c\u8d8a\u3048\u308b\u3053\u3068\u304c\u3042\u308b \u2014 \u5165\u308b\u524d\u306b\u6ce2\u3092\u78ba\u8a8d\u3057\u307e\u3057\u3087\u3046\u3002", zh: "Curl Curl \u6d77\u6ee9\u5357\u7aef\u7d27\u8d34\u5d16\u58c1\u7684 50 \u7c73\u5ca9\u6c60\uff0c\u514d\u8d39\u3002\u957f\u5ea6\u8db3\u591f\u6e38\u5708\uff0c\u4e5f\u6709\u53ef\u4ee5\u8e5a\u6c34\u7684\u6d45\u533a\u3002\u4ece\u5e02\u533a\u4e58 167 \u8def\u516c\u4ea4\u5230 Curl Curl\uff0c\u518d\u6b65\u884c 5 \u5206\u949f\u3002\u5927\u6d6a\u65f6\u6d77\u6c34\u4f1a\u6f2b\u8fc7\u6c60\u6cbf\u2014\u2014\u4e0b\u6c34\u524d\u5148\u770b\u6d6a\u51b5\u3002", ko: "Curl Curl 해변 남쪽 끝 절벽 바로 옆의 50m 암석 수영장. 무료이고 랩 수영에 충분히 길며 발을 담그는 얕은 구간도 있습니다. 시내에서 167번 버스로 Curl Curl까지, 이후 도보 5분. 큰 너울에는 물이 가장자리를 넘을 수 있으니 들어가기 전 파도를 확인하세요." },
      { label: "Cronulla beaches", jaLabel: "\u30af\u30ed\u30cc\u30e9\u306e\u30d3\u30fc\u30c1", zhLabel: "Cronulla \u6d77\u6ee9\u7fa4", koLabel: "Cronulla \ud574\ubcc0", en: "The T4 train runs direct to Cronulla in about 50 minutes, which makes the shire's beaches the easiest southern run on public transport. Gunnamatta Bay baths are netted and free; Oak Park rock pool is free and sits under the Esplanade; Wanda and North Cronulla are patrolled surf beaches. The Esplanade walk links them all, with cafes at Cronulla and North Cronulla.", ja: "T4 \u7dda\u304c\u30af\u30ed\u30cc\u30e9\u307e\u3067\u7d04 50 \u5206\u3067\u76f4\u901a\u3059\u308b\u306e\u3067\u3001\u3053\u306e\u5730\u533a\u306e\u30d3\u30fc\u30c1\u306f\u516c\u5171\u4ea4\u901a\u3067\u884c\u3051\u308b\u6700\u3082\u697d\u306a\u5357\u90e8\u306e\u884c\u304d\u5148\u3067\u3059\u3002Gunnamatta Bay \u306e\u6d77\u6c34\u6d74\u5834\u306f\u30cd\u30c3\u30c8\u4ed8\u304d\u3067\u7121\u6599\u3001Oak Park \u306e\u5ca9\u306e\u30d7\u30fc\u30eb\u306f\u7121\u6599\u3067\u30a8\u30b9\u30d7\u30e9\u30cd\u30fc\u30c9\u306e\u4e0b\u306b\u3042\u308a\u307e\u3059\u3002Wanda \u3068\u30ce\u30fc\u30b9\u30fb\u30af\u30ed\u30cc\u30e9\u306f\u76e3\u8996\u4ed8\u304d\u306e\u30b5\u30fc\u30d5\u30d3\u30fc\u30c1\u3002\u30a8\u30b9\u30d7\u30e9\u30cd\u30fc\u30c9\u306e\u904a\u6b69\u9053\u304c\u3059\u3079\u3066\u3092\u7d50\u3073\u3001\u30af\u30ed\u30cc\u30e9\u3068\u30ce\u30fc\u30b9\u30fb\u30af\u30ed\u30cc\u30e9\u306b\u306f\u30ab\u30d5\u30a7\u304c\u3042\u308a\u307e\u3059\u3002", zh: "T4 \u7ebf\u76f4\u8fbe Cronulla \u7ea6 50 \u5206\u949f\uff0c\u8fd9\u91cc\u7684\u6d77\u6ee9\u56e0\u6b64\u6210\u4e3a\u516c\u5171\u4ea4\u901a\u6700\u5bb9\u6613\u5230\u8fbe\u7684\u5357\u90e8\u53bb\u5904\u3002Gunnamatta Bay \u6cf3\u533a\u6709\u9632\u9ca8\u7f51\u4e14\u514d\u8d39\uff1bOak Park \u5ca9\u6c60\u514d\u8d39\uff0c\u5c31\u5728 Esplanade \u4e0b\u65b9\uff1bWanda \u548c North Cronulla \u662f\u6709\u5de1\u903b\u7684\u51b2\u6d6a\u6d77\u6ee9\u3002Esplanade \u6b65\u9053\u628a\u5b83\u4eec\u4e32\u8d77\u6765\uff0cCronulla \u548c North Cronulla \u6709\u5496\u5561\u9986\u3002", ko: "T4 열차가 Cronulla까지 약 50분 직행이라 이 지역 해변은 대중교통으로 가는 가장 쉬운 남부 코스입니다. Gunnamatta Bay 수영장은 그물이 있고 무료, Oak Park 암석 수영장은 무료이며 Esplanade 아래에 있습니다. Wanda와 North Cronulla는 순찰하는 서핑 해변입니다. Esplanade 산책로가 모두를 잇고 Cronulla와 North Cronulla에 카페가 있습니다." },
    ],
  },
  {
    id: "bondi-beyond-the-sand",
    iconKey: "SurfBoard",
    accent: "sunset",
    title: "Bondi beyond the sand",
    koTitle: "모래사장 너머의 본다이",
    jaTitle: "\u7802\u6d5c\u306e\u5148\u306e\u30dc\u30f3\u30c0\u30a4",
    zhTitle: "\u6c99\u6ee9\u4e4b\u5916\u7684\u90a6\u8fea",
    desc: "Surf lessons, the Pavilion's programme, Sunday markets and Sculpture by the Sea",
    koDesc: "서핑 강습, 파빌리온 프로그램, 일요일 마켓, 그리고 Sculpture by the Sea",
    jaDesc: "\u30b5\u30fc\u30d5\u30ec\u30c3\u30b9\u30f3\u3001\u30d1\u30d3\u30ea\u30aa\u30f3\u306e\u30d7\u30ed\u30b0\u30e9\u30e0\u3001\u65e5\u66dc\u30de\u30fc\u30b1\u30c3\u30c8\u3001\u305d\u3057\u3066 Sculpture by the Sea",
    zhDesc: "\u51b2\u6d6a\u8bfe\u3001\u90a6\u8fea\u9986\u7684\u6d3b\u52a8\u3001\u5468\u65e5\u5e02\u96c6\uff0c\u4ee5\u53ca\u201c\u6d77\u4e4b\u96d5\u5851\u201d",
    items: [
      { label: "Surf schools", jaLabel: "\u30b5\u30fc\u30d5\u30b9\u30af\u30fc\u30eb", zhLabel: "\u51b2\u6d6a\u5b66\u6821", koLabel: "\uc11c\ud551 \ud559\uad50", en: "Several licensed schools run from the southern end of the beach, and a two-hour beginner group lesson with board and wetsuit included costs about $110\u2013$130 AUD. Book a day ahead, take the early session before the wind picks up, and stay in the flagged area with the instructor. Bondi's shore break is punchy \u2014 this is not the beach to teach yourself.", ja: "\u5357\u7aef\u3067\u306f\u8907\u6570\u306e\u8a8d\u53ef\u30b9\u30af\u30fc\u30eb\u304c\u55b6\u696d\u3057\u3066\u304a\u308a\u3001\u30dc\u30fc\u30c9\u3068\u30a6\u30a7\u30c3\u30c8\u30b9\u30fc\u30c4\u8fbc\u307f\u306e 2 \u6642\u9593\u30d3\u30ae\u30ca\u30fc\u30fb\u30b0\u30eb\u30fc\u30d7\u30ec\u30c3\u30b9\u30f3\u306f\u7d04 $110\u301c$130 AUD\u3002\u524d\u65e5\u307e\u3067\u306b\u4e88\u7d04\u3057\u3001\u98a8\u304c\u5f37\u307e\u308b\u524d\u306e\u65e9\u3044\u6642\u9593\u306e\u56de\u3092\u53d6\u308a\u3001\u30a4\u30f3\u30b9\u30c8\u30e9\u30af\u30bf\u30fc\u3068\u4e00\u7dd2\u306b\u65d7\u306e\u533a\u57df\u306b\u3044\u307e\u3057\u3087\u3046\u3002\u30dc\u30f3\u30c0\u30a4\u306e\u30b7\u30e7\u30a2\u30d6\u30ec\u30a4\u30af\u306f\u92ed\u3044 \u2014 \u72ec\u5b66\u3067\u899a\u3048\u308b\u30d3\u30fc\u30c1\u3067\u306f\u3042\u308a\u307e\u305b\u3093\u3002", zh: "\u6d77\u6ee9\u5357\u7aef\u6709\u51e0\u5bb6\u6301\u724c\u5b66\u6821\uff0c\u542b\u51b2\u6d6a\u677f\u548c\u6e7f\u5f0f\u6f5c\u6c34\u670d\u7684 2 \u5c0f\u65f6\u521d\u5b66\u8005\u56e2\u4f53\u8bfe\u7ea6 $110\u2013$130 AUD\u3002\u63d0\u524d\u4e00\u5929\u9884\u8ba2\uff0c\u9009\u98ce\u8d77\u4e4b\u524d\u7684\u65e9\u573a\uff0c\u5e76\u548c\u6559\u7ec3\u4e00\u8d77\u5f85\u5728\u65d7\u5e1c\u533a\u57df\u5185\u3002\u90a6\u8fea\u7684\u5cb8\u8fb9\u6d6a\u5f88\u731b\u2014\u2014\u8fd9\u91cc\u4e0d\u9002\u5408\u81ea\u5df1\u6478\u7d22\u3002", ko: "해변 남쪽 끝에서 여러 인가 학교가 운영하며, 보드와 웻수트가 포함된 2시간 초보 그룹 레슨은 약 $110–$130 AUD입니다. 하루 전에 예약하고 바람이 세지기 전 이른 세션을 잡으며 강사와 함께 깃발 구역에 있으세요. 본다이의 해안 파도는 강합니다 — 혼자 배울 해변이 아닙니다." },
      { label: "Bondi Pavilion", jaLabel: "\u30dc\u30f3\u30c0\u30a4\u30fb\u30d1\u30d3\u30ea\u30aa\u30f3", zhLabel: "\u90a6\u8fea\u9986", koLabel: "Bondi Pavilion", en: "The 1929 Pavilion is the beach's cultural centre, rebuilt and reopened after restoration, with a theatre, studios, galleries and a courtyard cafe. Much of the programme is free \u2014 exhibitions, talks, dance classes and community events \u2014 and the rest is cheap. Pick up the seasonal what's-on sheet at the door or check the programme online before you go.", ja: "1929 \u5e74\u306e\u30d1\u30d3\u30ea\u30aa\u30f3\u306f\u30d3\u30fc\u30c1\u306e\u6587\u5316\u30bb\u30f3\u30bf\u30fc\u3067\u3001\u6539\u4fee\u5f8c\u306b\u518d\u958b\u3057\u3001\u5287\u5834\u3001\u30b9\u30bf\u30b8\u30aa\u3001\u30ae\u30e3\u30e9\u30ea\u30fc\u3001\u4e2d\u5ead\u306e\u30ab\u30d5\u30a7\u304c\u3042\u308a\u307e\u3059\u3002\u30d7\u30ed\u30b0\u30e9\u30e0\u306e\u591a\u304f\u306f\u7121\u6599\uff08\u5c55\u89a7\u4f1a\u3001\u30c8\u30fc\u30af\u3001\u30c0\u30f3\u30b9\u6559\u5ba4\u3001\u5730\u57df\u30a4\u30d9\u30f3\u30c8\uff09\u3067\u3001\u6b8b\u308a\u3082\u5b89\u4fa1\u3067\u3059\u3002\u5165\u53e3\u3067\u5b63\u7bc0\u306e\u30a4\u30d9\u30f3\u30c8\u6848\u5185\u3092\u53d6\u308b\u304b\u3001\u884c\u304f\u524d\u306b\u30aa\u30f3\u30e9\u30a4\u30f3\u3067\u30d7\u30ed\u30b0\u30e9\u30e0\u3092\u78ba\u8a8d\u3057\u307e\u3057\u3087\u3046\u3002", zh: "1929 \u5e74\u5efa\u6210\u7684\u90a6\u8fea\u9986\u662f\u8fd9\u7247\u6d77\u6ee9\u7684\u6587\u5316\u4e2d\u5fc3\uff0c\u7ecf\u4fee\u590d\u540e\u91cd\u65b0\u5f00\u653e\uff0c\u5185\u6709\u5267\u573a\u3001\u5de5\u4f5c\u5ba4\u3001\u5c55\u5385\u548c\u5ead\u9662\u5496\u5561\u9986\u3002\u5927\u90e8\u5206\u6d3b\u52a8\u514d\u8d39\u2014\u2014\u5c55\u89c8\u3001\u8bb2\u5ea7\u3001\u821e\u8e48\u8bfe\u548c\u793e\u533a\u6d3b\u52a8\u2014\u2014\u5176\u4f59\u4e5f\u5f88\u4fbf\u5b9c\u3002\u5728\u95e8\u53e3\u62ff\u4e00\u5f20\u5f53\u5b63\u6d3b\u52a8\u5355\uff0c\u6216\u51fa\u53d1\u524d\u4e0a\u7f51\u67e5\u770b\u8282\u76ee\u8868\u3002", ko: "1929년의 파빌리온은 해변의 문화 센터로, 복원 후 다시 문을 열었으며 극장, 스튜디오, 갤러리, 안뜰 카페가 있습니다. 프로그램 대부분이 무료(전시, 강연, 댄스 클래스, 커뮤니티 행사)이고 나머지도 저렴합니다. 문에서 계절 행사 안내를 받거나 가기 전에 온라인으로 프로그램을 확인하세요." },
      { label: "Bondi Markets", jaLabel: "\u30dc\u30f3\u30c0\u30a4\u30fb\u30de\u30fc\u30b1\u30c3\u30c8", zhLabel: "\u90a6\u8fea\u5e02\u96c6", koLabel: "Bondi \ub9c8\ucf13", en: "Every Sunday, 10am\u20134pm, in the Bondi Beach Public School yard a block back from the sand. Vintage clothing, prints, ceramics, jewellery and food stalls, with a genuinely local crowd before the afternoon. Free entry, cash useful. The Saturday farmers' market at the same site is smaller and food-focused.", ja: "\u6bce\u9031\u65e5\u66dc 10am\u301c4pm\u3001\u7802\u6d5c\u304b\u3089 1 \u30d6\u30ed\u30c3\u30af\u5165\u3063\u305f Bondi Beach Public School \u306e\u6821\u5ead\u3067\u958b\u50ac\u3002\u30f4\u30a3\u30f3\u30c6\u30fc\u30b8\u8863\u6599\u3001\u7248\u753b\u3001\u9676\u5668\u3001\u30b8\u30e5\u30a8\u30ea\u30fc\u3001\u98df\u3079\u7269\u306e\u5c4b\u53f0\u304c\u4e26\u3073\u3001\u5348\u5f8c\u524d\u306f\u672c\u5f53\u306b\u5730\u5143\u306e\u5ba2\u5c64\u3067\u3059\u3002\u5165\u5834\u7121\u6599\u3001\u73fe\u91d1\u304c\u3042\u308b\u3068\u4fbf\u5229\u3002\u540c\u3058\u5834\u6240\u306e\u571f\u66dc\u306e\u30d5\u30a1\u30fc\u30de\u30fc\u30ba\u30fb\u30de\u30fc\u30b1\u30c3\u30c8\u306f\u3088\u308a\u5c0f\u3055\u304f\u98df\u3079\u7269\u4e2d\u5fc3\u3067\u3059\u3002", zh: "\u6bcf\u5468\u65e5 10am\u20134pm\uff0c\u5728\u79bb\u6c99\u6ee9\u4e00\u4e2a\u8857\u533a\u7684\u90a6\u8fea\u6d77\u6ee9\u516c\u7acb\u5b66\u6821\u64cd\u573a\u3002\u6709\u53e4\u7740\u3001\u7248\u753b\u3001\u9676\u5668\u3001\u9996\u9970\u548c\u98df\u54c1\u644a\uff0c\u5348\u540e\u4e4b\u524d\u6765\u7684\u662f\u771f\u6b63\u7684\u672c\u5730\u4eba\u3002\u514d\u8d39\u5165\u573a\uff0c\u5e26\u73b0\u91d1\u66f4\u65b9\u4fbf\u3002\u540c\u4e00\u573a\u5730\u5468\u516d\u7684\u519c\u592b\u5e02\u96c6\u89c4\u6a21\u66f4\u5c0f\uff0c\u4ee5\u98df\u54c1\u4e3a\u4e3b\u3002", ko: "매주 일요일 오전 10시–오후 4시, 모래사장에서 한 블록 들어간 Bondi Beach Public School 운동장. 빈티지 의류, 판화, 도자기, 주얼리, 음식 노점이 서고 오후 전에는 진짜 현지인들입니다. 무료 입장, 현금이 유용합니다. 같은 장소의 토요일 파머스 마켓은 더 작고 음식 중심입니다." },
      { label: "Sculpture by the Sea", jaLabel: "Sculpture by the Sea", zhLabel: "\u6d77\u4e4b\u96d5\u5851\u5c55", koLabel: "Sculpture by the Sea", en: "The free outdoor sculpture exhibition runs for about two and a half weeks from late October into early November along the Bondi to Tamarama clifftop. More than 100 works sit on the rocks and headlands \u2014 go at 7am for space and better light, and wear shoes for the steps. Expect crowds and closed sections of the coastal walk at weekends.", ja: "\u7121\u6599\u306e\u91ce\u5916\u5f6b\u523b\u5c55\u304c 10 \u6708\u4e0b\u65ec\u304b\u3089 11 \u6708\u4e0a\u65ec\u306b\u304b\u3051\u3066\u7d04 2 \u9031\u9593\u534a\u3001\u30dc\u30f3\u30c0\u30a4\u301c\u30bf\u30de\u30e9\u30de\u306e\u5d16\u306e\u4e0a\u3067\u958b\u304b\u308c\u307e\u3059\u3002100 \u70b9\u4ee5\u4e0a\u304c\u5ca9\u3084\u5cac\u306b\u7f6e\u304b\u308c\u307e\u3059 \u2014 \u7a7a\u9593\u3068\u5149\u306e\u305f\u3081\u306b\u671d 7 \u6642\u306b\u884c\u304d\u3001\u968e\u6bb5\u7528\u306e\u9774\u3092\u5c65\u304d\u307e\u3057\u3087\u3046\u3002\u9031\u672b\u306f\u6df7\u96d1\u3057\u3001\u6d77\u5cb8\u904a\u6b69\u9053\u306e\u4e00\u90e8\u304c\u9589\u9396\u3055\u308c\u307e\u3059\u3002", zh: "\u514d\u8d39\u6237\u5916\u96d5\u5851\u5c55\u5728 10 \u6708\u4e0b\u65ec\u81f3 11 \u6708\u4e0a\u65ec\u4e3e\u529e\u7ea6\u4e24\u5468\u534a\uff0c\u6cbf\u90a6\u8fea\u81f3\u5854\u739b\u62c9\u739b\u7684\u5d16\u9876\u5e03\u7f6e\u3002100 \u591a\u4ef6\u4f5c\u54c1\u6446\u5728\u5ca9\u77f3\u548c\u5cac\u89d2\u4e0a\u2014\u2014\u65e9\u4e0a 7 \u70b9\u53bb\uff0c\u4eba\u5c11\u5149\u7ebf\u4e5f\u597d\uff0c\u5e76\u7a7f\u9002\u5408\u53f0\u9636\u7684\u978b\u3002\u5468\u672b\u4eba\u591a\uff0c\u6d77\u5cb8\u6b65\u9053\u90e8\u5206\u8def\u6bb5\u4f1a\u5c01\u95ed\u3002", ko: "무료 야외 조각전이 10월 말부터 11월 초까지 약 2주 반 동안 Bondi–Tamarama 절벽 위에서 열립니다. 100점 이상의 작품이 바위와 곶에 놓입니다 — 공간과 빛을 위해 오전 7시에 가고 계단용 신발을 신으세요. 주말에는 붐비고 해안 산책로 일부가 폐쇄됩니다." },
    ],
  },
];

const safetyTips = [
  {
    icon: "Flag",
    title: "Swim Between the Flags",
    koTitle: "깃발 사이에서 수영하세요",
    jaTitle: "\u65d7\u306e\u9593\u3067\u6cf3\u3050",
    zhTitle: "\u5728\u7ea2\u9ec4\u65d7\u4e4b\u95f4\u6e38\u6cf3",
    en: "Red and yellow flags mark the safest swimming zone supervised by professional lifeguards. Never swim outside the flags — even strong swimmers can be caught in rips. If you see only one flag, stay near it. If no flags are visible, do not swim — the beach may be closed or unpatrolled.", ja: "赤と黄色の旗は、プロのライフガードが監視する最も安全な遊泳区域を示しています。旗の外では絶対に泳がないでください — 泳ぎが得意な人でも離岸流に巻き込まれることがあります。旗が1本しか見えない場合は、その近くにいてください。旗が見えない場合は泳がないでください — ビーチが閉鎖されているか、監視されていない可能性があります。", zh: "红黄旗标示出由专业救生员监控的最安全游泳区。切勿在旗帜之外游泳——即使游泳高手也可能被离岸流卷走。如果只看到一面旗，就待在它附近。如果看不到旗帜，就不要下水——海滩可能已关闭或无人巡逻。",
    ko: "빨간색과 노란색 깃발은 전문 구조원이 감독하는 가장 안전한 수영 구역을 표시합니다. 절대 깃발 밖에서 수영하지 마세요 — 수영을 잘하는 사람도 이안류에 휩쓸릴 수 있습니다. 깃발이 하나만 보이면 그 근처에 머무르세요. 깃발이 보이지 않으면 수영하지 마세요 — 해변이 폐쇄되었거나 순찰 중이 아닐 수 있습니다.",
  },
  {
    icon: "AlertTriangle",
    title: "Rips — What to Do",
    koTitle: "이안류 — 대처법",
    jaTitle: "\u96e2\u5cb8\u6d41 \u2014 \u3069\u3046\u3059\u308b\u304b",
    zhTitle: "\u79bb\u5cb8\u6d41\u2014\u2014\u600e\u4e48\u529e",
    en: "Rip currents are the #1 hazard on Australian beaches. They look like darker, calmer channels between breaking waves. If caught: don't panic, don't fight the current. Float on your back and raise one arm to signal a lifeguard. The rip will eventually release you. Swim parallel to the shore to escape, then swim back in with the waves.", ja: "離岸流はオーストラリアのビーチで最大の危険です。砕ける波の間にある、より暗く穏やかな水路のように見えます。巻き込まれたら：慌てず、流れと戦わないでください。仰向けに浮かび、片腕を上げてライフガードに合図します。離岸流はいずれ解放されます。岸と平行に泳いで抜け出し、その後波に乗って戻ります。", zh: "离岸流是澳大利亚海滩的头号危险。它们看起来像碎浪之间更深、更平静的水道。若被卷入：不要惊慌，不要与水流对抗。仰面漂浮并举起一只手臂向救生员示意。离岸流最终会放开你。平行于海岸游动以脱身，然后随海浪游回岸边。",
    ko: "이안류는 호주 해변의 #1 위험 요소입니다. 부서지는 파도 사이의 더 어둡고 잔잔한 채널처럼 보입니다. 휩쓸리면: 당황하지 말고, 해류와 싸우지 마세요. 등을 대고 떠서 한 팔을 들어 구조원에게 신호하세요. 해안과 평행하게 수영하여 벗어난 후 파도를 타고 돌아오세요.",
  },
  {
    icon: "Sun",
    title: "SPF 50+ Is Essential",
    koTitle: "SPF 50+ 자외선 차단은 필수",
    jaTitle: "SPF 50+\u306f\u5fc5\u9808",
    zhTitle: "SPF 50+ \u5fc5\u4e0d\u53ef\u5c11",
    en: "The Australian sun is extreme — UV index regularly hits 11+ (Extreme) in summer. You can sunburn in just 11 minutes. Apply SPF 50+ broad-spectrum sunscreen 20 minutes before going outside, and reapply every 2 hours and after swimming. Follow Slip, Slop, Slap, Seek, Slide — Slip on a shirt, Slop on sunscreen, Slap on a hat, Seek shade, Slide on sunglasses.", ja: "オーストラリアの日差しは極端です — 夏にはUV指数が日常的に11+（極端）に達します。わずか11分で日焼けします。外出の20分前にSPF 50+の広域スペクトル日焼け止めを塗り、2時間ごと、そして泳いだ後に塗り直してください。Slip、Slop、Slap、Seek、Slideを守りましょう — シャツを着て、日焼け止めを塗り、帽子をかぶり、日陰を探し、サングラスをかけます。", zh: "澳大利亚的日照极其强烈——夏季紫外线指数经常达到11+（极高）。短短11分钟就可能晒伤。外出前20分钟涂抹SPF 50+广谱防晒霜，每2小时及游泳后补涂。遵循Slip、Slop、Slap、Seek、Slide——穿上衣服、涂防晒霜、戴帽子、找阴凉、戴太阳镜。",
    ko: "호주의 자외선은 극심합니다 — 여름에 자외선 지수가 11+(매우 높음)까지 정기적으로 올라갑니다. 11분 만에 햇볕에 탈 수 있습니다. 외출 20분 전에 SPF 50+ 광범위 자외선 차단제를 바르고 2시간마다 그리고 수영 후에 다시 바르세요. Slip(셔츠 입기), Slop(선크림 바르기), Slap(모자 쓰기), Seek(그늘 찾기), Slide(선글라스 끼기)를 기억하세요.",
  },
  {
    icon: "AlertTriangle",
    title: "Bluebottles (Jellyfish)",
    koTitle: "블루보틀(해파리)",
    jaTitle: "\u30d6\u30eb\u30fc\u30dc\u30c8\u30eb\uff08\u30af\u30e9\u30b2\uff09",
    zhTitle: "\u50e7\u5e3d\u6c34\u6bcd\uff08\u6c34\u6bcd\uff09",
    en: "Bluebottle jellyfish are common Nov-Apr. They have a blue-purple float and long tentacles. Their sting is painful but rarely dangerous. If stung: rinse with seawater (NOT fresh water — it activates remaining stingers), pick off tentacles with a gloved hand or stick, apply hot water or ice pack. Do NOT use vinegar on NSW beaches. Lifeguards close beaches if dangerous jellyfish appear.", ja: "ブルーボトル（カツオノエボシ）は11月〜4月に多く見られます。青紫色の浮き袋と長い触手を持っています。刺されると痛いですが、危険なことはほとんどありません。刺された場合：海水で洗い流し（真水はNG — 残った刺細胞を活性化させます）、手袋をした手か棒で触手を取り除き、温水かアイスパックを当てます。NSWのビーチでは酢を使わないでください。危険なクラゲが出るとライフガードがビーチを閉鎖します。", zh: "僧帽水母在11月至4月很常见。它们有蓝紫色的浮囊和长长的触手。被蜇会很痛，但很少危险。若被蜇：用海水冲洗（不要用淡水——它会激活残留的刺细胞），用戴手套的手或棍子挑去触手，敷上热水或冰袋。在新南威尔士州的海滩不要使用醋。若出现危险水母，救生员会关闭海滩。",
    ko: "블루보틀 해파리는 11월-4월에 흔합니다. 청보라색 부유물과 긴 촉수를 가지고 있습니다. 쏘이면 아프지만 위험한 경우는 드뭅니다. 쏘였을 때: 바닷물로 헹구고(민물은 남은 자극기를 활성화시켜 더 나쁨), 장갑 낀 손이나 막대로 촉수를 제거하고, 뜨거운 물이나 얼음팩을 대세요. NSW 해변에서는 식초를 사용하지 마세요.",
  },
  {
    icon: "Shield",
    title: "Rock Platforms & Waves",
    koTitle: "암반과 파도",
    jaTitle: "\u5ca9\u5834\u3068\u6ce2",
    zhTitle: "\u5ca9\u77f3\u5e73\u53f0\u4e0e\u6d77\u6d6a",
    en: "Rock platforms are slippery and dangerous. Sudden 'sneaker waves' can knock you off your feet. Never turn your back on the ocean. Check tide times before walking on rocks — Stick to marked paths. Every year injuries occur from people being swept off rocks while fishing or taking photos.", ja: "岩場のプラットフォームは滑りやすく危険です。突然の「スニーカー波」で足をすくわれることがあります。絶対に海に背を向けないでください。岩の上を歩く前に潮汐時間を確認し、標識された道を通ってください。毎年、釣りや写真撮影中に岩からさらわれて負傷する事故が起きています。", zh: "岩石平台湿滑危险。突如其来的“偷袭浪”可能将你掀倒。切勿背对大海。在岩石上行走前查看潮汐时间——请走标记好的路径。每年都有人因在钓鱼或拍照时被海浪从岩石上卷走而受伤。",
    ko: "암석 플랫폼은 미끄럽고 위험합니다. 갑작스러운 '스니커 파도'가 당신을 넘어뜨릴 수 있습니다. 절대 바다에 등을 보이지 마세요. 바위를 걷기 전에 조수 시간을 확인하고 지정된 경로를 이용하세요. 매년 낚시나 사진 촬영 중 바위에서 휩쓸려 부상당하는 사고가 발생합니다.",
  },
  {
    icon: "Sun",
    title: "Stay Hydrated",
    koTitle: "수분 섭취를 잊지 마세요",
    jaTitle: "\u6c34\u5206\u88dc\u7d66\u3092\u6b20\u304b\u3055\u306a\u3044",
    zhTitle: "\u6ce8\u610f\u8865\u6c34",
    en: "Sydney summers are hot and humid. Bring at least 1L of water per person for a few hours at the beach. Combined with sun exposure and swimming, dehydration happens fast. Signs include headache, dizziness, dry mouth, and dark urine. Avoid alcohol at the beach in hot weather — it dehydrates you.", ja: "シドニーの夏は暑く湿気があります。ビーチで数時間過ごすなら、1人あたり少なくとも1Lの水を持参してください。日光への露出と泳ぎが重なると、脱水は急速に進みます。症状には頭痛、めまい、口の渇き、濃い尿などがあります。暑い日にビーチでアルコールは避けましょう — 脱水を促進します。", zh: "悉尼的夏天炎热潮湿。在海滩待上几个小时，每人至少带1升水。加上日晒和游泳，脱水会来得很快。症状包括头痛、头晕、口干和尿液颜色变深。炎热天气下在海滩要避免饮酒——它会使你脱水。",
    ko: "시드니 여름은 덥고 습합니다. 해변에서 몇 시간 동안 1인당 최소 1L의 물을 가져오세요. 태양 노출과 수영이 겹치면 탈수가 빠르게 일어납니다. 두통, 어지러움, 입마름, 진한 소변 등의 증상이 있습니다. 더운 날씨에 해변에서 알코올은 피하세요 — 탈수를 촉진합니다.",
  },
];

const packingList = [
  { en: "SPF 50+ sunscreen", ja: "SPF 50+の日焼け止め", zh: "SPF 50+防晒霜", ko: "SPF 50+ 자외선 차단제" },
  { en: "Reusable water bottle (1L+)", ja: "再利用可能な水筒（1L以上）", zh: "可重复使用的水壶（1升以上）", ko: "재사용 가능한 물병 (1L+)" },
  { en: "Sunglasses (polarised recommended)", ja: "サングラス（偏光レンズ推奨）", zh: "太阳镜（建议偏光镜片）", ko: "선글라스 (편광 렌즈 추천)" },
  { en: "Wide-brim hat", ja: "つばの広い帽子", zh: "宽檐帽", ko: "챙 넓은 모자" },
  { en: "Towel", ja: "タオル", zh: "毛巾", ko: "수건" },
  { en: "Rashie / UV protective swim shirt", ja: "ラッシュガード / UVカット水着シャツ", zh: "防晒泳衣／防紫外线泳衣", ko: "래시가드 / 자외선 차단 수영복" },
  { en: "Flip-flops / thongs", ja: "ビーチサンダル", zh: "人字拖", ko: "슬리퍼 / 쪼리" },
  { en: "Dry bag for phone and wallet", ja: "スマホと財布用のドライバッグ", zh: "防水袋，用于装手机和钱包", ko: "휴대폰과 지갑용 방수 가방" },
  { en: "Snacks (sandwich, fruit, muesli bar)", ja: "軽食（サンドイッチ、果物、ミューズリーバー）", zh: "零食（三明治、水果、麦片棒）", ko: "간식 (샌드위치, 과일, 뮤즐리바)" },
  { en: "Light beach shelter or umbrella", ja: "軽量ビーチテントまたはパラソル", zh: "轻便沙滩帐篷或遮阳伞", ko: "경량 비치 텐트 또는 파라솔" },
];

export async function generateMetadata(): Promise<Metadata> {
  // Per request, so the tab title and the search-result headline are in the reader's
  // language. The canonical and hreflang come from the root layout, which reads the same
  // header. `Metadata` is imported by every page that uses withSeo.
  const locale = ((await headers()).get("x-am-locale") ?? "en") as
    Parameters<typeof pageMeta>[1];
  return withSeo({

  ...seoFor("/experiences/beaches", locale),
  title: pageMeta("/experiences/beaches", locale).title,
  description: pageMeta("/experiences/beaches", locale).description,
  },
  "/experiences/beaches"
);
}


export default async function BeachesPage() {
  const locale = (((await headers()).get("x-am-locale") ?? "en") as Parameters<typeof pageMeta>[1]);
  return (
    <div className="bg-stone-50 dark:bg-darkbg min-h-screen">
      <PageHero image="/images/bondi_aerial.jpg" alt={pageMeta("/experiences/beaches", locale).title}>
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-sunset-ink mb-3">
            <En translated>Beaches</En>
            <Ja>ビーチ</Ja>
            <Zh>海滩</Zh><Ko>해변</Ko>
          </p>
          <h1 className="font-serif text-5xl md:text-7xl text-white leading-[0.95] mb-4">
            <En translated>Sydney&apos;s best beaches</En>
            <Ja>シドニー最高のビーチ</Ja>
            <Zh>悉尼最佳海滩</Zh><Ko>시드니 최고의 해변</Ko>
          </h1>
          <p className="text-white/80 text-lg max-w-2xl leading-relaxed">
            <En translated>From Bondi&apos;s iconic waves to Palm Beach&apos;s secluded shores — a practical guide to Sydney&apos;s coastline, with everything you need to stay safe and have fun.</En>
            <Ja>ボンダイの象徴的な波からパーム・ビーチの静かな海岸まで — シドニーの海岸線をめぐる実用ガイド。安全に楽しむために必要なすべてを。</Ja>
            <Zh>从邦迪的标志性海浪到棕榈滩僻静的海岸——一份悉尼海岸线的实用指南，涵盖安全畅玩所需的一切。</Zh>
            <Ko>본다이의 상징적인 파도부터 팜 비치의 한적한 해안까지 — 안전하고 즐겁게 보낼 수 있는 시드니 해변 실용 가이드.</Ko>
          </p>
      </PageHero>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        {/* Beach sections */}
        <div className="space-y-12">
          {sections.map((section, i) => (
            <EditorialSection key={section.id} data={section} index={i} />
          ))}
        </div>

        <div className="mt-14">
          <SeasonalEvents
            title={{ en: "Beach season and events", ja: "ビーチの季節と催し", zh: "海灘季節與活動", ko: "해변 시즌과 행사" }}
            items={[
              {
                when: "December to February",
                title: { en: "Peak season", ja: "ピークシーズン", zh: "旺季", ko: "성수기" },
                blurb: {
                  en: "Patrolled beaches are busiest and the flags move as the sand shifts. Swim between them, and expect bluebottles on the sand after a nor-easter.",
                  ja: "監視員のいるビーチは最も混雑し、砂の移動に合わせて旗の位置も変わります。旗の間で泳ぎ、北東風の後はカツオノエボシに注意。",
                  zh: "有救生員的海灘最擁擠，旗位隨沙灘變化而移動。請在旗之間游泳，東北風後沙上會有僧帽水母。",
                  ko: "안전요원이 있는 해변은 가장 붐비고 모래가 밀려 깃발 위치도 바뀝니다. 깃발 사이에서 수영하고, 북동풍 뒤에는 모래에 작은보라해파리가 있습니다.",
                },
              },
              {
                when: "October to November",
                title: { en: "Sculpture by the Sea", ja: "ソフト・バイ・ザ・シー", zh: "海邊雕塑展", ko: "바이 더 씨 조각전" },
                blurb: {
                  en: "Free sculptures along the Bondi to Tamarama clifftop for three weeks. The walk is narrow and crowded — weekday mornings are the only civilised time.",
                  ja: "ボンダイ〜タマラマの崖沿いに3週間、無料の彫刻が並びます。道は狭く混むため、平日の朝が唯一のんびりできる時間です。",
                  zh: "邦迪至塔瑪拉瑪崖頂三週的免費雕塑展。步道狹窄擁擠，平日早上是唯一從容的時段。",
                  ko: "본다이에서 타마라마 절벽 길을 따라 3주간 무료 조각이 전시됩니다. 길이 좁고 붐비니 평일 아침이 유일하게 여유로운 때입니다.",
                },
              },
            ]}
          />
        </div>

        {/* Safety section — dark editorial callout */}
        <section className="mt-16 mb-12">
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-1.5">
              <span className="shrink-0 w-8 h-8 rounded-xl bg-sunset/10 text-sunset-ink flex items-center justify-center">
                <AlertTriangle className="w-4 h-4" />
              </span>
              <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-sunset-ink">
                <En translated>Beach safety</En>
                <Ja>ビーチの安全</Ja>
                <Zh>海滩安全</Zh><Ko>해변 안전 수칙</Ko>
              </p>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-stone-900 dark:text-stone-100 mb-2">
              <En translated>Stay safe in the water</En>
              <Ja>海で安全に過ごすために</Ja>
              <Zh>在水中保持安全</Zh>
              <Ko>물에서 안전하게 지내기</Ko>
            </h2>
            <p className="text-sm text-stone-500 dark:text-stone-400 max-w-2xl">
              <En translated>Australian beaches are beautiful but can be dangerous. Follow these rules every time.</En>
              <Ja>オーストラリアのビーチは美しいですが、危険なこともあります。毎回このルールを守ってください。</Ja>
              <Zh>澳大利亚的海滩很美，但也可能有危险。每次都要遵守这些规则。</Zh>
              <Ko>호주 해변은 아름답지만 위험할 수 있습니다. 매번 이 규칙을 지키세요.</Ko>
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
                    {tip.icon === "Flag" ? <Flag className="w-4 h-4" /> :
                     tip.icon === "AlertTriangle" ? <AlertTriangle className="w-4 h-4" /> :
                     tip.icon === "Sun" ? <Sun className="w-4 h-4" /> :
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
            <span className="shrink-0 w-8 h-8 rounded-xl bg-coast/10 text-coast-ink flex items-center justify-center">
              <Umbrella className="w-4 h-4" />
            </span>
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-coast-ink">
              <En translated>Packing list</En>
              <Ja>持ち物リスト</Ja>
              <Zh>行李清单</Zh><Ko>준비물 체크리스트</Ko>
            </p>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-stone-900 dark:text-stone-100 mb-2">
            <En translated>What to bring to the beach</En>
            <Ja>ビーチに持って行くもの</Ja>
            <Zh>去海滩要带什么</Zh>
            <Ko>해변에 가져갈 것</Ko>
          </h2>
          <p className="text-sm text-stone-500 dark:text-stone-400 max-w-2xl mb-6">
            <En translated>Tick these off before you head out — the Australian sun waits for no one.</En>
            <Ja>出かける前にこれらをチェックしましょう — オーストラリアの日差しは誰も待ってくれません。</Ja>
            <Zh>出发前请逐项打勾——澳大利亚的阳光可不等人。</Zh>
            <Ko>나가기 전에 확인하세요 — 호주의 태양은 기다려주지 않습니다.</Ko>
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {packingList.map((item, i) => (
              <div
                key={item.en}
                className={`reveal reveal-delay-${(i % 5) + 1} flex items-start gap-3 p-4 rounded-2xl bg-white dark:bg-dark-surface border border-stone-200/60 dark:border-dark-border hover:border-coast/40 hover:shadow-md transition-all`}
              >
                <span className="shrink-0 w-5 h-5 rounded-full bg-coast/10 text-coast-ink flex items-center justify-center mt-0.5">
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
            <En translated>Before you hit the sand.</En>
            <Ja>砂浜に出る前に。</Ja>
            <Zh>踏上沙滩之前。</Zh>
            <Ko>모래사장에 가기 전에.</Ko>
          </h2>
          <p className="text-stone-300 text-sm leading-relaxed mb-5 max-w-2xl">
            <En translated>Call 000 for police, fire, or ambulance emergencies. For Beachsafe information and patrol status, download the Beachsafe app or check beachsafe.org.au. Surf Life Saving NSW patrols over 300 beaches during summer. Look for the red and yellow flags — if you don&apos;t see them, find a different spot.</En>
            <Ja>警察、消防、救急の緊急時は000に電話してください。Beachsafeの情報とパトロール状況は、Beachsafeアプリをダウンロードするかbeachsafe.org.auで確認できます。Surf Life Saving NSWは夏の間300以上のビーチをパトロールしています。赤と黄色の旗を探してください — 見当たらなければ、別の場所を探しましょう。</Ja>
            <Zh>遇到警察、消防或救护车紧急情况请拨打000。关于Beachsafe的信息和巡逻状态，请下载Beachsafe应用或查看beachsafe.org.au。Surf Life Saving NSW在夏季巡逻300多个海滩。请寻找红黄相间的旗帜——如果看不到，就换一个地方。</Zh>
            <Ko>경찰, 소방, 구급차 응급 상황은 000으로 전화하세요. 해변 안전 정보와 순찰 상태는 Beachsafe 앱을 다운로드하거나 beachsafe.org.au를 확인하세요. Surf Life Saving NSW는 여름 동안 300개 이상의 해변을 순찰합니다. 빨간색과 노란색 깃발을 찾으세요 — 보이지 않으면 다른 장소를 찾으세요.</Ko>
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="tel:000" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sunset-ink hover:bg-sunset-light text-white text-sm font-medium transition-colors">
              <En translated>000 — Emergency</En>
              <Ja>{"000 \u2014 \u7dca\u6025"}</Ja>
              <Zh>{"000 \u2014 \u7d27\u6025"}</Zh>
              <Ko>{"000 \u2014 \uc751\uae09"}</Ko>
            </a>
            <a href="https://beachsafe.org.au" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-white text-sm font-medium border border-stone-700 transition-colors">Beachsafe ↗</a>
            <a href="https://www.surflifesaving.com.au" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-white text-sm font-medium border border-stone-700 transition-colors">Surf Life Saving ↗</a>
          </div>
        </section>
      </div>
    </div>
  );
}
