import type { Metadata } from "next";
import { headers } from "next/headers";
import { pageMeta } from "@/lib/page-meta";
import Link from "next/link";
import { pickLocale } from "@/lib/locale";
import {En, Ja, Ko, Zh} from "@/components/LangBlocks";
import { withSeo } from "@/lib/seo";
import RelatedContent from "@/components/RelatedContent";
import { relatedFromMeta } from "@/lib/related";
import FactCheckNote from "@/components/FactCheckNote";

export async function generateMetadata(): Promise<Metadata> {
  // Per request, so the tab title and the search-result headline are in the reader's
  // language. The canonical and hreflang come from the root layout, which reads the same
  // header. `Metadata` is imported by every page that uses withSeo.
  const locale = ((await headers()).get("x-am-locale") ?? "en") as
    Parameters<typeof pageMeta>[1];
  return withSeo({
    title: pageMeta("cost-of-living", locale).title,
    description: pageMeta("cost-of-living", locale).description,
  },
  "cost-of-living"
);
}


const categories = [
  {
    title: "Rent & Housing",
    jaTitle: "\u5bb6\u8cc3\u3068\u4f4f\u307e\u3044",
    zhTitle: "\u623f\u79df\u4e0e\u4f4f\u623f",
    koTitle: "\uc9d1\uc138\uc640 \uc8fc\uac70",
    items: [
      { en: "Shared house (room, inner Sydney)", ja: "シェアハウス（1部屋、シドニー市内）", zh: "合租房（单间，悉尼内城）", ko: "쉐어하우스 (방 1개, 시드니 시내 근접)", cost: "$350–$550/week" },
      { en: "Studio / 1-bedroom apartment (inner Sydney)", ja: "ワンルーム / 1ベッドルームのアパート（シドニー市内）", zh: "单间公寓 / 一居室公寓（悉尼内城）", ko: "원룸 / 1베드룸 아파트 (시드니 시내)", cost: "$700–$1,000/week" },
      { en: "2-bedroom apartment (inner Sydney)", ja: "2ベッドルームのアパート（シドニー市内）", zh: "两居室公寓（悉尼内城）", ko: "2베드룸 아파트 (시드니 시내)", cost: "$900–$1,300/week" },
      { en: "2-bedroom apartment (outer suburbs)", ja: "2ベッドルームのアパート（郊外）", zh: "两居室公寓（远郊）", ko: "2베드룸 아파트 (외곽)", cost: "$450–$700/week" },
      { en: "Bond (4 weeks rent)", ja: "保証金（家賃4週間分）", zh: "押金（4周租金）", ko: "보증금 (월세의 4주)", cost: "4 weeks rent" },
    ],
  },
  {
    title: "Transport",
    jaTitle: "\u4ea4\u901a",
    zhTitle: "\u4ea4\u901a",
    koTitle: "\uad50\ud1b5",
    items: [
      { en: "Opal card weekly cap (adult)", ja: "Opalカードの週上限（大人）", zh: "Opal卡每周上限（成人）", ko: "Opal 카드 주간 상한선 (성인)", cost: "$50/week ($9.65 daily from Fri)" },
      { en: "Single train trip (CBD to Parramatta)", ja: "電車1回（CBD〜Parramatta）", zh: "单程火车（CBD到Parramatta）", ko: "기차 1회 (CBD → Parramatta)", cost: "$6.20 peak (Mon–Thu) / $4.34 off-peak" },
      { en: "Single bus trip (inner city, under 3km)", ja: "バス1回（市内、3km未満）", zh: "单程公交（市中心，3公里以内）", ko: "버스 1회 (시내, 3km 미만)", cost: "$3.30 peak (Mon–Thu) / $2.31 off-peak" },
      { en: "Light rail trip (3–8km, e.g. Central to Randwick)", ja: "ライトレール1回（3〜8km、Central〜Randwickなど）", zh: "轻轨单程（3至8公里，如Central到Randwick）", ko: "경전철 1회 (3~8km, 예: Central → Randwick)", cost: "$4.49 peak (Mon–Thu) / $3.14 off-peak" },
      { en: "Uber (CBD to Airport)", ja: "Uber（CBD〜空港）", zh: "Uber（CBD到机场）", ko: "Uber (CBD → 공항)", cost: "$45–$65" },
      { en: "Petrol (per litre)", ja: "ガソリン（1リットルあたり）", zh: "汽油（每升）", ko: "휘발유 (리터당)", cost: "~$1.90 (Sydney avg, 12 Dec 2026)" },
    ],
  },
  {
    title: "Groceries & Food",
    jaTitle: "\u98df\u6599\u54c1\u3068\u98df\u4e8b",
    zhTitle: "\u98df\u54c1\u6742\u8d27\u4e0e\u996e\u98df",
    koTitle: "\uc2dd\ub8cc\ud488\uacfc \uc2dd\ube44",
    items: [
      { en: "Weekly grocery shop (1 person, Woolies/Coles)", ja: "毎週の食料品（1人分、Woolies/Coles）", zh: "每周食品杂货（1人，Woolies/Coles）", ko: "주간 식료품 (1인, Woolies/Coles)", cost: "$80–$120" },
      { en: "Milk (1L)", ja: "牛乳（1L）", zh: "牛奶（1升）", ko: "우유 (1L)", cost: "$2.50" },
      { en: "Bread (loaf)", ja: "パン（1斤）", zh: "面包（一条）", ko: "식빵", cost: "$4.50" },
      { en: "Eggs (12 pack)", ja: "卵（12個入り）", zh: "鸡蛋（12个装）", ko: "달걀 (12개)", cost: "$6.50" },
      { en: "Chicken breast (1kg)", ja: "鶏むね肉（1kg）", zh: "鸡胸肉（1公斤）", ko: "닭가슴살 (1kg)", cost: "$12–$16" },
      { en: "Rice (2kg)", ja: "米（2kg）", zh: "大米（2公斤）", ko: "쌀 (2kg)", cost: "$6–$10" },
      { en: "Dining out (cafe brunch)", ja: "外食（カフェのブランチ）", zh: "外出就餐（咖啡馆早午餐）", ko: "카페 브런치", cost: "$20–$30" },
      { en: "Dining out (restaurant dinner)", ja: "外食（レストランのディナー）", zh: "外出就餐（餐厅晚餐）", ko: "레스토랑 저녁", cost: "$35–$65" },
      { en: "Casual restaurant meal (rice or noodle dish)", ja: "カジュアルなレストラン（ご飯・麺料理）", zh: "普通餐厅一顿（米饭或面食）", ko: "일반 식당 한 끼 (밥·면 요리)", cost: "$18–$25" },
      { en: "Takeaway coffee", ja: "テイクアウトのコーヒー", zh: "外带咖啡", ko: "테이크아웃 커피", cost: "$4.50–$6" },
    ],
  },
  {
    title: "Phone & Internet",
    jaTitle: "\u30b9\u30de\u30db\u3068\u30a4\u30f3\u30bf\u30fc\u30cd\u30c3\u30c8",
    zhTitle: "\u624b\u673a\u4e0e\u7f51\u7edc",
    koTitle: "\ud734\ub300\ud3f0\uacfc \uc778\ud130\ub137",
    items: [
      { en: "Prepaid SIM (Amaysim / Boost / Aldi)", ja: "プリペイドSIM（Amaysim / Boost / Aldi）", zh: "预付费SIM卡（Amaysim / Boost / Aldi）", ko: "선불 SIM (Amaysim / Boost / Aldi)", cost: "$15–$30/month" },
      { en: "Postpaid plan (20GB+)", ja: "ポストペイドプラン（20GB+）", zh: "后付费套餐（20GB+）", ko: "후불 요금제 (20GB+)", cost: "$30–$50/month" },
      { en: "Home NBN internet (50Mbps)", ja: "自宅のNBNインターネット（50Mbps）", zh: "家庭NBN宽带（50Mbps）", ko: "가정용 NBN 인터넷 (50Mbps)", cost: "$70–$90/month" },
      { en: "Home NBN internet (100Mbps)", ja: "自宅のNBNインターネット（100Mbps）", zh: "家庭NBN宽带（100Mbps）", ko: "가정용 NBN 인터넷 (100Mbps)", cost: "$90–$110/month" },
    ],
  },
  {
    title: "Utilities & Bills",
    jaTitle: "\u516c\u5171\u6599\u91d1\u3068\u8acb\u6c42",
    zhTitle: "\u6c34\u7535\u4e0e\u8d26\u5355",
    koTitle: "\uacf5\uacfc\uae08\uacfc \uccad\uad6c\uc11c",
    items: [
      { en: "Gas (cooking + hot water)", ja: "ガス代（調理 + 給湯）", zh: "燃气费（做饭 + 热水）", ko: "가스세 (요리 + 온수)", cost: "$180–$300/quarter" },
      { en: "Contents insurance (renters)", ja: "家財保険（賃貸居住者）", zh: "家庭财产保险（租客）", ko: "가재도구 보험 (세입자)", cost: "$20–$40/month" },
    ],
  },
  {
    title: "Health Insurance",
    jaTitle: "\u533b\u7642\u4fdd\u967a",
    zhTitle: "\u5065\u5eb7\u4fdd\u9669",
    koTitle: "\uac74\uac15\ubcf4\ud5d8",
    items: [
      { en: "OSHC (student, single, per year)", ja: "OSHC（学生、単身、年間）", zh: "OSHC（学生，单人，每年）", ko: "OSHC (유학생, 1인, 연간)", cost: "~$620–$840/year" },
      { en: "OVHC (working holiday, per year)", ja: "OVHC（ワーホリ、年間）", zh: "OVHC（打工度假，每年）", ko: "OVHC (워홀, 연간)", cost: "~$1,080–$1,790/year (nib, $500 vs nil excess)" },
      { en: "GP visit (only if bulk billed)", ja: "GP受診（バルクビリング）", zh: "全科医生就诊（统一报销）", ko: "GP 방문 (벌크 빌)", cost: "Free" },
      { en: "Ambulance cover (NSW residents pay 51% of a call-out)", ja: "救急車カバー（年間）", zh: "救护车保险（每年）", ko: "구급차 보험 (연간)", cost: "~$60/year" },
    ],
  },
];

export default function CostOfLivingPage() {
  return (
    <main className="max-w-4xl mx-auto px-5 py-12">
      <div className="text-center mb-12">
        <h1 className="font-serif text-4xl font-bold mb-4 text-stone-900 dark:text-stone-100">
          <En translated>Cost of Living in Sydney — 2026</En>
          <Ja>シドニーの生活費 — 2026</Ja>
          <Zh>悉尼生活成本——2026</Zh>
          <Ko>시드니 생활비 — 2026</Ko>
        </h1>
        <FactCheckNote path="/cost-of-living" />
        <p className="text-sm text-stone-600 dark:text-stone-400 max-w-2xl mx-auto">
          <En translated>Median asking rent in Sydney is $780 a week for a unit and $835 for a house (Domain, September 2026 quarter). For anything inner-city or near a station, budget the top of the range.</En>
          <Ja>シドニーの週家賃中央値はユニット$780、一軒家$835です（Domain、2026年9月四半期）。市内中心部や駅前に近い物件は、レンジの上限で見積もってください。</Ja>
          <Zh>悉尼的公寓周租中位数为$780，独立屋为$835（Domain，2026年9月季度）。市中心或靠近车站的房源，请按区间上限预算。</Zh>
          <Ko>시드니의 주간 임대료 중위값은 아파트 $780, 단독주택 $835입니다 (Domain, 2026년 9월 분기). 도심이나 역 근처는 범위의 상한으로 예산을 잡으세요.</Ko>
        </p>
      </div>

      {/* Category tables */}
      {categories.map((cat, i) => (
        <div
          key={i}
          className="mb-8 rounded-2xl overflow-hidden border border-stone-200/80 dark:border-dark-border"
        >
          <h2
            className="px-5 py-4 font-serif font-bold text-lg border-b border-stone-200/80 dark:border-dark-border text-stone-900 dark:text-stone-100"
            style={{ background: "linear-gradient(135deg, rgba(232,114,42,0.06), rgba(212,165,116,0.04))" }}
          >
            <En translated>{cat.title}</En>
            <Ja>{cat.jaTitle ?? cat.title}</Ja>
            <Zh>{cat.zhTitle ?? cat.title}</Zh>
            <Ko>{cat.koTitle ?? cat.title}</Ko>
          </h2>
          <div className="divide-y divide-stone-200/80 dark:divide-dark-border">
            {cat.items.map((item, j) => (
              <div
                key={j}
                className="px-5 py-3 flex items-center justify-between gap-4"
              >
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-stone-800 dark:text-stone-200">
                    <En translated>{item.en}</En>
                    <Ja>{pickLocale("ja", item)}</Ja>
                    <Zh>{pickLocale("zh", item)}</Zh>
                    <Ko>{item.ko}</Ko>
                  </div>
                </div>
                <div className="shrink-0 text-sm font-bold px-3 py-1 rounded-lg bg-sunset/10 text-sunset-ink">
                  {item.cost}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Tips section */}
      <div className="rounded-2xl p-6 mt-8 border border-sunset/20"
        style={{ background: "linear-gradient(135deg, rgba(232,114,42,0.06), rgba(212,165,116,0.04))" }}
      >
        <h2 className="text-xl font-bold mb-4 text-stone-900 dark:text-stone-100">
          <En translated>Money-Saving Tips</En>
          <Ja>節約のヒント</Ja>
          <Zh>省钱小贴士</Zh>
          <Ko>절약 팁</Ko>
        </h2>
        <ul className="space-y-2 text-sm text-stone-600 dark:text-stone-400">
          <li><En translated>Asian grocery stores (Strathfield, Eastwood, Campsie) have cheaper ingredients</En><Ja>アジア系スーパー（Strathfield、Eastwood、Campsie）なら食材が安い</Ja><Zh>亚洲超市（Strathfield、Eastwood、Campsie）的食材更便宜</Zh><Ko>아시안 마트 (Strathfield, Eastwood, Campsie)에서 식료품이 저렴합니다</Ko></li>
          <li><En translated>Share housing is the biggest cost saver — save $200+/week vs living alone</En><Ja>シェアハウスが最大の節約 — 一人暮らしより週$200以上節約</Ja><Zh>合租是最省钱的——比独居每周省$200以上</Zh><Ko>쉐어하우스가 가장 큰 절약 — 혼자 살 때보다 주당 $200+ 절약</Ko></li>
          <li><En translated>Buy second-hand furniture on Facebook Marketplace or Gumtree</En><Ja>家具はFacebook MarketplaceやGumtreeで中古を買う</Ja><Zh>在Facebook Marketplace或Gumtree买二手家具</Zh><Ko>가구는 Facebook Marketplace나 Gumtree에서 중고로 구매하세요</Ko></li>
        </ul>
      </div>

      <RelatedContent items={relatedFromMeta(["apartment", "transport", "workplace"])} />

    </main>
  );
}
