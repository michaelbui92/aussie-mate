import type { Metadata } from "next";
import { headers } from "next/headers";
import { pageMeta } from "@/lib/page-meta";
import {En, Ja, Ko, Zh} from "@/components/LangBlocks";
import { pickLocale } from "@/lib/locale";
import SeasonAccordion from "@/components/SeasonAccordion";
import { seoFor, withSeo } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  // Per request, so the tab title and the search-result headline are in the reader's
  // language. The canonical and hreflang come from the root layout, which reads the same
  // header. `Metadata` is imported by every page that uses withSeo.
  const locale = ((await headers()).get("x-am-locale") ?? "en") as
    Parameters<typeof pageMeta>[1];
  return withSeo({

  ...seoFor("/weather", locale),
  title: pageMeta("/weather", locale).title,
  description: pageMeta("/weather", locale).description,
  },
  "/weather"
);
}


const seasons = [
  {
    key: "summer",
    title: { en: "Summer", ja: "夏", zh: "夏季", ko: "여름" },
    months: "Dec · Jan · Feb",
    img: "/images/pexels-457882.jpg",
    accent: "from-orange-400 to-amber-500",
    en: "Hot, humid, beach season. 25–40°C. Australian summer runs December to February — Christmas at the beach is completely normal.", ja: "暑く湿気の多いビーチの季節。25–40°C。オーストラリアの夏は12月から2月まで——ビーチでクリスマスを過ごすのはごく普通のことです。", zh: "炎热潮湿的海滩季节。25–40°C。澳大利亚的夏季从12月持续到2月——在海滩过圣诞节完全正常。",
    ko: "더움과 습기, 해변 시즌. 25–40°C. 호주의 여름은 12월부터 2월까지 — 해변에서 크리스마스는 완전히 정상입니다.",
  },
  {
    key: "autumn",
    title: { en: "Autumn", ja: "秋", zh: "秋季", ko: "가을" },
    months: "Mar · Apr · May",
    img: "/images/pexels-34907670.jpg",
    accent: "from-amber-500 to-yellow-600",
    en: "Mild and pleasant. 15–25°C. The leaves in the Blue Mountains turn gold and red. Prime walking weather.", ja: "温暖で心地よい気候。15–25°C。ブルー・マウンテンズの葉が金色や赤色に染まります。散策に最適な季節です。", zh: "温和宜人。15–25°C。蓝山的树叶变成金黄和红色。是徒步的最佳天气。",
    ko: "온화하고 쾌적함. 15–25°C. 블루마운틴 단풍이 노랑과 빨강으로 물듭. 산책 최적기.",
  },
  {
    key: "winter",
    title: { en: "Winter", ja: "冬", zh: "冬季", ko: "겨울" },
    months: "Jun · Jul · Aug",
    img: "/images/pexels-21660236.jpg",
    accent: "from-sky-400 to-blue-500",
    en: "Cool but rarely cold. 8–18°C in Sydney. Snow falls in the Alps and Tasmania — but not in Sydney. Frost at night in regional areas.", ja: "涼しいですが、寒くなることはほとんどありません。シドニーでは8–18°C。雪はアルプス地方とタスマニアに降りますが、シドニーには降りません。地方では夜間に霜が降ります。", zh: "凉爽但很少寒冷。悉尼为8–18°C。阿尔卑斯山区和塔斯马尼亚会下雪——但悉尼不会。偏远地区夜间有霜冻。",
    ko: "선선하지만 거의 추운 편 아님. 시드니는 8–18°C. 눈은 알프스 지방과 태즈먼니아에 내림 — 시드니엔 안 냄. 지역에 따라 밤에 서리.",
  },
  {
    key: "spring",
    title: { en: "Spring", ja: "春", zh: "春季", ko: "봄" },
    months: "Sep · Oct · Nov",
    img: "/images/pexels-33329755.jpg",
    accent: "from-emerald-400 to-green-500",
    en: "Wildflowers, baby animals, warmth returning. 15–28°C. Windy in some areas. The best time to visit the outback.", ja: "野の花、動物の赤ちゃん、戻りつつある暖かさ。15–28°C。一部の地域では風が強くなります。アウトバックを訪れるのに最適な時期です。", zh: "野花盛开、幼小动物、暖意回归。15–28°C。部分地区多风。是游览内陆地区的最佳时节。",
    ko: "야생화, 새끼 동물들, 따뜻함 복귀. 15–28°C. 일부 지역엔 바람이 많음. 아웃백 방문 최적기.",
  },
] as const;

const slipSlop = [
  { en: "Slip on a shirt", ja: "Slip：シャツを着る", zh: "Slip：穿上衬衫", ko: "Slip: 셔츠 입기" },
  { en: "Slop on sunscreen (SPF 50+)", ja: "Slop：日焼け止めを塗る（SPF 50+）", zh: "Slop：涂抹防晒霜（SPF 50+）", ko: "Slop: 선크림 (SPF 50+)" },
  { en: "Slap on a hat", ja: "Slap：帽子をかぶる", zh: "Slap：戴上帽子", ko: "Slap: 모자 쓰기" },
  { en: "Seek shade — the UV peak is 10am to 4pm", ja: "Seek：日陰を探す（UVのピークは10〜16時）", zh: "Seek：寻找阴凉（紫外线峰值在上午10点至下午4点）", ko: "Seek: 그늘 찾기 (자외선 최고치는 오전 10시~오후 4시)" },
  { en: "Slide on sunglasses — Australian standard rated", ja: "Slide：サングラスをかける（オーストラリア規格）", zh: "Slide：戴上太阳镜（需符合澳洲标准）", ko: "Slide: 선글라스 쓰기 (호주 규격)" },
] as const;

export default function WeatherPage() {
  return (
    <div className="bg-stone-50 dark:bg-darkbg min-h-screen">
      {/* Header */}
      <header className="bg-stone-900 dark:bg-stone-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 md:py-20">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-sunset-ink mb-3">
            <En translated>Weather</En>
            <Ja>天気</Ja>
            <Zh>天气</Zh>
            <Ko>날씨</Ko>
          </p>
          <h1 className="font-serif text-4xl md:text-6xl text-white leading-[0.95] mb-4">
            <En translated>Weather in Australia</En>
            <Ja>オーストラリアの天気</Ja>
            <Zh>澳大利亚的天气</Zh>
            <Ko>호주의 날씨</Ko>
          </h1>
          <p className="text-stone-300 max-w-lg leading-relaxed">
            <En translated>What to expect, season by season — plan when to visit, what to pack, and how to make the most of each season.</En>
            <Ja>季節ごとの見どころ — いつ訪れるか、何を持っていくか、各季節を最大限に楽しむ方法を計画しましょう。</Ja>
            <Zh>逐季了解天气 — 规划何时到访、带什么行李，以及如何充分利用每个季节。</Zh>
            <Ko>계절별 날씨 가이드 — 언제 방문할지, 무엇을 챙길지, 각 계절을 최대한 즐기는 방법.</Ko>
          </p>
        </div>
      </header>

      {/* Season cards */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-stone-500 dark:text-stone-500 mb-5">
          <En translated>Four seasons</En>
          <Ja>四季</Ja>
          <Zh>四季</Zh>
          <Ko>네 계절</Ko>
        </p>
        <SeasonAccordion seasons={seasons} />

        {/* UV section */}
        <section className="mb-10 rounded-2xl bg-gradient-to-br from-amber-50 to-amber-100/50 dark:from-amber-950/30 dark:to-amber-900/20 border border-amber-100/60 dark:border-amber-900/30 p-6 md:p-8">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-amber-800 dark:text-amber-400 mb-3">
            <En translated>UV &amp; sun safety</En>
            <Ja>UV &amp; 日焼け対策</Ja>
            <Zh>紫外线 &amp; 防晒安全</Zh>
            <Ko>자외선 &amp; 안전</Ko>
          </p>
          <h2 className="font-serif text-2xl md:text-3xl text-stone-900 dark:text-stone-100 mb-3 leading-tight">
            <En translated>The sun here is different.</En>
            <Ja>ここの太陽は特別です。</Ja>
            <Zh>这里的阳光与众不同。</Zh>
            <Ko>호주의 태양은 다릅니다.</Ko>
          </h2>
          <p className="text-stone-700 dark:text-stone-300 text-sm leading-relaxed mb-5 max-w-2xl">
            <En translated>Australia has the highest UV radiation in the world. Even on cloudy days, UV can be extreme. Slip, slop, slap:</En>
            <Ja>オーストラリアは世界で最も紫外線が強い国です。曇りの日でも紫外線が極端に強くなることがあります。Slip, slop, slap:</Ja>
            <Zh>澳大利亚拥有世界上最强的紫外线辐射。即使在阴天，紫外线也可能极强。Slip, slop, slap:</Zh>
            <Ko>호주는 세계 최고 자외선 지수를 보유한 나라입니다. 흐린 날에도 자외선이 강할 수 있습니다. Slip, slop, slap:</Ko>
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {slipSlop.map((item, i) => (
              <div
                key={item.en}
                className={`reveal reveal-delay-${(i % 5) + 1} p-4 rounded-2xl bg-white/80 dark:bg-dark-surface/80 backdrop-blur-sm border border-amber-200/40 dark:border-amber-900/30`}
              >
                <p className="font-serif text-base text-stone-900 dark:text-stone-100 leading-snug">
                  <En translated>{item.en}</En>
                  <Ja>{pickLocale("ja", item)}</Ja>
                  <Zh>{pickLocale("zh", item)}</Zh>
                  <Ko>{item.ko}</Ko>
                </p>
              </div>
            ))}
          </div>
        </section>

        <p className="text-xs text-stone-500 dark:text-stone-400">
          <En translated>
            For forecasts, use the Bureau of Meteorology app (bom.gov.au) — it is the only source
            worth trusting for a Sydney week.
          </En>
          <Ja>予報は気象局（BOM）のアプリ（bom.gov.au）を。シドニーの1週間を見るなら、これが唯一信頼できる情報源です。</Ja>
          <Zh>查预报请用气象局（BOM）的 App（bom.gov.au）——看悉尼一周的天气，这是唯一值得信任的来源。</Zh>
          <Ko>예보는 기상청(BOM) 앱(bom.gov.au)을 쓰세요. 시드니 일주일 날씨를 보는 데 신뢰할 만한 유일한 출처입니다.</Ko>
        </p>
      </div>
    </div>
  );
}
