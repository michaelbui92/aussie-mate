// /experiences — the new hub for theme pages.
// Replaces the experience tiles at the bottom of /destinations/page.tsx.
// All 6 theme pages (beaches, wildlife, food, culture, road-trips, adventure)
// live at /experiences/{theme}. /destinations/{theme} 301s here for SEO.

import type { Metadata } from "next";
import Image from "next/image";
import { headers } from "next/headers";
import { pageMeta } from "@/lib/page-meta";
import LocaleLink from "@/components/LocaleLink";
import { En, Ja, Ko, Zh } from "@/components/LangBlocks";
import { seoFor, withSeo } from "@/lib/seo";
import RelatedContent from "@/components/RelatedContent";
import { experienceThemes as themes } from "./data";

// Single source of truth for the experiments hub — fetched from
// app/experiences/data.ts which also feeds the homepage top-3 row.

export async function generateMetadata(): Promise<Metadata> {
  // Per request, so the tab title and the search-result headline are in the reader's
  // language. The canonical and hreflang come from the root layout, which reads the same
  // header. `Metadata` is imported by every page that uses withSeo.
  const locale = ((await headers()).get("x-am-locale") ?? "en") as
    Parameters<typeof pageMeta>[1];
  return withSeo({

  ...seoFor("/experiences", locale),
  title: pageMeta("/experiences", locale).title,
  description: pageMeta("/experiences", locale).description,
  },
  "/experiences"
);
}


export default function ExperiencesPage() {
  return (
    <div className="bg-stone-50 dark:bg-darkbg min-h-screen">
      {/* Header */}
      <header className="bg-stone-900 dark:bg-stone-950">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-14 md:py-20">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-sunset-light mb-3">
            <En translated>Experiences</En>
            <Ja>体験</Ja>
            <Zh>体验</Zh><Ko>경험</Ko>
          </p>
          <h1 className="font-serif text-4xl md:text-6xl text-white leading-[0.95] mb-4">
            <En translated>Find the trip that fits</En>
            <Ja>自分に合う旅を見つけよう</Ja>
            <Zh>找到适合你的旅程</Zh>
            <Ko>맞는 여행을 찾으세요</Ko>
          </h1>
          <p className="text-stone-300 max-w-lg leading-relaxed">
            <En translated>Not sure where to start? Pick the kind of day you want, and we&apos;ll show you where to go. Six themes covering everything from Bondi&apos;s surf to the Snowy Mountains.</En>
            <Ja>どこから始めればいいかわからない？ 望む一日の過ごし方を選べば、行き先をご案内します。ボンダイのサーフィンからスノーウィー・マウンテンズまで、6つのテーマで網羅しています。</Ja>
            <Zh>不知道从哪里开始？选一种你想要的玩法，我们就告诉你该去哪儿。六大主题，从邦迪的冲浪到雪山，应有尽有。</Zh>
            <Ko>어디서부터 시작할지 모르겠다면, 원하는 하루의 종류를 선택하세요. 본다이 서핑부터 스노위 마운틴까지 여섯 가지 테마가 모두 다룹니다.</Ko>
          </p>
        </div>
      </header>

      {/* Experience grid */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
          {themes.map((t, i) => (
            <LocaleLink
              key={t.title}
              href={t.href}
              className={`reveal reveal-delay-${(i % 5) + 1} group relative overflow-hidden rounded-2xl aspect-[4/5] bg-stone-900 shadow-md hover:shadow-2xl transition-shadow`}
            >
              <Image
                src={t.heroImg}
                alt={t.title}
                fill
                /* The first row of cards is the largest paint on a phone - measured as the LCP
                   element at 9.5s when it was lazy. */
                priority={i < 2}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />
              <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/70 mb-2">
                  <En translated>Experience</En>
                  <Ja>体験</Ja>
                  <Zh>体验</Zh><Ko>경험</Ko>
                </p>
                <h2 className="font-serif text-3xl md:text-4xl mb-2 leading-tight">
                  <En>{t.title}</En>
                <Ja>{t.jaTitle ?? t.title}</Ja>
                  <Zh>{t.zhTitle ?? t.title}</Zh>
                  <Ko>{t.koTitle}</Ko>
                </h2>
                <p className="text-white/80 text-sm leading-relaxed max-w-md">
                  <En>{t.blurb}</En>
              <Ja>{t.jaBlurb ?? t.blurb}</Ja>
                  <Zh>{t.zhBlurb ?? t.blurb}</Zh>
                  <Ko>{t.koBlurb}</Ko>
                </p>
                <span className="mt-4 text-white/80 text-xs font-medium uppercase tracking-widest group-hover:text-white transition-colors">
                  <En translated>Explore</En>
                  <Ja>体験する</Ja>
                  <Zh>探索</Zh><Ko>둘러보기</Ko>
                  <span className="ml-2 transition-transform group-hover:translate-x-1 inline-block">→</span>
                </span>
              </div>
            </LocaleLink>
          ))}
        </div>
      </div>

      {/* Internal-link context — experiences → trip planning */}
      <RelatedContent
        items={[
          {
            href: "/destinations",
            title: { en: "Pick a destination", ja: "目的地を選ぶ", zh: "选择目的地", ko: "여행지 선택" },
            description: {
              en: "From white-sand beaches to world-class wine country — every spot in our destinations guide is reachable from Sydney.", ja: "白い砂浜から世界的なワイン産地まで — 私たちの目的地ガイドのすべてのスポットはシドニーから行けます。", zh: "从白沙滩到世界级葡萄酒产区 — 我们目的地指南中的每个地方都能从悉尼前往。",
              ko: "하얀 모래 해변부터 세계적 와인 산지까지 — 시드니에서 갈 수 있는 모든 여행지.",
            },
          },
          {
            href: "/tourist",
            title: { en: "Plan your trip", ja: "旅行を計画する", zh: "规划你的行程", ko: "여행 계획" },
            description: {
              en: "Itineraries, transport passes, and the best weeks to visit.", ja: "旅程、交通パス、そして訪れるのに最適な週。", zh: "行程安排、交通通票，以及最佳到访周次。",
              ko: "여행 일정, 교통 패스, 그리고 방문 최적 주간.",
            },
          },
          {
            href: "/finance",
            title: { en: "Budgeting", ja: "予算", zh: "预算", ko: "예산" },
            description: {
              en: "Daily costs, weekend trip totals, and where to splurge vs save.", ja: "1日の費用、週末旅行の総額、そして贅沢すべきところと節約すべきところ。", zh: "每日开销、周末旅行总花费，以及在哪些地方值得花钱、哪些地方可以省。",
              ko: "일일 비용, 주말 여행 총액, 그리고 어디에 쓰고 어디에 아낄지.",
            },
          },
        ]}
      />
    </div>
  );
}
