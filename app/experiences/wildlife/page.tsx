// Server component — practical guide to seeing Australian wildlife.
// Bilingual EN/KO, editorial style.

import PageHero from "@/components/PageHero";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { pageMeta } from "@/lib/page-meta";
import LocaleLink from "@/components/LocaleLink";
import { En, Ja, Ko, Zh } from "@/components/LangBlocks";
import { pickLocale } from "@/lib/locale";
import EditorialSection, {
  type EditorialSectionData,
} from "@/components/EditorialSection";
import {
  MapPin,
  Phone,
  DollarSign,
  ShieldCheck,
  AlertTriangle,
  Mountain,
  Tree,
  Koala,
  Kangaroo,
  Sunrise,
  Heart,
} from "@/components/Icons";
import { seoFor, withSeo } from "@/lib/seo";

type WildlifeSection = Omit<EditorialSectionData, "items"> & {
  items: Array<{ label: string; koLabel?: string; jaLabel?: string; zhLabel?: string; en: string; ko: string; ja?: string; zh?: string }>;
};

const sections: WildlifeSection[] = [
  {
    id: "taronga-zoo",
    iconKey: "Koala",
    accent: "sage",
    title: "Taronga Zoo Sydney",
    koTitle: "타롱가 동물원",
    jaTitle: "\u30bf\u30ed\u30f3\u30ac\u52d5\u7269\u5712",
    zhTitle: "\u5854\u9f99\u52a0\u52a8\u7269\u56ed",
    desc: "World-class zoo with harbour views — a ferry ride from the city",
    koDesc: "항구 전망의 세계적 동물원 — 시티에서 페리로 이동",
    jaDesc: "\u30cf\u30fc\u30d0\u30fc\u3092\u671b\u3080\u4e16\u754c\u30af\u30e9\u30b9\u306e\u52d5\u7269\u5712 \u2014 \u5e02\u5185\u304b\u3089\u30d5\u30a7\u30ea\u30fc\u3067",
    zhDesc: "\u5750\u62e5\u6d77\u6e2f\u7f8e\u666f\u7684\u4e16\u754c\u7ea7\u52a8\u7269\u56ed\u2014\u2014\u4ece\u5e02\u533a\u4e58\u6e21\u8f6e\u5373\u8fbe",
    items: [
      {
        label: "Getting there",
        jaLabel: "\u884c\u304d\u65b9",
        zhLabel: "\u5982\u4f55\u524d\u5f80",
        koLabel: "\uac00\ub294 \ubc29\ubc95",
        en: "Take the F2 ferry from Circular Quay to Taronga Zoo ($7 AUD–8 Opal, 12 min). The ferry itself is one of the best harbour experiences — you'll sail past the Opera House and under the Harbour Bridge. A zoo entry ticket includes the Sky Safari cable car from the wharf up to the main entrance.", ja: "サーキュラー・キーから F2 フェリーに乗ってタロンガ動物園へ（$7 AUD〜8 Opal、12 分）。フェリー自体が最高のハーバー体験のひとつです — オペラハウスの横を通り、ハーバーブリッジの下をくぐります。動物園の入場券には、船着き場から正面入口までのスカイ・サファリ・ケーブルカーが含まれています。", zh: "从环形码头乘坐 F2 渡轮到塔龙加动物园（$7 AUD–8 Opal，12 分钟）。渡轮本身就是最棒的港湾体验之一 — 你会经过歌剧院，并从海港大桥下方穿过。动物园门票包含从码头到正门的天空 Safari 缆车。",
        ko: "서큘러 키에서 F2 페리를 타고 타롱가 동물원까지 ($7 AUD–8 오팔, 12분). 페리 자체가 최고의 하버 경험 중 하나 — 오페라 하우스를 지나 하버 브리지 아래로 항해합니다. 동물원 입장권에는 선착장에서 정문까지 가는 스카이 사파리 케이블카가 포함됩니다.",
      },
      {
        label: "Entry & hours",
        jaLabel: "\u5165\u5834\u6599\u3068\u55b6\u696d\u6642\u9593",
        zhLabel: "\u95e8\u7968\u4e0e\u5f00\u653e\u65f6\u95f4",
        koLabel: "\uc785\uc7a5\ub8cc & \uc6b4\uc601\uc2dc\uac04",
        en: "Adult tickets ~$50 AUD online (cheaper than the gate). Open 9:30am–4:30pm daily. The zoo is on a steep hillside — wear comfortable shoes. The Sky Safari cable car saves you the uphill walk, but you can also take the free shuttle bus from the wharf.", ja: "大人のチケットはオンラインで約 $50 AUD（窓口より安い）。毎日 9:30am〜4:30pm 開園。動物園は急な丘の上にあります — 履きやすい靴を。スカイ・サファリ・ケーブルカーを使えば上り坂を避けられますが、船着き場から無料のシャトルバスも出ています。", zh: "成人票在网上约 $50 AUD（比现场售票处便宜）。每天 9:30am–4:30pm 开放。动物园坐落在陡峭的山坡上 — 请穿舒适的鞋。天空 Safari 缆车能让你免去上坡的步行，也可以从码头乘坐免费接驳巴士。",
        ko: "성인 온라인 티켓 약 $50 AUD (현장보다 저렴). 매일 9:30am–4:30pm 운영. 경사진 언덕에 위치 — 편한 신발을 신으세요. 스카이 사파리 케이블카로 오르막을 피할 수 있지만, 선착장에서 무료 셔틀버스도 있습니다.",
      },
      {
        label: "Bird show (must-see)",
        jaLabel: "\u30d0\u30fc\u30c9\u30b7\u30e7\u30fc\uff08\u5fc5\u898b\uff09",
        zhLabel: "\u9e1f\u7c7b\u8868\u6f14\uff08\u5fc5\u770b\uff09",
        koLabel: "\uc870\ub958 \uc1fc (\uaf2d \ubd10\uc57c \ud568)",
        en: "The Free Flight Bird Show runs at 12:00pm and 3:00pm daily in the amphitheatre. Eagles, owls, and rainbow lorikeets fly directly over the audience — you'll feel the wind from their wings. Arrive 10 minutes early for a good seat. The show is included in your entry fee.", ja: "フリー・フライト・バードショーは毎日 12:00pm と 3:00pm に野外円形劇場で行われます。ワシ、フクロウ、コセイインコが観客のすぐ頭上を飛びます — 翼が起こす風を感じられます。良い席を取るなら 10 分前に到着しましょう。ショーは入場料に含まれています。", zh: "自由飞行鸟类表演每天 12:00pm 和 3:00pm 在露天剧场举行。老鹰、猫头鹰和虹彩吸蜜鹦鹉会直接从观众头顶飞过 — 你能感受到它们翅膀带起的风。提前 10 分钟到场占个好位置。表演包含在门票内。",
        ko: "Free Flight Bird Show는 매일 12:00pm과 3:00pm에 야외 원형극장에서 진행됩니다. 독수리, 올빼미, 무지개 잉꼬가 관객 머리 위로 직접 날아듭니다 — 날개 바람을 느낄 수 있습니다. 좋은 자리를 위해 10분 일찍 도착하세요. 입장료에 포함되어 있습니다.",
      },
      {
        label: "Koala encounters",
        jaLabel: "\u30b3\u30a2\u30e9\u3068\u306e\u3075\u308c\u3042\u3044",
        zhLabel: "\u8003\u62c9\u8fd1\u8ddd\u79bb\u63a5\u89e6",
        koLabel: "\ucf54\uc54c\ub77c \uccb4\ud5d8",
        en: "Taronga has a dedicated koala exhibit. You can't hold koalas here (that's not allowed in NSW), but you can get remarkably close. The best time to see them active is early morning or late afternoon — they sleep about 20 hours a day.", ja: "タロンガには専用のコアラ展示があります。ここではコアラを抱くことはできません（NSW では許可されていません）が、驚くほど近くで見られます。動いている姿を見るのに最適なのは早朝か夕方遅く — 彼らは 1 日約 20 時間眠ります。", zh: "塔龙加有专门的考拉展区。这里不能抱考拉（新南威尔士州不允许），但可以靠得非常近。看它们活动的最佳时间是清晨或傍晚 — 它们一天大约睡 20 个小时。",
        ko: "타롱가에는 전용 코알라 전시관이 있습니다. 여기서 코알라를 안을 수는 없지만(NSW에서는 허용되지 않음), 상당히 가까이 갈 수 있습니다. 활동적인 모습을 보려면 이른 아침이나 늦은 오후가 최적 — 하루 약 20시간을 잡니다.",
      },
      {
        label: "Best for",
        jaLabel: "\u3053\u3093\u306a\u4eba\u306b\u304a\u3059\u3059\u3081",
        zhLabel: "\u9002\u5408\u4eba\u7fa4",
        koLabel: "\uc774\ub7f0 \ubd84\uaed8 \ucd94\ucc9c",
        en: "Families, couples, and anyone who wants a full-day outing. Combine the zoo with a sunset ferry back to Circular Quay for one of Sydney's best value days out (~$70 AUD per person including ferry and entry).", ja: "家族連れ、カップル、そして一日たっぷりお出かけしたいすべての方に。動物園を楽しんだ後、夕日の中のフェリーでサーキュラー・キーへ戻るコースは、シドニーで最もコスパの良い一日の過ごし方のひとつです（フェリーと入場料込みで 1 人約 $70 AUD）。", zh: "适合家庭、情侣以及任何想玩上一整天的人。游览动物园后，再乘日落渡轮返回环形码头，是悉尼性价比最高的出行方式之一（含渡轮和门票每人约 $70 AUD）。",
        ko: "가족, 커플, 그리고 하루 종일 나들이를 원하는 모든 분. 동물원 관람 후 일몰 페리로 서큘러 키로 돌아오는 코스는 시드니 최고의 가성비 당일치기 중 하나 (페리 & 입장권 포함 1인 약 $70 AUD).",
      },
    ],
  },
  {
    id: "koala-park",
    iconKey: "Tree",
    accent: "sage",
    title: "Koala Park Sanctuary",
    koTitle: "코알라 파크 생츄어리",
    jaTitle: "Koala Park \u4fdd\u8b77\u533a",
    zhTitle: "Koala Park\u4fdd\u62a4\u533a",
    desc: "Intimate native wildlife park — the most affordable koala experience",
    koDesc: "아늑한 호주 야생동물 공원 — 가장 저렴한 코알라 체험",
    jaDesc: "\u3053\u3062\u3093\u307e\u308a\u3068\u3057\u305f\u5728\u6765\u91ce\u751f\u52d5\u7269\u516c\u5712 \u2014 \u6700\u3082\u624b\u9803\u306a\u30b3\u30a2\u30e9\u4f53\u9a13",
    zhDesc: "\u4eb2\u5bc6\u7684\u672c\u571f\u91ce\u751f\u52a8\u7269\u56ed\u2014\u2014\u6700\u5b9e\u60e0\u7684\u8003\u62c9\u4f53\u9a8c",
    items: [
      {
        label: "Entry & hours",
        jaLabel: "\u5165\u5834\u6599\u3068\u55b6\u696d\u6642\u9593",
        zhLabel: "\u95e8\u7968\u4e0e\u5f00\u653e\u65f6\u95f4",
        koLabel: "\uc785\uc7a5\ub8cc & \uc6b4\uc601\uc2dc\uac04",
        en: "Adult entry ~$30 AUD — the most affordable dedicated koala sanctuary near Sydney. Open 9:00am–5:00pm daily. Located in Pennant Hills, about 40 minutes from the CBD by car. Much quieter and less crowded than Taronga or Featherdale.", ja: "大人入場料約 $30 AUD — シドニー近郊で最も手頃なコアラ専門の保護区。毎日 9:00am〜5:00pm 開園。Pennant Hills にあり、CBD から車で約 40 分。タロンガやフェザーデールよりずっと静かで混雑していません。", zh: "成人门票约 $30 AUD — 悉尼附近最实惠的考拉专门保护区。每天 9:00am–5:00pm 开放。位于 Pennant Hills，距市中心车程约 40 分钟。比塔龙加或 Featherdale 安静得多，也没那么拥挤。",
        ko: "성인 약 $30 AUD — 시드니 근교에서 가장 저렴한 코알라 전문 보호구역. 매일 9:00am–5:00pm 운영. Pennant Hills에 위치, CBD에서 차로 약 40분. 타롱가나 페더데일보다 훨씬 조용하고 붐비지 않습니다.",
      },
      {
        label: "Getting there",
        jaLabel: "\u884c\u304d\u65b9",
        zhLabel: "\u5982\u4f55\u524d\u5f80",
        koLabel: "\uac00\ub294 \ubc29\ubc95",
        en: "Drive (free parking available) or take a train from Central to Pennant Hills station (~35 min, ~$5 AUD Opal), then a 10-minute taxi or Uber. Buses run hourly from the station — check the Transport NSW app for route 651 or 632.", ja: "車（無料駐車場あり）か、セントラルから Pennant Hills 駅まで電車（約 35 分、約 $5 AUD Opal）、その後タクシーか Uber で 10 分。駅からは 651 番か 632 番のバスが 1 時間に 1 本運行しています — Transport NSW アプリで確認しましょう。", zh: "自驾（有免费停车）或从中央车站乘火车到 Pennant Hills 站（约 35 分钟，约 $5 AUD Opal），再打车或坐 Uber 约 10 分钟。从车站出发的 651 路或 632 路巴士每小时一班 — 请查看 Transport NSW 应用。",
        ko: "자동차 이용 (무료 주차 가능) 또는 센트럴에서 Pennant Hills 역까지 기차 (~35분, ~$5 AUD 오팔), 이후 택시나 Uber로 10분. 역에서 651번 또는 632번 버스가 시간당 1회 운행 — Transport NSW 앱 확인.",
      },
      {
        label: "Koala experience",
        jaLabel: "\u30b3\u30a2\u30e9\u4f53\u9a13",
        zhLabel: "\u8003\u62c9\u4f53\u9a8c",
        koLabel: "\ucf54\uc54c\ub77c \uccb4\ud5d8",
        en: "Koala Park has one of the largest koala colonies in NSW. You can walk through the eucalyptus groves and see koalas at eye level. The park also has kangaroos, wombats, dingoes, and emus. Educational talks run throughout the day — check the board at the entrance.", ja: "Koala Park は NSW で最大級のコアラのコロニーのひとつを抱えています。ユーカリの林を歩きながら、目の高さでコアラを見ることができます。カンガルー、ウォンバット、ディンゴ、エミューもいます。教育トークは一日中行われています — 入口の掲示板をチェックしましょう。", zh: "Koala Park 拥有新南威尔士州最大的考拉群落之一。你可以穿过桉树林，与考拉平视。园内还有袋鼠、袋熊、澳洲野狗和鸸鹋。全天都有科普讲解 — 请查看入口处的告示板。",
        ko: "Koala Park은 NSW에서 가장 큰 코알라 군집 중 하나를 보유합니다. 유칼립투스 숲을 걸으며 눈높이에서 코알라를 볼 수 있습니다. 캥거루, 웜뱃, 딩고, 에뮤도 있습니다. 교육 토크는 하루 종일 진행 — 입구 게시판 확인.",
      },
      {
        label: "Best for",
        jaLabel: "\u3053\u3093\u306a\u4eba\u306b\u304a\u3059\u3059\u3081",
        zhLabel: "\u9002\u5408\u4eba\u7fa4",
        koLabel: "\uc774\ub7f0 \ubd84\uaed8 \ucd94\ucc9c",
        en: "Budget travellers and wildlife enthusiasts who want a focused, uncrowded koala experience. Great for photography — fewer people means better photo opportunities.", ja: "コアラをじっくり、混雑なしで体験したい予算重視の旅行者や動物好きに。写真撮影にも最適 — 人が少ない分、良い写真が撮れます。", zh: "适合想要专注、不拥挤地看考拉的精打细算的旅行者和野生动物爱好者。也很适合拍照 — 人少意味着更好的拍照机会。",
        ko: "예산 여행객과 한적한 코알라 체험을 원하는 야생동물 애호가. 사진 찍기에 좋음 — 사람이 적어 더 좋은 사진 기회.",
      },
    ],
  },
  {
    id: "featherdale",
    iconKey: "Kangaroo",
    accent: "sage",
    title: "Featherdale Wildlife Park",
    koTitle: "페더데일 와일드라이프 파크",
    jaTitle: "\u30d5\u30a7\u30b6\u30fc\u30c7\u30fc\u30eb\u91ce\u751f\u52d5\u7269\u516c\u5712",
    zhTitle: "Featherdale\u91ce\u751f\u52a8\u7269\u56ed",
    desc: "The best place to hand-feed kangaroos — just west of Sydney",
    koDesc: "캥거루 손먹이 주기에 최고의 장소 — 시드니 서쪽",
    jaDesc: "\u30ab\u30f3\u30ac\u30eb\u30fc\u306b\u624b\u304b\u3089\u990c\u3092\u3084\u308b\u306e\u306b\u6700\u9069\u306a\u5834\u6240 \u2014 \u30b7\u30c9\u30cb\u30fc\u306e\u3059\u3050\u897f",
    zhDesc: "\u4eb2\u624b\u5582\u888b\u9f20\u7684\u6700\u4f73\u53bb\u5904\u2014\u2014\u5c31\u5728\u6089\u5c3c\u4ee5\u897f",
    items: [
      {
        label: "Entry & hours",
        jaLabel: "\u5165\u5834\u6599\u3068\u55b6\u696d\u6642\u9593",
        zhLabel: "\u95e8\u7968\u4e0e\u5f00\u653e\u65f6\u95f4",
        koLabel: "\uc785\uc7a5\ub8cc & \uc6b4\uc601\uc2dc\uac04",
        en: "Adult tickets ~$40 AUD. Open 9:00am–5:00pm daily. Located in Doonside, about 45 minutes from the CBD by car. Featherdale is famous for its walk-through kangaroo enclosure where you can buy a bag of kangaroo feed ($2 AUD) and feed them by hand.", ja: "大人チケット約 $40 AUD。毎日 9:00am〜5:00pm 開園。Doonside にあり、CBD から車で約 45 分。フェザーデールは、カンガルーの囲いの中を歩きながら、カンガルーの餌の袋（$2 AUD）を買って手から餌をあげられることで有名です。", zh: "成人票约 $40 AUD。每天 9:00am–5:00pm 开放。位于 Doonside，距市中心车程约 45 分钟。Featherdale 以可以走进袋鼠围栏、买一袋袋鼠饲料（$2 AUD）亲手喂食而闻名。",
        ko: "성인 약 $40 AUD. 매일 9:00am–5:00pm 운영. Doonside에 위치, CBD에서 차로 약 45분. 페더데일은 캥거루 우리를 걸으며 캥거루 사료 봉지($2 AUD)를 사서 손으로 먹이를 줄 수 있는 것으로 유명합니다.",
      },
      {
        label: "Getting there",
        jaLabel: "\u884c\u304d\u65b9",
        zhLabel: "\u5982\u4f55\u524d\u5f80",
        koLabel: "\uac00\ub294 \ubc29\ubc95",
        en: "Train from Central to Doonside station (~45 min, ~$6 AUD Opal), then a 5-minute taxi. By car: take the M4 motorway west, exit at Doonside Road. Free parking on-site. Consider combining Featherdale with a day trip to the Blue Mountains — they're on the same train line.", ja: "セントラルから Doonside 駅まで電車（約 45 分、約 $6 AUD Opal）、その後タクシーで 5 分。車の場合：M4 高速道路を西へ、Doonside Road で降ります。敷地内に無料駐車場あり。フェザーデールとブルー・マウンテンズの日帰り旅行を組み合わせるのもおすすめ — 同じ電車の路線沿いにあります。", zh: "从中央车站乘火车到 Doonside 站（约 45 分钟，约 $6 AUD Opal），再打车 5 分钟。自驾：走 M4 高速公路向西，从 Doonside Road 出口下。园区内有免费停车。可以考虑把 Featherdale 和蓝山一日游结合起来 — 它们在同一条火车线路上。",
        ko: "센트럴에서 Doonside 역까지 기차 (~45분, ~$6 AUD 오팔), 이후 택시 5분. 자동차: M4 고속도로 서쪽, Doonside Road 출구. 현장 무료 주차. 블루마운틴 당일 여행과 페더데일을 결합하는 것도 고려 — 같은 기차 노선상에 있습니다.",
      },
      {
        label: "Kangaroo feeding tips",
        jaLabel: "\u30ab\u30f3\u30ac\u30eb\u30fc\u306e\u990c\u3084\u308a\u30b3\u30c4",
        zhLabel: "\u5582\u888b\u9f20\u8d34\u58eb",
        koLabel: "\ucea5\uac70\ub8e8 \uba39\uc774 \uc8fc\uae30 \ud301",
        en: "The kangaroos are very gentle and used to people. Kneel down to their level and hold the feed pouch flat in your palm (not with your fingers pinched — they might nibble). They prefer to be approached slowly. No flash photography — it startles them. Wash hands after feeding.", ja: "カンガルーはとてもおとなしく、人に慣れています。しゃがんで彼らの目線に合わせ、餌の袋を手のひらに平らに置きましょう（指でつままないこと — かじられることがあります）。ゆっくり近づくのを好みます。フラッシュ撮影は禁止 — 驚かせてしまいます。餌をあげた後は手を洗いましょう。", zh: "袋鼠非常温顺，也习惯与人相处。蹲下到它们的高度，把饲料袋平放在手掌上（不要用手指捏着 — 它们可能会咬）。它们喜欢被慢慢地靠近。禁止使用闪光灯拍照 — 会吓到它们。喂完后要洗手。",
        ko: "캥거루는 매우 온순하고 사람에게 익숙합니다. 무릎을 굽혀 캥거루 높이에 맞추고 사료 주머니를 손바닥에 평평하게 올려주세요 (손가락으로 집지 마세요 — 깨물 수 있습니다). 천천히 다가가는 것을 선호합니다. 플래시 사진 금지 — 놀랄 수 있습니다. 먹이 준 후 손 씻기.",
      },
      {
        label: "What else is here",
        jaLabel: "\u307b\u304b\u306e\u898b\u3069\u3053\u308d",
        zhLabel: "\u8fd8\u6709\u4ec0\u4e48",
        koLabel: "\uadf8 \uc678 \ubcfc\uac70\ub9ac",
        en: "Over 400 animals including koalas (photo opportunities available), wombats, Tasmanian devils, crocodiles, snakes, and native birds. The park is compact and very walkable — you can see everything in 2–3 hours. Indoor reptile house is worth a visit.", ja: "コアラ（写真撮影可）、ウォンバット、タスマニアデビル、ワニ、ヘビ、在来の鳥など 400 匹以上の動物がいます。園内はコンパクトで歩きやすい — 2〜3 時間ですべて見られます。屋内の爬虫類館も訪れる価値があります。", zh: "超过 400 只动物，包括考拉（可以拍照）、袋熊、塔斯马尼亚恶魔、鳄鱼、蛇和本土鸟类。园区紧凑，很好走 — 2–3 小时就能看完所有内容。室内的爬行动物馆值得一看。",
        ko: "코알라(사진 촬영 가능), 웜뱃, 태즈메이니아 데블, 악어, 뱀, 토종 조류 등 400마리 이상의 동물. 공원은 컴팩트하고 걷기 좋음 — 2–3시간이면 모두 관람 가능. 실내 파충류관도 방문할 만합니다.",
      },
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
    desc: "Australia's oldest national park — wild coastline, bushwalks & native animals",
    koDesc: "호주 최초의 국립공원 — 야생 해안선, 숲 산책 & 야생동물",
    jaDesc: "\u30aa\u30fc\u30b9\u30c8\u30e9\u30ea\u30a2\u6700\u53e4\u306e\u56fd\u7acb\u516c\u5712 \u2014 \u8352\u3005\u3057\u3044\u6d77\u5cb8\u7dda\u3001\u30d6\u30c3\u30b7\u30e5\u30a6\u30a9\u30fc\u30af\uff06\u5728\u6765\u52d5\u7269",
    zhDesc: "\u6fb3\u5927\u5229\u4e9a\u6700\u53e4\u8001\u7684\u56fd\u5bb6\u516c\u56ed\u2014\u2014\u539f\u59cb\u6d77\u5cb8\u7ebf\u3001\u4e1b\u6797\u6b65\u9053\u548c\u672c\u571f\u52a8\u7269",
    items: [
      {
        label: "Overview",
        jaLabel: "\u6982\u8981",
        zhLabel: "\u6982\u89c8",
        koLabel: "\uac1c\uc694",
        en: "Founded in 1879, the Royal National Park is the second-oldest national park in the world (after Yellowstone). Just an hour south of Sydney, it offers dramatic coastal cliffs, secluded beaches, eucalyptus forests, and abundant wildlife. Kangaroos, wallabies, lyrebirds, and echidnas are commonly spotted.", ja: "1879 年に設立されたロイヤル・ナショナル・パークは、世界で 2 番目に古い国立公園です（イエローストーンに次ぐ）。シドニーから南へわずか 1 時間で、劇的な海岸の崖、人里離れたビーチ、ユーカリの森、豊富な野生動物が楽しめます。カンガルー、ワラビー、コトドリ、ハリモグラがよく見られます。", zh: "皇家国家公园建于 1879 年，是世界上第二古老的国家公园（仅次于黄石公园）。距悉尼以南仅一小时，这里有壮观的海岸悬崖、幽静的海滩、桉树林和丰富的野生动物。袋鼠、小袋鼠、琴鸟和针鼹都很常见。",
        ko: "1879년 설립된 로열 내셔널 파크는 세계에서 두 번째로 오래된 국립공원(옐로스톤 다음). 시드니에서 남쪽으로 1시간, 드라마틱한 해안 절벽, 한적한 해변, 유칼립투스 숲, 풍부한 야생동물을 제공합니다. 캥거루, 왈라비, 거문고새, 가시두더지를 자주 볼 수 있습니다.",
      },
      {
        label: "Best walks",
        jaLabel: "\u304a\u3059\u3059\u3081\u306e\u30a6\u30a9\u30fc\u30ad\u30f3\u30b0",
        zhLabel: "\u6700\u4f73\u6b65\u9053",
        koLabel: "\ucd94\ucc9c \uc0b0\ucc45\ub85c",
        en: "The Coast Track (26 km, 2 days) is iconic — cliffs, whale views (May–Nov), and the Figure Eight Pools (check tides before visiting). The Bundeena Drive to Wedding Cake Rock is a shorter 3–4 km return walk. Wattamolla beach has a lagoon perfect for swimming. Check nationalparks.nsw.gov.au for track conditions.", ja: "コースト・トラック（26 km、2 日間）は象徴的です — 崖、クジラの観察（5〜11 月）、そして Figure Eight Pools（訪れる前に潮位を確認してください）。Bundeena Drive から Wedding Cake Rock までは、より短い 3〜4 km の往復ウォーキングです。Wattamolla ビーチには水泳にぴったりのラグーンがあります。トレイルの状況は nationalparks.nsw.gov.au で確認しましょう。", zh: "海岸步道（26 公里，2 天）非常经典 — 悬崖、赏鲸（5–11 月）和 Figure Eight Pools（前往前请查看潮汐）。从 Bundeena Drive 到 Wedding Cake Rock 是一段较短的 3–4 公里往返步道。Wattamolla 海滩有一个非常适合游泳的泻湖。请在 nationalparks.nsw.gov.au 查看步道状况。",
        ko: "Coast Track (26km, 2일)은 상징적 — 절벽, 고래 감상(5–11월), Figure Eight Pools (방문 전 조수 확인). Bundeena Drive에서 Wedding Cake Rock까지는 더 짧은 3–4km 왕복 산책로. Wattamolla 해변에는 수영에 완벽한 석호가 있습니다. nationalparks.nsw.gov.au에서 트레일 상태를 확인하세요.",
      },
      {
        label: "Entry & access",
        jaLabel: "\u5165\u5834\u3068\u30a2\u30af\u30bb\u30b9",
        zhLabel: "\u95e8\u7968\u4e0e\u901a\u884c",
        koLabel: "\uc785\uc7a5 & \uc811\uadfc",
        en: "Vehicle entry ~$12 AUD per day. Park gates open 7am–8:30pm (summer) or 7am–5:30pm (winter). Train to Cronulla then ferry to Bundeena is a popular car-free option. Bring water, sunscreen, and a hat — there's very little shade on the coastal track.", ja: "車両入場料は 1 日約 $12 AUD。公園のゲートは 7am〜8:30pm（夏）または 7am〜5:30pm（冬）に開きます。Cronulla まで電車で行き、そこからフェリーで Bundeena へ渡るのが人気の車なしの方法です。水、日焼け止め、帽子を持参しましょう — 海岸のトレイルには日陰がほとんどありません。", zh: "车辆入园费约每天 $12 AUD。公园大门开放时间为 7am–8:30pm（夏季）或 7am–5:30pm（冬季）。乘火车到 Cronulla，再换渡轮去 Bundeena，是热门的无车选择。请带上水、防晒霜和帽子 — 海岸步道上几乎没有阴凉处。",
        ko: "차량 입장료 1일 약 $12 AUD. 공원 개방 시간 오전 7시–오후 8시 30분(여름) 또는 오전 7시–오후 5시 30분(겨울). Cronulla까지 기차 후 Bundeena행 페리는 무차량 인기 옵션. 물, 선크림, 모자 필수 — 해안 트레일에 그늘이 거의 없습니다.",
      },
      {
        label: "Wildlife safety",
        jaLabel: "\u91ce\u751f\u52d5\u7269\u306e\u5b89\u5168",
        zhLabel: "\u91ce\u751f\u52a8\u7269\u5b89\u5168",
        koLabel: "\uc57c\uc0dd\ub3d9\ubb3c \uc548\uc804",
        en: "You will see wild animals here — keep your distance. Don't feed kangaroos (it's illegal and harmful to them). Snakes (including eastern browns and tiger snakes) are active in warm months. Watch where you step, stay on marked trails, and never reach into crevices.", ja: "ここでは野生動物が見られます — 距離を保ちましょう。カンガルーに餌を与えないでください（違法で、彼らに有害です）。ヘビ（イースタン・ブラウンやタイガー・スネークなど）は暖かい季節に活発です。足元に注意し、整備されたトレイルから外れず、岩の割れ目に手を入れないでください。", zh: "在这里你会看到野生动物 — 请保持距离。不要喂袋鼠（这是违法的，而且对它们有害）。蛇（包括东部拟眼镜蛇和虎蛇）在温暖的月份很活跃。注意脚下，待在标记好的步道上，绝不要把手伸进岩缝里。",
        ko: "여기서 야생동물을 볼 수 있습니다 — 거리를 유지하세요. 캥거루에게 먹이를 주지 마세요 (불법이며 해롭습니다). 뱀(이스턴 브라운, 타이거 스네이크 포함)은 따뜻한 계절에 활동합니다. 발밑을 조심하고, 지정된 트레일을 벗어나지 말고, 바위 틈에 손을 넣지 마세요.",
      },
    ],
  },
  {
    id: "kur-ring-gai",
    iconKey: "Tree",
    accent: "coast",
    title: "Ku-ring-gai Chase National Park",
    koTitle: "쿠링가이 체이스 국립공원",
    jaTitle: "\u30af\u30fb\u30ea\u30f3\u30b0\u30fb\u30ac\u30a4\u30fb\u30c1\u30a7\u30a4\u30b9\u56fd\u7acb\u516c\u5712",
    zhTitle: "Ku-ring-gai Chase\u56fd\u5bb6\u516c\u56ed",
    desc: "Ancient Aboriginal rock art, secluded beaches & bushland north of Sydney",
    koDesc: "고대 원주민 암각화, 한적한 해변 & 시드니 북쪽의 숲",
    jaDesc: "\u592a\u53e4\u306e\u30a2\u30dc\u30ea\u30b8\u30cb\u5ca9\u523b\u753b\u3001\u4eba\u91cc\u96e2\u308c\u305f\u30d3\u30fc\u30c1\uff06\u30b7\u30c9\u30cb\u30fc\u5317\u90e8\u306e\u30d6\u30c3\u30b7\u30e5\u30e9\u30f3\u30c9",
    zhDesc: "\u53e4\u8001\u7684\u571f\u8457\u5ca9\u523b\u3001\u5e7d\u9759\u6d77\u6ee9\u548c\u6089\u5c3c\u5317\u90e8\u7684\u4e1b\u6797",
    items: [
      {
        label: "Overview",
        jaLabel: "\u6982\u8981",
        zhLabel: "\u6982\u89c8",
        koLabel: "\uac1c\uc694",
        en: "Just 30 km north of the CBD, Ku-ring-gai Chase is one of NSW's most accessible national parks. It combines stunning Hawkesbury River scenery, over 1,000 recorded Aboriginal rock engravings and midden sites, and diverse wildlife. Wallabies at dusk are almost guaranteed at the Basin campground.", ja: "CBD から北へわずか 30 km、ク・リング・ガイ・チェイスは NSW で最も行きやすい国立公園のひとつです。見事なホークスベリー川の景色、1,000 を超える記録された先住民の岩刻画と貝塚、多様な野生動物が一体となっています。夕暮れ時のベイスン・キャンプ場ではワラビーがほぼ確実に見られます。", zh: "距市中心以北仅 30 公里，Ku-ring-gai Chase 是新南威尔士州最容易到达的国家公园之一。这里汇集了迷人的霍克斯伯里河风光、1000 多处有记录的原住民岩刻和贝丘遗址，以及多样的野生动物。黄昏时分在 The Basin 露营地几乎一定能看到小袋鼠。",
        ko: "CBD에서 북쪽으로 30km, 쿠링가이 체이스는 NSW에서 가장 접근성이 좋은 국립공원 중 하나입니다. 황홀한 호크스베리 강 풍경, 1,000개 이상의 기록된 원주민 암각화와 유적지, 다양한 야생동물이 어우러져 있습니다. 해질녘 베이슨 캠프장에서 왈라비를 거의 확실히 볼 수 있습니다.",
      },
      {
        label: "Must-do activities",
        jaLabel: "\u5fc5\u305a\u3057\u305f\u3044\u30a2\u30af\u30c6\u30a3\u30d3\u30c6\u30a3",
        zhLabel: "\u5fc5\u505a\u6d3b\u52a8",
        koLabel: "\uaf2d \ud574\ubcfc \ud65c\ub3d9",
        en: "Hire a kayak at Cottage Point or Bobbin Head and paddle through the river gorges. The Aboriginal rock engravings at West Head offer ancient kangaroo and fish carvings with panoramic views back to Sydney. The Resolute picnic area is beautiful for a quiet lunch. Bushwalking trails range from 1 km to 10 km.", ja: "Cottage Point か Bobbin Head でカヤックを借りて、川の峡谷を漕ぎましょう。West Head の先住民の岩刻画では、古代のカンガルーや魚の彫刻を、シドニーを望むパノラマとともに鑑賞できます。Resolute ピクニックエリアは静かなランチに美しい場所です。ブッシュウォーキングのトレイルは 1 km から 10 km までさまざまです。", zh: "在 Cottage Point 或 Bobbin Head 租一艘皮划艇，划过河谷。West Head 的原住民岩刻有古老的袋鼠和鱼形雕刻，还可以远眺悉尼的全景。Resolute 野餐区很适合安静地吃午餐。丛林步道从 1 公里到 10 公里不等。",
        ko: "Cottage Point나 Bobbin Head에서 카약을 빌려 강 협곡을 노젓는 체험. West Head의 원주민 암각화는 시드니의 파노라마 뷰와 함께 고대 캥거루와 물고기 조각을 감상할 수 있습니다. Resolute 피크닉 지역은 조용한 점심 식사에 아름답습니다. 부시워킹 트레일은 1km에서 10km까지 다양합니다.",
      },
      {
        label: "Entry & access",
        jaLabel: "\u5165\u5834\u3068\u30a2\u30af\u30bb\u30b9",
        zhLabel: "\u95e8\u7968\u4e0e\u901a\u884c",
        koLabel: "\uc785\uc7a5 & \uc811\uadfc",
        en: "Vehicle entry ~$12 AUD per day. Gates open 6am–7:30pm (summer), 6am–6pm (winter). By car: take the Pacific Highway north or the Mona Vale Road. Parking fills early on weekends — arrive before 9am. Limited public transport — consider a tour if you don't have a car.", ja: "車両入場料は 1 日約 $12 AUD。ゲートは 6am〜7:30pm（夏）、6am〜6pm（冬）に開きます。車の場合：パシフィック・ハイウェイを北へ、または Mona Vale Road を利用。週末は駐車場が早く満車になります — 午前 9 時前に到着しましょう。公共交通は限られています — 車がない場合はツアーを検討しましょう。", zh: "车辆入园费约每天 $12 AUD。大门开放时间为 6am–7:30pm（夏季）、6am–6pm（冬季）。自驾：走太平洋高速公路向北，或走 Mona Vale Road。周末停车场很早就满 — 请在上午 9 点前到达。公共交通有限 — 如果没有车，可以考虑参加旅游团。",
        ko: "차량 입장료 1일 약 $12 AUD. 개방 시간 오전 6시–오후 7시 30분(여름), 오전 6시–오후 6시(겨울). 자동차: Pacific Highway 북쪽 또는 Mona Vale Road 이용. 주말에는 주차장이 일찍 만석 — 오전 9시 전 도착. 대중교통 제한적 — 차가 없으면 투어를 고려하세요.",
      },
      {
        label: "Best time",
        jaLabel: "\u304a\u3059\u3059\u3081\u306e\u6642\u671f",
        zhLabel: "\u6700\u4f73\u65f6\u95f4",
        koLabel: "\ubc29\ubb38 \ucd5c\uc801\uae30",
        en: "Autumn (Mar–May) and spring (Sep–Nov) for mild weather and active wildlife. Summer is hot and humid with more snakes. Early morning or late afternoon are best for seeing kangaroos, wallabies, and goannas. Check the park's fire danger rating before visiting on hot days.", ja: "穏やかな気候と活発な野生動物なら秋（3〜5 月）と春（9〜11 月）。夏は暑く湿気が多く、ヘビも増えます。カンガルー、ワラビー、オオトカゲを見るなら早朝か夕方遅くが最適です。暑い日に訪れる前に、公園の火災危険度を確認しましょう。", zh: "秋季（3–5 月）和春季（9–11 月）天气温和，野生动物也更活跃。夏季炎热潮湿，蛇也更多。看袋鼠、小袋鼠和巨蜥最好在清晨或傍晚。炎热天气前往前，请查看公园的火灾危险等级。",
        ko: "가을(3–5월)과 봄(9–11월)이 온화한 날씨와 활동적인 야생동물에 최적. 여름은 덥고 습하며 뱀이 더 많습니다. 캥거루, 왈라비, 고아나를 보려면 이른 아침이나 늦은 오후가 가장 좋습니다. 더운 날 방문 전 공원의 화재 위험 등급을 확인하세요.",
      },
    ],
  },
  {
    id: "whale-watching",
    iconKey: "Dolphin",
    accent: "coast",
    title: "Whale watching",
    koTitle: "고래 관찰",
    jaTitle: "\u30db\u30a8\u30fc\u30eb\u30a6\u30a9\u30c3\u30c1\u30f3\u30b0",
    zhTitle: "\u89c2\u9cb8",
    desc: "Humpbacks run past Sydney from May to November \u2014 how to watch from a boat or the cliffs",
    koDesc: "혹등고래가 5월부터 11월까지 시드니 앞바다를 지납니다 — 배에서 또는 절벽에서 보는 법",
    jaDesc: "\u30b6\u30c8\u30a6\u30af\u30b8\u30e9\u306f5\u6708\u304b\u308911\u6708\u306b\u304b\u3051\u3066\u30b7\u30c9\u30cb\u30fc\u6c96\u3092\u901a\u308a\u307e\u3059 \u2014 \u8239\u304b\u3089\u3001\u307e\u305f\u306f\u5d16\u306e\u4e0a\u304b\u3089\u898b\u308b\u65b9\u6cd5",
    zhDesc: "\u5ea7\u5934\u9cb8\u5728 5 \u6708\u81f3 11 \u6708\u7ecf\u8fc7\u6089\u5c3c\u5916\u6d77\u2014\u2014\u5982\u4f55\u4e58\u8239\u6216\u4ece\u5d16\u4e0a\u89c2\u770b",
    items: [
      {
        label: "The season",
        jaLabel: "\u30b7\u30fc\u30ba\u30f3",
        zhLabel: "\u5b63\u8282",
        koLabel: "\uc2dc\uc98c",
        en: "Around 20,000 humpbacks migrate up the east coast each year, heading north to breed in Queensland waters from May and returning south with calves from September. Peak movement past Sydney is June to August northbound and late September to November southbound. Outside those months you will mostly be looking at water.",
        ja: "毎年およそ2万頭のザトウクジラが東海岸を北上し、5月からクイーンズランド沖で繁殖し、9月からは子ども連れで南下します。シドニー沖のピークは北行きが6〜8月、南行きが9月下旬〜11月です。それ以外の月はほぼ海を見ているだけになります。",
        zh: "每年约有 2 万头座头鲸沿东海岸北上，5 月起前往昆士兰海域繁殖，9 月起带着幼鲸南下。经过悉尼的高峰是 6–8 月北上、9 月下旬至 11 月南下。其他月份基本只能看海。",
        ko: "매년 약 2만 마리의 혹등고래가 동해안을 북상해 5월부터 퀸즐랜드 해역에서 번식하고 9월부터 새끼와 함께 남하합니다. 시드니 앞바다의 절정은 북상이 6–8월, 남하가 9월 말–11월입니다. 그 외 달에는 대부분 물만 보게 됩니다.",
      },
      {
        label: "Departures",
        jaLabel: "\u51fa\u822a\u5730",
        zhLabel: "\u51fa\u53d1\u6e2f",
        koLabel: "\ucd9c\ud56d\uc9c0",
        en: "Boats leave Circular Quay and Manly Wharf for three to four hour trips that run out past the heads. Adult fares sit around $100\u2013$130 AUD; morning departures usually meet calmer water. The run out to open ocean is part of the day \u2014 the harbour sail is often the prettiest bit.",
        ja: "船はサーキュラー・キーとマンリー・ワーフを出て、ヘッズの外まで3〜4時間の航海をします。大人料金は約$100〜$130 AUD、朝の便はたいてい海が穏やかです。外洋への航行も一日の一部 — ハーバーのセーリングが一番美しいこともよくあります。",
        zh: "船只从环形码头和 Manly 码头出发，开出海口进行三到四小时的航程。成人票价约 $100–$130 AUD；早班船通常遇到更平静的海面。驶向外海是行程的一部分——港内的航段往往是最美的部分。",
        ko: "배는 서큘러 키와 Manly 선착장에서 출항해 출구 밖까지 3–4시간 항해합니다. 성인 요금은 약 $100–$130 AUD, 아침 출항이 대개 더 잔잔한 물을 만납니다. 외해로 나가는 항해도 하루의 일부 — 하버 항해가 가장 아름다운 부분인 경우가 많습니다.",
      },
      {
        label: "Booking, without picking a brand",
        jaLabel: "\u4e88\u7d04\u306e\u30b3\u30c4\uff08\u4f1a\u793e\u3092\u6c7a\u3081\u305a\u306b\uff09",
        zhLabel: "\u4e0d\u9501\u5b9a\u5546\u5bb6\u7684\u8ba2\u7968\u5efa\u8bae",
        koLabel: "\ud2b9\uc815 \uc5c5\uccb4 \uc5c6\uc774 \uc608\uc57d\ud558\uae30",
        en: "Book directly with whichever operator suits your date rather than through a reseller, so cancellation terms stay in your hands. Look for Advanced Eco-certification, boats capped around 20 passengers, and a stated sighting guarantee \u2014 most operators offer a free return trip if nothing is seen. Read the seasickness and cancellation policy before paying, and take the earliest slot you can.",
        ja: "転売サイトではなく、その日に合う会社に直接予約しましょう。キャンセル条件を自分で握れます。Advanced Eco認証、乗客20人程度までの船、明記された遭遇保証（見られなければ無料再乗船が多い）を確認してください。支払う前に船酔いとキャンセル規定を読み、できるだけ早い便を取りましょう。",
        zh: "直接向适合你日期的船公司预订，而不是通过转售平台，这样取消条款掌握在自己手里。找有 Advanced Eco 认证、载客上限约 20 人、并写明“未见鲸免费再乘”的商家。付款前先读晕船与取消政策，并尽量订最早的班次。",
        ko: "재판매 사이트가 아니라 날짜에 맞는 업체에 직접 예약해 취소 조건을 직접 쥐세요. Advanced Eco 인증, 승객 20명 정도로 제한한 배, 명시된 목격 보장(못 보면 무료 재승선이 대부분)을 확인하세요. 결제 전 멀미와 취소 규정을 읽고 가능한 가장 이른 시간을 잡으세요.",
      },
      {
        label: "Jervis Bay",
        jaLabel: "\u30b8\u30e3\u30fc\u30d3\u30b9\u30fb\u30d9\u30a4",
        zhLabel: "\u6770\u7ef4\u65af\u6e7e",
        koLabel: "Jervis Bay",
        en: "Three hours south and worth the drive: the bay is deep, clear and sheltered, with humpbacks resting in it through the season and resident bottlenose dolphins year-round. Trips run about three hours from Huskisson for roughly $110 AUD. Whale season here is also the best time to see the white sand without the summer crowds.",
        ja: "南へ3時間、行く価値のある湾です。深く澄んで守られ、シーズン中はザトウクジラが休み、ハンドウイルカは一年中います。ハスキソンから約3時間のツアーが約$110 AUD。ここのクジラの季節は、夏の混雑なしに白い砂を見る最良の時期でもあります。",
        zh: "往南三小时，值得开这一趟：海湾深、清澈、有遮蔽，鲸季有座头鲸在其中休息，宽吻海豚全年栖息。从 Huskisson 出发的约三小时行程约 $110 AUD。这里的鲸季也是在没有夏季人潮时看白沙滩的最好时机。",
        ko: "남쪽으로 3시간, 운전할 가치가 있는 만입니다. 깊고 맑으며 가려져 있고 시즌에는 혹등고래가 쉬며 큰돌고래는 연중 서식합니다. Huskisson에서 약 3시간 투어가 약 $110 AUD. 이곳의 고래 시즌은 여름 인파 없이 흰 모래를 보는 최적기이기도 합니다.",
      },
      {
        label: "Port Stephens",
        jaLabel: "\u30dd\u30fc\u30c8\u30fb\u30b9\u30c6\u30a3\u30fc\u30d6\u30f3\u30b9",
        zhLabel: "\u53f2\u8482\u82ac\u65af\u6e2f",
        koLabel: "Port Stephens",
        en: "Two and a half hours north of Sydney, Nelson Bay is the departure point for a fleet that has run whale trips for decades. Fares start near $99 AUD for a three-hour morning trip. The same water holds a resident dolphin population, so a quiet day still has something to watch.",
        ja: "シドニーから北へ2時間半、ネルソン・ベイは何十年もクジラツアーを続ける船団の出航地です。3時間の朝便で約$99 AUDから。同じ海には定住のイルカがいるので、静かな日でも見るものがあります。",
        zh: "悉尼以北两个半小时，Nelson Bay 是几十年来一直经营观鲸船队的出发地。三小时早班船票价约 $99 AUD 起。同一片海域有常驻海豚，平淡的日子也仍有可看之物。",
        ko: "시드니에서 북쪽으로 2시간 반, Nelson Bay는 수십 년간 고래 투어를 운영해 온 선단의 출항지입니다. 3시간 아침 투어 요금이 약 $99 AUD부터입니다. 같은 바다에 상주 돌고래가 있어 조용한 날에도 볼거리가 있습니다.",
      },
      {
        label: "From the cliffs, free",
        jaLabel: "\u5d16\u306e\u4e0a\u304b\u3089\uff08\u7121\u6599\uff09",
        zhLabel: "\u4ece\u5d16\u4e0a\u770b\uff08\u514d\u8d39\uff09",
        koLabel: "\uc808\ubcbd\uc5d0\uc11c, \ubb34\ub8cc",
        en: "Cape Solander in Kamay Botany Bay National Park is Sydney's established land-watching point, with a viewing platform and volunteer counters through the season. Barrenjoey headland at Palm Beach and North Head at Manly also work on a calm day. Bring binoculars, arrive at first light, and give the cliff edges room.",
        ja: "カマイ・ボタニー湾国立公園のケープ・ソランダーはシドニーで定番の陸上観測点で、シーズン中は展望台とボランティアのカウンターがあります。パーム・ビーチのバレンジョイ岬やマンリーのノース・ヘッドも穏やかな日なら機能します。双眼鏡を持ち、夜明けに着き、崖の縁には余裕を。",
        zh: "Kamay Botany Bay 国家公园的 Cape Solander 是悉尼成熟的陆上观测点，鲸季设有观景台和志愿者计数员。棕榈滩的 Barrenjoey 岬和 Manly 的 North Head 在平静的日子也可行。带望远镜，天亮就到，别贴崖边太近。",
        ko: "Kamay Botany Bay 국립공원의 Cape Solander는 시드니의 확립된 육상 관찰 지점으로 시즌에는 전망대와 자원봉사 집계원이 있습니다. Palm Beach의 Barrenjoey 곶과 Manly의 North Head도 잔잔한 날에는 통합니다. 쌍안경을 챙기고 동트자마자 도착하며 절벽 끝은 여유를 두세요.",
      },
      {
        label: "Approach rules",
        jaLabel: "\u63a5\u8fd1\u30eb\u30fc\u30eb",
        zhLabel: "\u9760\u8fd1\u89c4\u5219",
        koLabel: "\uc811\uadfc \uaddc\uce59",
        en: "Boats must keep 100 metres from an adult whale and 300 metres if a calf is present; jetskis and kayaks have tighter limits. Never cut across a whale's path or chase one down. If a whale turns up beside the boat, the engine goes into neutral and everyone stays seated on the downhill side.",
        ja: "船は成体のクジラから100メートル、子どもがいれば300メートルを保たなければなりません。ジェットスキーとカヤックはさらに厳しい制限があります。クジラの進路を横切ったり追いかけたりしないこと。船のそばに現れたらエンジンをニュートラルにし、全員が低い側に座ったままにします。",
        zh: "船只须与成年鲸保持 100 米，有幼鲸时 300 米；摩托艇和皮划艇限制更严。绝不要横切鲸的路径或追赶。若鲸游到船边，挂空挡，所有人坐在低的一侧别起身。",
        ko: "배는 성체 고래에서 100m, 새끼가 있으면 300m를 유지해야 하며 제트스키와 카약은 더 엄격합니다. 고래의 진로를 가로지르거나 쫓지 마세요. 고래가 배 옆에 나타나면 기어를 중립에 두고 모두 낮은 쪽에 앉아 있어야 합니다.",
      },
    ],
  },
  {
    id: "darling-harbour-aquarium",
    iconKey: "Koala",
    accent: "sage",
    title: "WILD LIFE Sydney & SEA LIFE Aquarium",
    koTitle: "와일드 라이프 시드니 & 씨 라이프 아쿠아리움",
    jaTitle: "\u30ef\u30a4\u30eb\u30c9\u30e9\u30a4\u30d5\u30fb\u30b7\u30c9\u30cb\u30fc\u3068\u30b7\u30fc\u30e9\u30a4\u30d5\u6c34\u65cf\u9928",
    zhTitle: "WILD LIFE \u6089\u5c3c\u52a8\u7269\u56ed\u4e0e SEA LIFE \u6c34\u65cf\u9986",
    desc: "Two Darling Harbour attractions that fill a wet afternoon or a short city stop",
    koDesc: "비 오는 오후나 짧은 시내 일정을 채우는 달링 하버의 두 명소",
    jaDesc: "\u96e8\u306e\u5348\u5f8c\u3084\u77ed\u3044\u5e02\u5185\u6ede\u5728\u3092\u57cb\u3081\u308b\u30c0\u30fc\u30ea\u30f3\u30b0\u30fb\u30cf\u30fc\u30d0\u30fc\u306e\u4e8c\u3064\u306e\u65bd\u8a2d",
    zhDesc: "\u4e0b\u96e8\u7684\u4e0b\u5348\u6216\u77ed\u6682\u5e02\u533a\u505c\u7559\u65f6\uff0c\u8fbe\u4ee4\u6e2f\u7684\u8fd9\u4e24\u5904\u573a\u6240\u53ef\u4ee5\u586b\u6ee1\u65f6\u95f4",
    items: [
      {
        label: "WILD LIFE Sydney Zoo",
        jaLabel: "\u30ef\u30a4\u30eb\u30c9\u30e9\u30a4\u30d5\u30fb\u30b7\u30c9\u30cb\u30fc\u52d5\u7269\u5712",
        zhLabel: "WILD LIFE \u6089\u5c3c\u52a8\u7269\u56ed",
        koLabel: "WILD LIFE \uc2dc\ub4dc\ub2c8 \ub3d9\ubb3c\uc6d0",
        en: "Indoor and outdoor exhibits on Darling Harbour with koalas, kangaroos, a cassowary, reptiles and a nocturnal house. Adult tickets are about $46 AUD online, cheaper than the gate, and it takes two hours rather than a day. Open 10am\u20134pm; last entry an hour before close.",
        ja: "ダーリング・ハーバーの屋内・屋外展示で、コアラ、カンガルー、ヒクイドリ、爬虫類、夜行性動物館があります。大人はオンライン約$46 AUD（窓口より安い）、所要は一日ではなく2時間です。10am〜4pm、最終入場は閉園1時間前。",
        zh: "达令港的室内外展区，有考拉、袋鼠、食火鸡、爬行动物和夜行动物馆。成人网上票约 $46 AUD，比现场便宜，逛两小时而非一整天。10am–4pm 开放，闭园前一小时停止入场。",
        ko: "달링 하버의 실내외 전시로 코알라, 캥거루, 화식조, 파충류, 야행성 동물관이 있습니다. 성인 온라인 티켓은 약 $46 AUD로 현장보다 저렴하고 하루가 아닌 두 시간이면 됩니다. 오전 10시–오후 4시 운영, 입장 마감은 폐장 1시간 전.",
      },
      {
        label: "SEA LIFE Sydney Aquarium",
        jaLabel: "\u30b7\u30fc\u30e9\u30a4\u30d5\u30fb\u30b7\u30c9\u30cb\u30fc\u6c34\u65cf\u9928",
        zhLabel: "SEA LIFE \u6089\u5c3c\u6c34\u65cf\u9986",
        koLabel: "SEA LIFE \uc2dc\ub4dc\ub2c8 \uc544\ucfe0\uc544\ub9ac\uc6c0",
        en: "The aquarium next door has shark tunnels, a Great Barrier Reef exhibit, little penguins and the only dugongs on display in Australia. Adult tickets are about $46 AUD online. Open 10am\u20134pm. It is genuinely good for small children and for a hot or wet day when the beach is off.",
        ja: "隣の水族館にはサメのトンネル、グレート・バリア・リーフの展示、リトルペンギン、そしてオーストラリアで唯一展示されるジュゴンがいます。大人はオンライン約$46 AUD。10am〜4pm。小さな子どもに、そしてビーチが無理な暑い日や雨の日に本当に役立ちます。",
        zh: "隔壁的水族馆有鲨鱼隧道、大堡礁展区、小蓝企鹅，以及全澳唯一展出的儒艮。成人网上票约 $46 AUD。10am–4pm 开放。对小孩、以及去不了海滩的酷热或雨天确实有用。",
        ko: "옆 수족관에는 상어 터널, 그레이트 배리어 리프 전시, 리틀 펭귄, 그리고 호주에서 유일하게 전시되는 듀공이 있습니다. 성인 온라인 티켓은 약 $46 AUD. 오전 10시–오후 4시. 어린아이에게, 그리고 해변이 어려운 더위나 비 오는 날에 정말 유용합니다.",
      },
      {
        label: "Combo ticket",
        jaLabel: "\u5171\u901a\u30c1\u30b1\u30c3\u30c8",
        zhLabel: "\u8054\u7968",
        koLabel: "\ucf64\ubcf4 \ud2f0\ucf13",
        en: "A joint ticket for both attractions sells online for about $70 AUD, which saves roughly $22 against buying each. Buy online rather than at the desk, and go early \u2014 both places are busiest 11am to 2pm on weekends and school holidays.",
        ja: "両施設の共通チケットはオンライン約$70 AUDで、個別購入より約$22安い。窓口ではなくオンラインで買い、早く行きましょう — 週末と学校休暇の11am〜2pmが最も混みます。",
        zh: "两处联票网上约 $70 AUD，比分别购买省约 $22。网上买而非柜台买，并早点去——周末和学校假期的 11am–2pm 最挤。",
        ko: "두 곳 공동 티켓은 온라인 약 $70 AUD로 따로 사는 것보다 약 $22 저렴합니다. 카운터가 아닌 온라인으로 사고 일찍 가세요 — 주말과 방학의 오전 11시–오후 2시가 가장 붐빕니다.",
      },
      {
        label: "Koala photo",
        jaLabel: "\u30b3\u30a2\u30e9\u64ae\u5f71",
        zhLabel: "\u8003\u62c9\u5408\u5f71",
        koLabel: "\ucf54\uc54c\ub77c \uc0ac\uc9c4",
        en: "WILD LIFE runs paid koala photo sessions, around $25 AUD on top of entry \u2014 the only place in the city centre where you can stand beside one. NSW rules mean you cannot hold a koala here, but the keeper positions you and the animal, and prints are included. Book a slot at the desk on arrival.",
        ja: "ワイルドライフでは入場料に加えて約$25 AUDのコアラ撮影会があります — 市内中心部でそばに立てる唯一の場所です。NSWの規則で抱くことはできませんが、飼育員が位置を決め、プリントも込みです。到着時に窓口で枠を予約しましょう。",
        zh: "WILD LIFE 有付费考拉合影，门票外加约 $25 AUD——市中心唯一能站到考拉身边的地方。按新州规定不能抱，但饲养员会安排你和动物的位置，含照片冲印。到场时在柜台预约时段。",
        ko: "WILD LIFE는 입장료 외 약 $25 AUD의 유료 코알라 사진 세션을 운영합니다 — 도심에서 곁에 설 수 있는 유일한 곳입니다. NSW 규정상 안을 수는 없지만 사육사가 위치를 잡아 주고 인화물도 포함됩니다. 도착 시 카운터에서 시간을 예약하세요.",
      },
    ],
  },
  {
    id: "manly-penguins",
    iconKey: "Dolphin",
    accent: "coast",
    title: "Little penguins at Manly",
    koTitle: "맨리 리틀 펭귄",
    jaTitle: "\u30de\u30f3\u30ea\u30fc\u306e\u30ea\u30c8\u30eb\u30da\u30f3\u30ae\u30f3",
    zhTitle: "Manly \u7684\u5c0f\u84dd\u4f01\u9e45",
    desc: "A wild penguin colony a ferry ride from the city \u2014 free to watch, at dusk",
    koDesc: "페리로 갈 수 있는 야생 펭귄 군락 — 해질녘에 무료로 관찰",
    jaDesc: "\u30d5\u30a7\u30ea\u30fc\u3067\u884c\u3051\u308b\u91ce\u751f\u306e\u30da\u30f3\u30ae\u30f3\u30b3\u30ed\u30cb\u30fc \u2014 \u5915\u66ae\u308c\u306b\u7121\u6599\u3067\u89b3\u5bdf",
    zhDesc: "\u5750\u6e21\u8f6e\u5c31\u80fd\u5230\u7684\u91ce\u751f\u4f01\u9e45\u7fa4\u843d\u2014\u2014\u9ec4\u660f\u514d\u8d39\u89c2\u770b",
    items: [
      {
        label: "Where and when",
        jaLabel: "\u5834\u6240\u3068\u6642\u9593",
        zhLabel: "\u5730\u70b9\u4e0e\u65f6\u95f4",
        koLabel: "\uc7a5\uc18c\uc640 \uc2dc\uac04",
        en: "A small colony of little penguins nests in the rocks under Manly Wharf and around the old sandstone sea pool next door. They come ashore at last light, mostly between 6pm and 8pm depending on the season. Stand on the wharf deck or the fenced path and look down at the rocks \u2014 the birds are a metre or two below you.",
        ja: "リトルペンギンの小さなコロニーがマンリー・ワーフ下の岩と、隣の古い砂岩の海水プール周辺に営巣しています。日没後に、季節により主に6pm〜8pmに上がってきます。ワーフのデッキか柵のある道から岩を見下ろしてください — 鳥は1〜2メートル下です。",
        zh: "有一小群小蓝企鹅在 Manly 码头下的岩缝和旁边老旧砂岩泳池一带筑巢。它们在天色将暗时上岸，随季节多在 6pm–8pm 之间。站在码头甲板或围栏步道上往下看岩石——鸟就在脚下一两米。",
        ko: "리틀 펭귄 작은 군락이 Manly 선착장 아래 바위와 옆의 낡은 사암 해수풀 주변에 둥지를 틉니다. 해질녘, 계절에 따라 대개 오후 6시–8시에 물에서 올라옵니다. 선착장 갑판이나 울타리 길에서 아래 바위를 보세요 — 새는 1–2m 아래에 있습니다.",
      },
      {
        label: "Free, and volunteer-run",
        jaLabel: "\u7121\u6599\u30fb\u30dc\u30e9\u30f3\u30c6\u30a3\u30a2\u904b\u55b6",
        zhLabel: "\u514d\u8d39\uff0c\u7531\u5fd7\u613f\u8005\u7ef4\u62a4",
        koLabel: "\ubb34\ub8cc, \uc790\uc6d0\ubd09\uc0ac \uc6b4\uc601",
        en: "Watching is free and needs no booking. Volunteer penguin wardens set up a rope line most evenings through the season and will point the birds out through a scope \u2014 they are the reason the colony has survived the wharf crowds. A donation bucket covers the gear. If no wardens are present, keep the same distances yourself.",
        ja: "観察は無料で予約不要です。シーズン中はほとんどの夕方にボランティアのペンギン・ウォーデンがロープを張り、望遠鏡で鳥を指してくれます — コロニーがワーフの混雑を生き延びてきたのは彼らのおかげです。募金箱が機材費になります。ウォーデンがいない場合は同じ距離を自分で守ってください。",
        zh: "观看免费、无需预订。鲸季期间多数傍晚都有志愿“企鹅守护员”拉起绳索，并用单筒望远镜指给你看——这个群落能在码头的喧嚣中存活下来靠的就是他们。募捐桶用于添置器材。若没有守护员，就自己保持同样的距离。",
        ko: "관찰은 무료이고 예약이 필요 없습니다. 시즌에는 대부분의 저녁에 자원봉사 펭귄 관리인이 로프를 치고 망원경으로 새를 짚어 줍니다 — 군락이 선착장 인파 속에서 살아남은 이유입니다. 모금통이 장비 값을 냅니다. 관리인이 없으면 같은 거리를 직접 지키세요.",
      },
      {
        label: "Rules that matter",
        jaLabel: "\u5b88\u308b\u3079\u304d\u30eb\u30fc\u30eb",
        zhLabel: "\u5fc5\u987b\u9075\u5b88\u7684\u89c4\u5219",
        koLabel: "\uaf2d \uc9c0\ud0ac \uaddc\uce59",
        en: "No flash and no phone torches \u2014 one burst of white light can send a bird back into the water. Keep three metres back, stay behind the rope, and keep children quiet. Dogs are not allowed on the wharf deck after dusk. The colony is small and every disrupted landing costs the birds energy.",
        ja: "フラッシュもスマホのライトも禁止 — 一度の白光で鳥が海に戻ることがあります。3メートル下がり、ロープの内側にいて、子どもを静かにさせてください。日没後のワーフのデッキは犬禁止です。コロニーは小さく、上陸を妨げられるたびに鳥は体力を失います。",
        zh: "禁止闪光灯和手机手电——一束白光就可能把鸟赶回水里。退后三米，待在绳内，让孩子安静。日落后码头甲板不许带狗。群落很小，每一次被干扰的上岸都在消耗它们的体力。",
        ko: "플래시와 휴대폰 손전등 금지 — 흰 빛 한 번에 새가 물로 돌아갈 수 있습니다. 3m 뒤로 물러나 로프 안에 있고 아이를 조용히 시키세요. 해질녘 이후 선착장 갑판은 개 출입 금지입니다. 군락이 작고 상륙을 방해받을 때마다 새가 체력을 잃습니다.",
      },
      {
        label: "Getting there",
        jaLabel: "\u884c\u304d\u65b9",
        zhLabel: "\u5982\u4f55\u524d\u5f80",
        koLabel: "\uac00\ub294 \ubc29\ubc95",
        en: "The F1 ferry from Circular Quay to Manly takes 20 minutes and lands you twenty metres from the penguin rocks, so no car is needed. Arrive about half an hour before sunset, eat at one of the wharf restaurants afterwards, and take the ferry back under the lights.",
        ja: "サーキュラー・キーからマンリーへの F1 フェリーは20分で、ペンギンの岩から20メートルの地点に着くので車は不要です。日の入りの約30分前に着き、後はワーフのレストランで食事をして、灯りの下のフェリーで帰りましょう。",
        zh: "从环形码头到 Manly 的 F1 渡轮 20 分钟，下船离企鹅岩只有二十米，不需要开车。日落前约半小时到，之后在码头餐厅吃饭，再乘灯火中的渡轮回去。",
        ko: "서큘러 키에서 Manly까지 F1 페리는 20분이며 펭귄 바위에서 20m 지점에 내려주므로 차가 필요 없습니다. 일몰 약 30분 전에 도착해 이후 선착장 식당에서 식사하고 불 밝힌 페리로 돌아오세요.",
      },
    ],
  },
  {
    id: "reptile-park-symbio",
    iconKey: "Tree",
    accent: "sage",
    title: "Australian Reptile Park & Symbio",
    koTitle: "오스트레일리안 렙타일 파크 & 심비오",
    jaTitle: "\u30aa\u30fc\u30b9\u30c8\u30e9\u30ea\u30a2\u30f3\u30fb\u30ec\u30d7\u30bf\u30a4\u30eb\u30fb\u30d1\u30fc\u30af\u3068\u30b7\u30f3\u30d3\u30aa",
    zhTitle: "\u6fb3\u5927\u5229\u4e9a\u722c\u884c\u52a8\u7269\u516c\u56ed\u4e0e Symbio",
    desc: "Two wildlife parks north and south of the city, both with keeper talks through the day",
    koDesc: "도시 북쪽과 남쪽의 두 야생동물 공원, 둘 다 하루 종일 사육사 설명이 있습니다",
    jaDesc: "\u5e02\u306e\u5317\u3068\u5357\u306b\u3042\u308b\u4e8c\u3064\u306e\u91ce\u751f\u52d5\u7269\u516c\u5712\u3001\u3069\u3061\u3089\u3082\u4e00\u65e5\u3092\u901a\u3057\u3066\u98fc\u80b2\u54e1\u306e\u89e3\u8aac\u304c\u3042\u308a\u307e\u3059",
    zhDesc: "\u57ce\u5e02\u5357\u5317\u5404\u4e00\u5904\u91ce\u751f\u52a8\u7269\u56ed\uff0c\u4e24\u8005\u5168\u5929\u90fd\u6709\u9972\u517b\u5458\u8bb2\u89e3",
    items: [
      {
        label: "Australian Reptile Park",
        jaLabel: "\u30aa\u30fc\u30b9\u30c8\u30e9\u30ea\u30a2\u30f3\u30fb\u30ec\u30d7\u30bf\u30a4\u30eb\u30fb\u30d1\u30fc\u30af",
        zhLabel: "\u6fb3\u5927\u5229\u4e9a\u722c\u884c\u52a8\u7269\u516c\u56ed",
        koLabel: "\uc624\uc2a4\ud2b8\ub808\uc77c\ub9ac\uc548 \ub819\ud0c0\uc77c \ud30c\ud06c",
        en: "At Somersby on the Central Coast, about 55 minutes' drive north up the M1. Adult entry is around $45 AUD, open 9am\u20135pm. The park milks funnel-web spiders daily for the antivenom programme and runs a snake show and a crocodile feeding \u2014 the keeper talks are the reason to come, so time your visit around the board at the gate.",
        ja: "セントラル・コーストのサマズビー、M1 を北へ車で約55分。大人入場は約$45 AUD、9am〜5pm。毎日、抗毒素プログラムのためにシドニー・ファンネルウェブ・クモの採毒を行い、ヘビのショーとワニの餌やりもあります — 飼育員の解説が来る理由なので、入口の掲示に合わせて時間を組みましょう。",
        zh: "位于中央海岸的 Somersby，沿 M1 北行约 55 分钟车程。成人票约 $45 AUD，9am–5pm 开放。公园每天为抗毒血清项目采集漏斗网蜘蛛毒液，还有蛇类表演和鳄鱼喂食——饲养员讲解才是来的理由，请按门口告示安排时间。",
        ko: "센트럴 코스트의 Somersby, M1을 북쪽으로 차로 약 55분. 성인 입장 약 $45 AUD, 오전 9시–오후 5시. 매일 항독소 프로그램을 위해 시드니 깔때기거미의 독을 채취하고 뱀 쇼와 악어 먹이 주기가 있습니다 — 사육사 설명이 올 이유이니 입구 게시판에 맞춰 시간을 잡으세요.",
      },
      {
        label: "Symbio Wildlife Park",
        jaLabel: "\u30b7\u30f3\u30d3\u30aa\u91ce\u751f\u52d5\u7269\u516c\u5712",
        zhLabel: "Symbio \u91ce\u751f\u52a8\u7269\u56ed",
        koLabel: "\uc2ec\ube44\uc624 \uc57c\uc0dd\ub3d9\ubb3c \uacf5\uc6d0",
        en: "At Helensburgh, 50 minutes south off the M1, with kangaroo feeding, a farmyard, meerkats, reptiles and a small water play area. Adult entry is about $42 AUD, open 9:30am\u20135pm. Smaller and flatter than the Reptile Park and easier with young children; the kangaroo walk-through is the centrepiece.",
        ja: "ヘレンズバーグ、M1 を南へ50分。カンガルーの餌やり、ファームヤード、ミーアキャット、爬虫類、小さな水遊び場があります。大人入場約$42 AUD、9:30am〜5pm。レプタイル・パークより小さく平坦で小さな子ども連れに楽、カンガルーのwalk-throughが目玉です。",
        zh: "位于 Helensburgh，从 M1 南行 50 分钟，有袋鼠喂食、农场区、狐獴、爬行动物和小型戏水区。成人票约 $42 AUD，9:30am–5pm 开放。比爬行动物公园更小更平，带小孩更轻松；袋鼠步入区是核心项目。",
        ko: "Helensburgh, M1에서 남쪽으로 50분. 캥거루 먹이 주기, 농장 구역, 미어캣, 파충류, 작은 물놀이장이 있습니다. 성인 입장 약 $42 AUD, 오전 9시 30분–오후 5시. 렙타일 파크보다 작고 평평해 어린아이와 쉽고 캥거루 워크스루가 핵심입니다.",
      },
      {
        label: "Feeding etiquette",
        jaLabel: "\u990c\u3084\u308a\u306e\u30de\u30ca\u30fc",
        zhLabel: "\u5582\u98df\u793c\u4eea",
        koLabel: "\uba39\uc774 \uc8fc\uae30 \uc608\uc808",
        en: "Both parks sell feed at the gate for a couple of dollars. Hold the bag flat on an open palm, kneel to the animal's height and let it come to you. No snatching the bag back, no flash, and wash your hands at the taps afterwards. Kangaroos here are habituated but still kick if crowded.",
        ja: "どちらの園も入口で数ドルの餌を売っています。袋を開いた手のひらに平らに置き、動物の高さまでしゃがみ、来るに任せます。袋を引っ張らない、フラッシュなし、後で蛇口で手を洗うこと。ここのカンガルーは人に慣れていますが、囲まれれば蹴ります。",
        zh: "两处公园都在门口卖几块钱的饲料。把袋子平放在张开的手掌上，蹲到动物的高度，让它自己过来。不要往回拽袋子，不用闪光灯，之后到水龙头洗手。这里的袋鼠虽已习惯人，被围住仍会踢。",
        ko: "두 공원 모두 입구에서 몇 달러에 사료를 팝니다. 봉지를 편 손바닥에 평평하게 올리고 동물 높이까지 앉아 스스로 오게 하세요. 봉지를 당기지 말고 플래시 금지, 이후 수도꼭지에서 손을 씻으세요. 여기 캥거루는 사람에게 익숙하지만 둘러싸이면 여전히 걷어찹니다.",
      },
      {
        label: "Getting there without a car",
        jaLabel: "\u8eca\u306a\u3057\u3067\u884c\u304f",
        zhLabel: "\u4e0d\u5f00\u8f66\u600e\u4e48\u53bb",
        koLabel: "\ucc28 \uc5c6\uc774 \uac00\uae30",
        en: "Symbio is the easier one by train: T4 to Helensburgh, then a 25-minute walk or a short rideshare up the hill. The Reptile Park has no useful train link \u2014 take the Central Coast line to Gosford and a taxi, or book a coach transfer. Both are half-day trips, not add-ons to a city morning.",
        ja: "電車ならシンビオが楽です。T4 でヘレンズバーグ、そこから徒歩25分か短いライドシェアで坂を上がります。レプタイル・パークに使える電車はなく、セントラル・コースト線でゴスフォード、タクシー、またはバス送迎を予約します。どちらも半日コースで、市内の午前中の追加には向きません。",
        zh: "坐火车去 Symbio 更容易：T4 到 Helensburgh，再步行 25 分钟或短途网约车上坡。爬行动物公园没有可用铁路——坐中央海岸线到 Gosford 再打车，或预订大巴接送。两者都是半日行程，不适合塞进市区的上午。",
        ko: "기차로는 Symbio가 쉽습니다. T4로 Helensburgh, 이후 도보 25분이나 짧은 라이드셰어로 언덕을 오르세요. 렙타일 파크는 쓸 만한 철도가 없어 센트럴 코스트 선으로 Gosford까지 간 뒤 택시, 또는 버스 셔틀을 예약하세요. 둘 다 반나절 코스로 시내 오전에 덧붙이기엔 무리입니다.",
      },
    ],
  },
  {
    id: "botanic-garden-bats",
    iconKey: "Tree",
    accent: "sage",
    title: "Flying-foxes and Centennial Park",
    koTitle: "플라잉폭스와 센테니얼 파크",
    jaTitle: "\u30d5\u30e9\u30a4\u30f3\u30b0\u30d5\u30a9\u30c3\u30af\u30b9\u3068\u30bb\u30f3\u30c6\u30cb\u30a2\u30eb\u30fb\u30d1\u30fc\u30af",
    zhTitle: "\u679c\u8760\u4e0e\u767e\u5e74\u516c\u56ed",
    desc: "Free urban wildlife at dusk, ten minutes from the CBD",
    koDesc: "도심에서 10분, 해질녘의 무료 도시 야생동물",
    jaDesc: "CBD\u304b\u308910\u5206\u3001\u5915\u66ae\u308c\u306e\u7121\u6599\u306e\u90fd\u5e02\u91ce\u751f\u52d5\u7269",
    zhDesc: "\u8ddd\u5e02\u4e2d\u5fc3\u5341\u5206\u949f\uff0c\u9ec4\u660f\u65f6\u5206\u7684\u514d\u8d39\u57ce\u5e02\u91ce\u751f\u52a8\u7269",
    items: [
      {
        label: "The flying-fox camp",
        jaLabel: "\u30d5\u30e9\u30a4\u30f3\u30b0\u30d5\u30a9\u30c3\u30af\u30b9\u306e\u306d\u3050\u3089",
        zhLabel: "\u679c\u8760\u6816\u606f\u5730",
        koLabel: "\ud50c\ub77c\uc789\ud3ed\uc2a4 \uad70\ub77d",
        en: "Several hundred grey-headed flying foxes roost in the figs beside the Royal Botanic Garden's Farm Cove lawn \u2014 a listed camp inside the city's oldest garden. Entry is free. At dusk, from about half an hour before sunset, they leave in a noisy stream over Woolloomooloo. Stand on the lawn with the skyline behind you and watch them go.",
        ja: "数百頭のハイイロオオコウモリがロイヤル・ボタニック・ガーデンのファーム・コーヴ芝生脇のイチジクにねぐらを取っています — 市最古の庭園内の指定されたねぐらです。入園無料。日没の約30分前から、騒がしい流れになってウールルムールー上空へ去ります。芝生に立ち、背後に高層ビルを置いて見送りましょう。",
        zh: "数百只灰头狐蝠栖息在皇家植物园 Farm Cove 草坪旁的榕树上——这是这座城市最古老园林内一处受保护的栖息地。免费入园。天色将暗时（约日落前半小时），它们会吵吵嚷嚷地成串飞向 Woolloomooloo 上空。站在草坪上，把天际线留在身后，看它们飞走。",
        ko: "수백 마리의 회색머리플라잉폭스가 로열 보타닉 가든 Farm Cove 잔디 옆 무화과나무에 깃듭니다 — 도시에서 가장 오래된 정원 안의 지정 군락입니다. 무료 입장. 일몰 약 30분 전부터 시끄러운 흐름을 이뤄 Woolloomooloo 상공으로 떠납니다. 잔디에 서서 스카이라인을 등지고 그들이 떠나는 것을 보세요.",
      },
      {
        label: "Bats and people",
        jaLabel: "\u30b3\u30a6\u30e2\u30ea\u3068\u4eba",
        zhLabel: "\u679c\u8760\u4e0e\u4eba",
        koLabel: "\ubc15\uc950\uc640 \uc0ac\ub78c",
        en: "Grey-headed flying foxes carry Australian bat lyssavirus, so do not handle a grounded one \u2014 call WIRES. Do not stand directly under the roost when they are shifting, and wear a hat if you do. The camp smells strongly in the heat, which surprises people; it is also why the trees are so thick with birds.",
        ja: "ハイイロオオコウモリはオーストラリア蝙蝠リッサウイルスを持つため、落ちている個体は触らず WIRES に電話を。動き回る時はねぐらの真下に立たず、立つなら帽子を。暑いとねぐらは強く匂い、人が驚きます — 木があれほど鳥で埋まる理由でもあります。",
        zh: "灰头狐蝠携带澳洲蝙蝠狂犬病毒，落地的个体不要徒手抓——拨打 WIRES。它们换位时别站在栖息地正下方，站就戴帽子。天热时栖息地味道很重，会让人意外；这也正是树上鸟群如此密集的原因。",
        ko: "회색머리플라잉폭스는 호주 박쥐 리사바이러스를 지녀 땅에 떨어진 개체는 만지지 말고 WIRES에 전화하세요. 개체들이 자리를 옮길 때 군락 바로 아래에 서지 말고, 선다면 모자를 쓰세요. 더울 때 군락은 냄새가 강해 사람들이 놀랍니다 — 나무가 그렇게 새로 빽빽한 이유이기도 합니다.",
      },
      {
        label: "Centennial Park",
        jaLabel: "\u30bb\u30f3\u30c6\u30cb\u30a2\u30eb\u30fb\u30d1\u30fc\u30af",
        zhLabel: "\u767e\u5e74\u516c\u56ed",
        koLabel: "\uc13c\ud14c\ub2c8\uc5bc \ud30c\ud06c",
        en: "The next headland south has its own camp in the paperbarks at Lachlan Swamp, plus eels in the ponds, black swans, ibis and a big colony of grey-headed flying foxes that also flies out at dusk. Free, open 24 hours, bike hire at the gates. The swamp boardwalk is the quietest place to watch from.",
        ja: "南隣の岬にはラクラン湿地の紙皮樹に独自のねぐらがあり、池にはウナギ、黒鳥、トキ、そして夕暮れに飛び立つオオコウモリの大群もいます。無料、24時間開放、入口で自転車貸出。湿地の木道が最も静かな観察場所です。",
        zh: "南边下一个岬角的 Lachlan 沼泽白千层林里另有群落，池塘里有鳗鱼、黑天鹅、朱鹭，还有一大群同样在黄昏飞出的灰头狐蝠。免费，全天开放，门口有自行车出租。沼泽栈道是最安静的观看点。",
        ko: "남쪽 다음 곶의 Lachlan 습지 페이퍼바크에 별도 군락이 있고 연못에는 장어, 흑고니, 따오기, 그리고 해질녘에 함께 떠나는 큰 회색머리플라잉폭스 무리가 있습니다. 무료, 24시간 개방, 입구에 자전거 대여. 습지 나무 데크가 가장 조용한 관찰 지점입니다.",
      },
      {
        label: "Best time and light",
        jaLabel: "\u6700\u9069\u306a\u6642\u9593\u3068\u5149",
        zhLabel: "\u6700\u4f73\u65f6\u95f4\u4e0e\u5149\u7ebf",
        koLabel: "\ucd5c\uc801 \uc2dc\uac04\uacfc \ube5b",
        en: "Go in the last 40 minutes before sunset and stay until the stream thins out. Both camps are between the Opera House and Centennial Park, so they pair with an evening walk rather than a separate trip. Bring a light jacket and mosquito repellent, and leave the tripod at home \u2014 a phone camera in the afterglow is enough.",
        ja: "日の入り前の40分に行き、流れが細るまでいてください。どちらのねぐらもオペラハウスとセンテニアル・パークの間にあり、別行動ではなく夕方の散歩と組み合わせられます。薄手のジャケットと虫よけを持ち、三脚は置いていきましょう — 残光の中のスマホで十分です。",
        zh: "在日落前 40 分钟去，待到飞出的队伍稀疏为止。两处栖息地都在歌剧院与百年公园之间，可以和傍晚散步连着走，不必单独跑一趟。带薄外套和驱蚊液，三脚架留在家里——余晖里用手机拍就够了。",
        ko: "일몰 전 40분에 가서 흐름이 줄어들 때까지 머무르세요. 두 군락 모두 오페라 하우스와 센테니얼 파크 사이에 있어 따로 가지 않고 저녁 산책과 함께 할 수 있습니다. 얇은 재킷과 모기 기피제를 챙기고 삼각대는 두세요 — 잔광 속 휴대폰이면 충분합니다.",
      },
    ],
  },
];

const safetyItems = [
  {
    label: "Never feed or touch wild animals",
    jaLabel: "野生動物に餌をやったり触ったりしないでください",
    zhLabel: "不要喂食或触摸野生动物",
    koLabel: "야생동물에게 먹이를 주거나 만지지 마세요",
    en: "It's illegal in NSW to feed native animals without a licence. Human food harms them — kangaroos get 'lumpy jaw' from bread, birds develop nutritional deficiencies. It also makes them lose their natural fear of humans, leading to dangerous encounters. Observe quietly from a distance.", ja: "NSW では、許可なく在来の動物に餌を与えることは違法です。人間の食べ物は彼らに有害です — カンガルーはパンで「ランピー・ジョー」になり、鳥は栄養不足になります。また、人間に対する本能的な恐怖を失わせ、危険な遭遇につながります。遠くから静かに観察しましょう。", zh: "在新南威尔士州，未经许可喂食本土动物是违法的。人类的食物会伤害它们 — 袋鼠会因吃面包患上「肿块颌病」，鸟类会出现营养缺乏。这也会让它们失去对人类的本能恐惧，导致危险的遭遇。请从远处安静地观察。",
    ko: "NSW에서는 허가 없이 야생동물에게 먹이를 주는 것이 불법입니다. 사람 음식은 해롭습니다 — 캥거루는 빵으로 'lumpy jaw'에 걸리고, 새는 영양 결핍이 생깁니다. 또한 사람에 대한 본능적 두려움을 잃게 하여 위험한 조우로 이어집니다. 멀리서 조용히 관찰하세요.",
  },
  {
    label: "Snakes — back away slowly",
    jaLabel: "ヘビ — ゆっくり後退してください",
    zhLabel: "蛇类 — 缓慢后退",
    koLabel: "뱀 — 천천히 뒤로 물러나세요",
    en: "If you encounter a snake, stop moving, identify where it is, and slowly back away. Do not run — sudden movements can provoke a strike. Most Australian snakes are venomous but they will not chase you. They want to escape, not attack. Keep dogs on a lead in snake-prone areas. If bitten, call 000 immediately.", ja: "ヘビに遭遇したら、動きを止め、どこにいるかを確認し、ゆっくり後ずさりしましょう。走らないでください — 急な動きは攻撃を誘発することがあります。オーストラリアのヘビのほとんどは毒がありますが、追いかけてくることはありません。彼らは攻撃ではなく逃げたがっています。ヘビの多い地域では犬をリードにつなぎましょう。咬まれたらすぐに 000 に電話してください。", zh: "如果遇到蛇，请停下动作，确认它的位置，然后慢慢后退。不要跑 — 突然的动作可能引发攻击。澳大利亚的大多数蛇有毒，但它们不会追你。它们想逃跑，而不是攻击。在蛇多的地区，请给狗系上牵引绳。如果被咬，请立即拨打 000。",
    ko: "뱀을 만나면 움직임을 멈추고, 위치를 확인한 후 천천히 뒤로 물러나세요. 뛰지 마세요 — 갑작스러운 움직임이 공격을 유발할 수 있습니다. 대부분의 호주 뱀은 독이 있지만 쫓아오지 않습니다. 그들은 공격보다 도망을 원합니다. 뱀이 많은 지역에서는 개를 목줄에 매세요. 물렸다면 즉시 000에 전화하세요.",
  },
  {
    label: "Magpie swooping season (Aug–Oct)",
    jaLabel: "カササギ急降下シーズン（8月〜10月）",
    zhLabel: "喜鹊俯冲季节（8月至10月）",
    koLabel: "까치 급강하 시기 (8월–10월)",
    en: "Magpies build nests from August to October and will swoop to protect their young. They usually target cyclists and runners. Wear a broad-brimmed hat or sunglasses, and dismount your bike and walk through swoop zones. Most swooping areas are marked on community maps. Never harm a magpie — they're a protected species and the swooping stops once the chicks fledge.", ja: "カササギは 8 月から 10 月にかけて巣を作り、ヒナを守るために急襲してきます。標的にするのは主にサイクリストとランナーです。つばの広い帽子かサングラスを着用し、急襲ゾーンでは自転車を降りて歩きましょう。ほとんどの急襲エリアはコミュニティの地図に表示されています。カササギを決して傷つけないでください — 保護種であり、ヒナが巣立つと急襲は止まります。", zh: "喜鹊在 8 月到 10 月筑巢，会俯冲保护幼鸟。它们通常针对骑行者和跑步者。请戴宽檐帽或太阳镜，在俯冲区域下车推行。大多数俯冲区域都标在社区地图上。绝不要伤害喜鹊 — 它们是受保护的物种，幼鸟离巢后俯冲就会停止。",
    ko: "까치는 8월부터 10월까지 둥지를 짓고 새끼를 보호하기 위해 급습합니다. 주로 자전거 타는 사람과 달리는 사람을 대상으로 합니다. 챙이 넓은 모자나 선글라스를 착용하고, 급습 구역에서는 자전거에서 내려 걸으세요. 대부분의 급습 지역은 커뮤니티 지도에 표시됩니다. 까치를 해치지 마세요 — 보호종이며 새끼가 둥지를 떠나면 급습이 멈춥니다.",
  },
  {
    label: "WIRES — wildlife rescue",
    jaLabel: "WIRES — 野生動物レスキュー",
    zhLabel: "WIRES — 野生动物救助",
    koLabel: "WIRES — 야생동물 구조",
    en: "If you find an injured or orphaned native animal, call WIRES (NSW Wildlife Information, Rescue and Education Service) at 1300 094 737. They operate 365 days a year and have trained volunteers across the state. Don't attempt to rescue the animal yourself — keep pets away, note the location, and wait for a rescuer.", ja: "傷ついたり孤児になった在来の動物を見つけたら、WIRES（NSW 野生動物情報・救助・教育サービス）の 1300 094 737 に電話してください。年中無休 365 日運営され、州全域に訓練されたボランティアがいます。自分で動物を救助しようとしないでください — ペットを遠ざけ、場所を記録し、救助者を待ちましょう。", zh: "如果你发现受伤或成为孤儿的本土动物，请拨打 WIRES（新南威尔士州野生动物信息、救援与教育服务）电话 1300 094 737。他们全年 365 天运作，全州都有受过培训的志愿者。不要自己尝试救援动物 — 让宠物远离，记下位置，等待救援人员。",
    ko: "부상당하거나 고아가 된 야생동물을 발견하면 WIRES(NSW 야생동물 정보, 구조, 교육 서비스) 1300 094 737로 전화하세요. 연중 365일 운영되며 주 전역에 훈련된 자원봉사자가 있습니다. 직접 구조를 시도하지 마세요 — 반려동물을 멀리하고, 위치를 기록한 후 구조자를 기다리세요.",
  },
];

export async function generateMetadata(): Promise<Metadata> {
  // Per request, so the tab title and the search-result headline are in the reader's
  // language. The canonical and hreflang come from the root layout, which reads the same
  // header. `Metadata` is imported by every page that uses withSeo.
  const locale = ((await headers()).get("x-am-locale") ?? "en") as
    Parameters<typeof pageMeta>[1];
  return withSeo({

  ...seoFor("/experiences/wildlife", locale),
  title: pageMeta("/experiences/wildlife", locale).title,
  description: pageMeta("/experiences/wildlife", locale).description,
  },
  "/experiences/wildlife"
);
}


export default async function WildlifePage() {
  const locale = (((await headers()).get("x-am-locale") ?? "en") as Parameters<typeof pageMeta>[1]);
  return (
    <div className="bg-stone-50 dark:bg-darkbg min-h-screen">
      <PageHero image="/kangaroo.jpg" alt={pageMeta("/experiences/wildlife", locale).title}>
          <LocaleLink
            href="/destinations"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white text-xs uppercase tracking-[0.3em] mb-6 transition-colors"
          >
            ← <En translated>All destinations</En><Ja>すべての目的地</Ja><Zh>全部目的地</Zh>
            <Ko>전체 여행지</Ko>
          </LocaleLink>
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-sunset-ink mb-3">
            <En translated>Practical guide</En>
            <Ja>実用ガイド</Ja>
            <Zh>实用指南</Zh>
            <Ko>실전 가이드</Ko>
          </p>
          <h1 className="font-serif text-5xl md:text-7xl text-white leading-[0.95] mb-4">
            <En translated>Seeing Australian wildlife</En>
            <Ja>オーストラリアの野生動物を見る</Ja>
            <Zh>观赏澳大利亚野生动物</Zh>
            <Ko>호주 야생동물 가이드</Ko>
          </h1>
          <p className="text-white/80 text-lg max-w-2xl leading-relaxed">
            <En translated>
              Kangaroos, koalas, wombats, and whales — Australia&apos;s wildlife
              is unlike anywhere else on Earth. Here&apos;s how to see it
              safely and responsibly around Sydney.
            </En>
            <Ja>カンガルー、コアラ、ウォンバット、そしてクジラ — オーストラリアの野生動物
              は地球上のどこにもない存在です。シドニー周辺で安全に、そして責任を
              もって見る方法をご紹介します。</Ja>
            <Zh>袋鼠、考拉、袋熊和鲸鱼 — 澳大利亚的野生
              动物与地球上任何地方都不一样。以下是在悉尼周边如何安全而负责任地
              观赏它们的方法。</Zh>
            <Ko>
              캥거루, 코알라, 웜뱃, 고래 — 호주의 야생동물은 지구상 그 어느 곳과도
              다릅니다. 시드니 근교에서 안전하게 그리고 책임감 있게 만나는 방법을
              소개합니다.
            </Ko>
          </p>
      </PageHero>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        {/* Intro */}
        <section className="mb-12 reveal">
          <p className="font-serif text-xl md:text-2xl text-stone-800 dark:text-stone-200 leading-relaxed">
            <En translated>
              Australia split from the supercontinent Gondwana about 50 million
              years ago, and its wildlife evolved in near-total isolation.
              That&apos;s why you&apos;ll find marsupials (pouched mammals),
              monotremes (egg-laying mammals), and birds found nowhere else.
              Around Sydney alone, you can see kangaroos, koalas, wombats,
              echidnas, platypuses, and over 300 species of native birds. This
              guide covers the best places to see them — from world-class zoos
              to wild national parks — and, most importantly, how to stay safe
              and respect the animals.
            </En>
            <Ja>オーストラリアは約5千万年前に超大陸ゴンドワナから分離し、その野生
              動物はほぼ完全な孤立の中で進化しました。だからこそ、
              有袋類（袋を
              持つ哺乳類）、単孔類（卵を産む哺乳類）、そして他では見られない
              鳥たちがいるのです。シドニー周辺だけでも、カンガルー、コアラ、
              ウォンバット、ハリモグラ、カモノハシ、そして300種以上の在来鳥類を
              見ることができます。このガイドでは、世界クラスの動物園から
              手つかずの国立公園まで、それらを見るのに最適な場所と、
              何より安全を保ち動物を尊重する方法を紹介します。</Ja>
            <Zh>澳大利亚在大约5000万年前从超大陆冈瓦纳分离，其野生动
              物在几乎完全隔离的环境中演化。正因如此，
              你才能看到有袋类（带
              育儿袋的哺乳动物）、单孔类（卵生哺乳动物），以及别处找不到的
              鸟类。仅在悉尼周边，你就能看到袋鼠、考拉、袋熊、
              针鼹、鸭嘴兽以及300多种本土鸟类。本
              指南介绍观赏它们的最佳去处 — 从世界级动物园
              到原始的国家公园 — 以及最重要的，如何保持安全和
              尊重动物。</Zh>
            <Ko>
              호주는 약 5천만 년 전 곤드와나 초대륙에서 분리되었고, 그 후
              야생동물은 거의 완전한 고립 속에서 진화했습니다. 그래서 유대류(주머니
              포유류), 단공류(알을 낳는 포유류), 그리고 다른 곳에서는 찾아볼 수 없는
              새들을 만날 수 있습니다. 시드니 주변에서만 캥거루, 코알라, 웜뱃,
              가시두더지, 오리너구리, 300종 이상의 토종 조류를 볼 수 있습니다. 이
              가이드는 세계적 동물원에서 야생 국립공원까지 최고의 관찰 장소와,
              가장 중요하게는 안전하게 그리고 동물을 존중하는 방법을 알려드립니다.
            </Ko>
          </p>
        </section>

        {/* Zoo & wildlife park sections */}
        <div className="space-y-12">
          {/* Section intro label */}
          <div className="text-center mb-4 reveal">
            <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-sunset-ink mb-2">
              <En translated>Wildlife parks & zoos</En>
              <Ja>野生動物パーク＆動物園</Ja>
              <Zh>野生动物公园与动物园</Zh>
              <Ko>야생동물 공원 & 동물원</Ko>
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-stone-900 dark:text-stone-100">
              <En translated>Up close, but not too close</En>
              <Ja>近くで、でも近すぎず</Ja>
              <Zh>近距离，但别太近</Zh>
              <Ko>가까이, 하지만 너무 가깝지는 않게</Ko>
            </h2>
          </div>

          {sections.slice(0, 3).map((section, i) => (
            <EditorialSection key={section.id} data={section} index={i} />
          ))}

          {/* National parks section intro */}
          <div className="text-center mt-16 mb-4 reveal">
            <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-coast-ink mb-2">
              <En translated>Wild encounters</En>
              <Ja>野生との出会い</Ja>
              <Zh>邂逅野生动物</Zh>
              <Ko>야생에서의 만남</Ko>
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-stone-900 dark:text-stone-100">
              <En translated>Where animals roam free</En>
              <Ja>動物たちが自由に歩く場所</Ja>
              <Zh>动物自由漫步之地</Zh>
              <Ko>동물들이 자유롭게 사는 곳</Ko>
            </h2>
          </div>

          {sections.slice(3).map((section, i) => (
            <EditorialSection
              key={section.id}
              data={section}
              index={i + 3}
            />
          ))}
        </div>

        {/* Safety section — full-width, high-impact */}
        <section className="mt-16 reveal">
          <div className="rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/20 border border-amber-200/60 dark:border-amber-800/30 overflow-hidden">
            {/* Header */}
            <div className="p-6 md:p-8 bg-amber-900/90 dark:bg-amber-950/80 text-white">
              <div className="flex items-center gap-3 mb-2">
                <span className="shrink-0 w-10 h-10 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </span>
                <p className="text-[13px] font-medium uppercase tracking-[0.3em] text-amber-300">
                  <En translated>Wildlife safety — critical</En>
                  <Ja>野生動物の安全 — 重要</Ja>
                  <Zh>野生动物安全 — 至关重要</Zh>
                  <Ko>야생동물 안전 — 필수</Ko>
                </p>
              </div>
              <h2 className="font-serif text-2xl md:text-3xl mb-2 leading-tight">
                <En translated>Respect the wildlife, protect yourself</En>
                <Ja>野生動物を尊重し、自分を守る</Ja>
                <Zh>尊重野生动物，保护好自己</Zh>
                <Ko>야생동물을 존중하고, 자신을 보호하세요</Ko>
              </h2>
              <p className="text-amber-100/80 text-sm max-w-2xl leading-relaxed">
                <En translated>
                  Australia&apos;s animals are not tame — even the cute ones.
                  These rules will keep you, the animals, and the ecosystem
                  safe.
                </En>
                <Ja>オーストラリアの動物は飼いならされていません — かわいい動物でも
                  同じです。このルールがあなたと動物、そして生態系の
                  安全を守ります。</Ja>
                <Zh>澳大利亚的动物并不温顺 — 连可爱的那些也是。
                  这些规则能保障你、动物以及生态系统的
                  安全。</Zh>
                <Ko>
                  호주의 동물은 길들여지지 않았습니다 — 귀여운 동물들조차도요.
                  이 규칙은 여러분과 동물, 생태계를 안전하게 지켜줍니다.
                </Ko>
              </p>
            </div>

            {/* Safety items */}
            <div className="p-6 md:p-8 space-y-5">
              {safetyItems.map((item, i) => (
                <div
                  key={item.label}
                  className={`reveal reveal-delay-${(i % 5) + 1} flex items-start gap-4 p-4 rounded-xl bg-white/70 dark:bg-dark-surface/70 backdrop-blur-sm border border-amber-100/40 dark:border-amber-900/20`}
                >
                  <span className="shrink-0 w-8 h-8 rounded-lg bg-amber-500/10 dark:bg-amber-400/10 flex items-center justify-center mt-0.5">
                    <AlertTriangle className="w-4 h-4 text-amber-800 dark:text-amber-400" />
                  </span>
                  <div>
                    <p className="font-semibold text-sm text-stone-900 dark:text-stone-100 mb-1">
                      <En translated>{item.label}</En>
                      <Ja>{item.jaLabel ?? item.label}</Ja>
                      <Zh>{item.zhLabel ?? item.label}</Zh>
                      <Ko>{item.koLabel ?? item.label}</Ko>
                    </p>
                    <div className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                      <En translated>
                        <p>{item.en}</p>
                      </En>
                      <Ja><p>{pickLocale("ja", item)}</p></Ja>
                      <Zh><p>{pickLocale("zh", item)}</p></Zh>
                      <Ko>
                        <p>{item.ko}</p>
                      </Ko>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Emergency callout */}
            <div className="px-6 md:px-8 pb-6 md:pb-8">
              <div className="rounded-xl bg-white dark:bg-dark-surface border border-stone-200/60 dark:border-dark-border p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex items-center gap-3">
                  <span className="shrink-0 w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center">
                    <Heart className="w-5 h-5 text-red-600 dark:text-red-400" />
                  </span>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-500 mb-0.5">
                      <En translated>Emergency contact</En>
                      <Ja>緊急連絡先</Ja>
                      <Zh>紧急联系方式</Zh>
                      <Ko>비상 연락처</Ko>
                    </p>
                    <p className="font-serif text-lg text-stone-900 dark:text-stone-100 leading-tight">
                      <En translated>WIRES Wildlife Rescue</En>
                      <Ja>WIRES 野生動物レスキュー</Ja>
                      <Zh>WIRES 野生动物救援</Zh>
                      <Ko>WIRES 야생동물 구조</Ko>
                    </p>
                  </div>
                </div>
                <a
                  href="tel:1300094737"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sunset-ink hover:bg-sunset-light text-white text-sm font-medium transition-colors shrink-0"
                >
                  <Phone className="w-4 h-4" />
                  1300 094 737
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Final tips */}
        <section className="mt-12 reveal">
          <div className="rounded-2xl bg-stone-900 dark:bg-stone-800 text-white p-6 md:p-8">
            <div className="flex items-center gap-3 mb-3">
              <span className="shrink-0 w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center">
                <Sunrise className="w-4 h-4 text-sage" />
              </span>
              <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-stone-400">
                <En translated>Pro tips</En>
                <Ja>プロのヒント</Ja>
                <Zh>内行贴士</Zh>
                <Ko>전문가 팁</Ko>
              </p>
            </div>
            <h2 className="font-serif text-2xl md:text-3xl mb-4 leading-tight">
              <En translated>Make the most of your wildlife adventure</En>
              <Ja>野生動物アドベンチャーを最大限に楽しむ</Ja>
              <Zh>充分享受你的野生动物之旅</Zh>
              <Ko>야생동물 모험을 최대한 즐기는 법</Ko>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  en: "Go early — animals are most active at dawn and dusk. Zoos open at 9am; arrive at opening time before the crowds and heat.", ja: "早めに行きましょう — 動物は夜明けと夕暮れに最も活発です。動物園は午前 9 時に開園します。混雑と暑さの前に、開園時刻に到着しましょう。", zh: "早点出发 — 动物在黎明和黄昏最活跃。动物园上午 9 点开门；请在开园时间到达，避开人群和高温。",
                  ko: "일찍 가세요 — 동물은 새벽과 해질녘에 가장 활동적입니다. 동물원은 오전 9시 개장; 군중과 더위가 오기 전에 개장 시간에 도착하세요.",
                },
                {
                  en: "Bring binoculars — essential for spotting birds and wildlife in national parks. You'll see so much more.", ja: "双眼鏡を持参しましょう — 国立公園で鳥や野生動物を見つけるのに欠かせません。ずっと多くを見られます。", zh: "带上双筒望远镜 — 在国家公园观察鸟类和野生动物必不可少。你会看到多得多的东西。",
                  ko: "쌍안경 필수 — 국립공원에서 새와 야생동물 관찰에 필수입니다. 훨씬 더 많이 볼 수 있습니다.",
                },
                {
                  en: "Download offline maps — mobile reception is patchy in Royal National Park and Ku-ring-gai Chase.", ja: "オフライン地図をダウンロードしましょう — ロイヤル・ナショナル・パークとク・リング・ガイ・チェイスでは携帯電話の電波が不安定です。", zh: "下载离线地图 — 在皇家国家公园和 Ku-ring-gai Chase，手机信号时有时无。",
                  ko: "오프라인 지도를 다운로드하세요 — 로열 내셔널 파크와 쿠링가이 체이스에서는 휴대폰 신호가 약합니다.",
                },
                {
                  en: "Never pick up wildlife — even a seemingly abandoned joey (baby kangaroo) likely has its mother nearby. Call WIRES instead.", ja: "野生動物を拾い上げないでください — 捨てられたように見えるジョーイ（赤ちゃんカンガルー）でも、近くに母親がいる可能性が高いです。代わりに WIRES に電話しましょう。", zh: "绝不要捡起野生动物 — 即使看起来像是被遗弃的幼袋鼠，它的母亲也很可能就在附近。请改拨打 WIRES。",
                  ko: "야생동물을 주우지 마세요 — 버려진 것처럼 보이는 조이(아기 캥거루)도 어미가 근처에 있을 가능성이 높습니다. 대신 WIRES에 전화하세요.",
                },
              ].map((tip, i) => (
                <div
                  key={i}
                  className={`reveal reveal-delay-${(i % 5) + 1} p-4 rounded-xl bg-stone-800/50 dark:bg-stone-700/50 border border-stone-700/50`}
                >
                  <En translated>
                    <p className="text-sm text-stone-300 leading-relaxed">
                      {tip.en}
                    </p>
                  </En>
                  <Ja><p className="text-sm text-stone-300 leading-relaxed">
                      {pickLocale("ja", tip)}
                    </p></Ja>
                  <Zh><p className="text-sm text-stone-300 leading-relaxed">
                      {pickLocale("zh", tip)}
                    </p></Zh>
                  <Ko>
                    <p className="text-sm text-stone-300 leading-relaxed">
                      {tip.ko}
                    </p>
                  </Ko>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
