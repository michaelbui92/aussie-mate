// The Journey — hub page. Replaces the homepage persona selector.
// Three cards: Before you come / I arrived / I call this home.
//
// Tone: a personal welcome, not a checklist. Each card is a message
// to the visitor depending on where they are in the journey. No pills,
// no "Start here" preview — just the welcome message and a link into
// the stage's full guide.

import type { Metadata } from "next";
import { headers } from "next/headers";
import { pageMeta } from "@/lib/page-meta";
import LocaleLink from "@/components/LocaleLink";
import { En, Ja, Ko, Zh } from "@/components/LangBlocks";
import { withSeo } from "@/lib/seo";
import RelatedContent from "@/components/RelatedContent";
import { stages, type Stage } from "./stages";

export async function generateMetadata(): Promise<Metadata> {
  // Per request, so the tab title and the search-result headline are in the reader's
  // language. The canonical and hreflang come from the root layout, which reads the same
  // header. `Metadata` is imported by every page that uses withSeo.
  const locale = ((await headers()).get("x-am-locale") ?? "en") as
    Parameters<typeof pageMeta>[1];
  return withSeo({
    title: pageMeta("journey", locale).title,
    description: pageMeta("journey", locale).description,
  },
  "journey"
);
}




const accentClasses: Record<
  Stage["accent"],
  { wash: string; ink: string; bar: string; ring: string }
> = {
  sky: {
    wash: "bg-sky-50",
    ink: "text-sky-800",
    bar: "bg-sky-500",
    ring: "hover:border-sky-300",
  },
  emerald: {
    wash: "bg-emerald-50",
    ink: "text-emerald-800",
    bar: "bg-emerald-500",
    ring: "hover:border-emerald-300",
  },
  teal: {
    wash: "bg-teal-50",
    ink: "text-teal-800",
    bar: "bg-teal-500",
    ring: "hover:border-teal-300",
  },
};

export default function JourneyPage() {
  return (
    <div className="bg-stone-50 dark:bg-darkbg">
      {/* ============================ INTRO ============================ */}
      <section className="bg-white dark:bg-dark-surface border-b border-stone-200 dark:border-dark-border">
        <div className="max-w-5xl mx-auto px-6 py-12 md:py-20 text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-sunset-ink mb-3">
            <En translated>The Journey</En>
            <Ja>ジャーニー</Ja>
            <Zh>旅程</Zh>
            <Ko>호주 여정</Ko>
          </p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-stone-900 dark:text-stone-100 leading-tight mb-5">
            <En translated>Welcome to Australia. You&apos;ve made a good choice.</En>
            <Ja>オーストラリアへようこそ。良い選択をしましたね。</Ja>
            <Zh>欢迎来到澳大利亚。你做了个明智的选择。</Zh>
            <Ko>호주에 오신 것을 환영합니다. 좋은 선택이에요.</Ko>
          </h1>
          <p className="text-stone-600 dark:text-stone-400 leading-relaxed text-lg max-w-2xl mx-auto">
            <En translated>
              Living in a new country is bold and courageous. Make
              experiences. Make friends. Learn, and ultimately have fun.
              It may not be easy — but I&apos;m here to help.
            </En>
            <Ja>新しい国で暮らすのは大胆で勇気あることです。経験を
              積み、友達を作り、学び、そして最終的には楽しみましょう。
              簡単ではないかもしれません — でも、私がお手伝いします。</Ja>
            <Zh>在一个新国家生活需要胆识和勇气。去创造
              经历，结交朋友，学习，最终尽情享受。
              这也许并不容易 — 但我在这里帮你。</Zh>
            <Ko>
              새로운 나라에서 사는 것은 과감하고 용기 있는 일입니다. 경험을
              만들고, 친구를 사귀고, 배우고, 결국 즐기세요. 쉽지 않을 수 있지만
              — 제가 도와드리겠습니다.
            </Ko>
          </p>
        </div>
      </section>

      {/* ============================ STAGE CARDS ============================ */}
      <section className="bg-stone-50 dark:bg-darkbg">
        <div className="max-w-6xl mx-auto px-6 py-12 md:py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
            {stages.map((s, i) => {
              const c = accentClasses[s.accent];
              return (
                <LocaleLink
                  key={s.href}
                  href={s.href}
                  className={`reveal reveal-delay-${i + 1} group relative flex flex-col rounded-3xl border border-stone-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${c.ring} dark:border-dark-border dark:bg-dark-surface`}
                >
                  {/* A 4px edge carries the stage colour. The block itself stays paper-white so the
                      three cards read as one row of guides, not as three alert banners. */}
                  <span className={`absolute inset-x-0 top-0 h-1 rounded-t-3xl ${c.bar}`} aria-hidden="true" />

                  <div className="mb-5 flex items-center justify-between">
                    <span className={`font-mono text-xs tracking-[0.25em] ${c.ink}`}>{s.number}</span>
                    <span className={`grid h-11 w-11 place-items-center rounded-full ${c.wash} text-xl`} aria-hidden="true">
                      {s.emoji}
                    </span>
                  </div>

                  <h2 className="mb-3 font-serif text-2xl leading-tight text-stone-900 dark:text-stone-100 md:text-[1.7rem]">
                    <En>{s.titleEn}</En>
                    <Ja>{s.titleJa ?? s.titleEn}</Ja>
                    <Zh>{s.titleZh ?? s.titleEn}</Zh>
                    <Ko>{s.titleKo}</Ko>
                  </h2>

                  <p className="mb-6 flex-1 text-sm leading-relaxed text-stone-600 dark:text-stone-400 md:text-[15px]">
                    <En>{s.messageEn}</En>
                    <Ja>{s.messageJa ?? s.messageEn}</Ja>
                    <Zh>{s.messageZh ?? s.messageEn}</Zh>
                    <Ko>{s.messageKo}</Ko>
                  </p>

                  <span className={`inline-flex items-center gap-1.5 text-sm font-semibold ${c.ink}`}>
                    <En translated>Read the guide</En>
                    <Ja>ガイドを読む</Ja>
                    <Zh>阅读指南</Zh>
                    <Ko>가이드 읽기</Ko>
                    <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
                  </span>
                </LocaleLink>
              );
            })}
          </div>
        </div>
      </section>

      <RelatedContent
        items={[
          {
            href: "/visa",
            title: { en: "Visa Guide", ja: "ビザガイド", zh: "签证指南", ko: "비자 가이드" },
            description: { en: "Which visa fits your situation? Student, working holiday, skilled, partner, tourist.", ja: "どのビザがあなたの状況に合いますか？学生、ワーキングホリデー、技術、パートナー、観光。", zh: "哪种签证适合你的情况？学生、打工度假、技术、伴侣、旅游。", ko: "어떤 비자가 맞을까요? 학생, 워홀, 기술, 파트너, 관광." },
          },
          {
            href: "/finance",
            title: { en: "Finance & Banking", ja: "ファイナンス＆バンキング", zh: "金融与银行", ko: "금융 & 뱅킹" },
            description: { en: "Open a bank account, apply for TFN, understand tax and super.", ja: "銀行口座を開設し、TFNを申請し、税金とsuperを理解しましょう。", zh: "开银行账户、申请TFN、了解税务和养老金。", ko: "은행 계좌 개설, TFN 신청, 세금과 슈퍼 이해하기." },
          },
          {
            href: "/transport",
            title: { en: "Transport Guide", ja: "交通ガイド", zh: "交通指南", ko: "교통 가이드" },
            description: { en: "Opal card, trains, buses, ferries — getting around Sydney.", ja: "Opal カード、電車、バス、フェリー — シドニーでの移動。", zh: "Opal卡、火车、公交、渡轮——在悉尼出行。", ko: "Opal 카드, 기차, 버스, 페리 — 시드니 교통 완벽 가이드." },
          },
        ]}
      />
    </div>
  );
}
