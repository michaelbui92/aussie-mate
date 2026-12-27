"use client";
import LocaleLink from "@/components/LocaleLink";
import { pickLocale } from "@/lib/locale";
import { regionLabel } from "@/lib/region-i18n";
import Image from "next/image";
import {En, Ja, Ko, Zh, useLang} from "@/components/LangBlocks";
import { SearchModal } from "@/components/SearchModal";
import AdSlot from "@/components/AdSlot";
import { destinations } from "@/destinations/data";
import { topHomepageFaqs } from "@/lib/faqs";
import { FaqLead } from "@/components/Readable";
import { topHomepageExperiences } from "@/experiences/data";
import { longDate } from "@/components/FactCheckNote";
import { CONTENT_DATES, CONTENT_DATE_FALLBACK } from "@/lib/content-dates";

// Homepage restructured: persona selector moved to /journey (now a
// dedicated page with three sub-routes). The homepage is now: hero →
// two CTA cards (Journey + Aussie English) → destinations → experiences.
// Goal: less text, more visual scroll, lower friction for first-time
// visitors.

export default function HomePage() {
  // The reader's locale, from the provider the root layout seeds with the URL's locale. Alt
  // text is a single string, so unlike the <En>/<Ja>/<Zh>/<Ko> blocks it cannot render all
  // languages at once and let CSS choose -- it has to be picked here.
  const { lang } = useLang();
  // The reviewed date comes from the generated content-date map, not a typed string: the old line
  // still said "11 September 2026" long after the copy had moved.
  const reviewedIso = CONTENT_DATES["/"] ?? CONTENT_DATE_FALLBACK;
  const [ry, rm, rd] = reviewedIso.split("-").map(Number);
  const reviewedEn = longDate(reviewedIso);
  const reviewedJaZh = `${ry}年${rm}月${rd}日`;
  const reviewedKo = `${ry}년 ${rm}월 ${rd}일`;

  // Six destinations on the home row — spans day/weekend/longer to give
  // a balanced first impression of what the site covers. Sydney Harbour
  // is the must-include (most recognised Sydney thing).
  const remainingDestinations = destinations.filter((d) =>
    [
      "sydney-harbour",
      "blue-mountains",
      "hunter-valley",
      "jervis-bay",
      "south-coast",
      "byron-bay",
    ].includes(d.slug)
  );
  // Top 3 experiences shown on the homepage. Driven centrally from
  // /experiences/data.ts so home and hub stay in sync automatically
  // when a theme is added or reordered.
  const topExperiences = topHomepageExperiences;

  return (
    <div className="bg-stone-50 dark:bg-darkbg">
      {/* ============================ HERO ============================
          One photograph, type left-aligned on a left-weighted scrim, one filled action and one text
          link. A centred block over a rotating carousel with dots is the template look; one image
          with the words sitting on its dark side reads as a publication. */}
      <section className="relative h-[64svh] min-h-[460px] max-h-[620px] overflow-hidden">
        <Image
          src="/images/unsplash-1506973035872-a4ec16b8e8d9.jpg"
          alt={pickLocale(lang, {
            en: "The Sydney Opera House and harbour at dusk",
            ja: "夕暮れのシドニー・オペラハウスと港",
            zh: "黄昏时的悉尼歌剧院与海港",
            ko: "해질녘의 시드니 오페라 하우스와 항구",
          })}
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          quality={85}
          className="object-cover object-center"
        />
        {/* Scrim weighted to the left where the copy sits; the right half stays a photograph. */}
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-950/45 to-stone-950/5" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent" />
        <div className="relative h-full max-w-6xl mx-auto px-6 flex items-end pb-12 md:pb-16">
          <div className="max-w-2xl">
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-white leading-[1.05] tracking-tight mb-4">
              <En translated>A plain-English guide to living in Australia</En>
              <Ja>オーストラリアで暮らすための、わかりやすいガイド</Ja>
              <Zh>在澳大利亚生活的实用指南</Zh>
              <Ko>호주 생활을 알기 쉽게 풀어 쓴 안내서</Ko>
            </h1>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-xl mb-7">
              <En translated>The things you need to do first — tax file number, Opal card, bank account, a room — and where to go on your days off. Written and checked in Sydney by Michael Bui.</En>
              <Ja>最初にやるべきこと — 税番号（TFN）、Opalカード、銀行口座、部屋探し — そして休みの日の行き先。シドニー在住の Michael Bui が書き、確認しています。</Ja>
              <Zh>首先得办好的事——税号、Opal卡、银行账户、住处——以及休假时去哪儿。由居住在悉尼的 Michael Bui 撰写并核实。</Zh>
              <Ko>먼저 해야 할 일 — 세금 번호(TFN), 오팔 카드, 은행 계좌, 방 구하기 — 그리고 쉬는 날 떠날 곳. 시드니에 사는 Michael Bui가 쓰고 확인합니다.</Ko>
            </p>
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <LocaleLink
                href="/destinations"
                className="inline-flex items-center justify-center bg-white text-stone-900 hover:bg-white/90 px-6 py-3 text-sm font-semibold rounded-lg transition-colors"
              >
                <En translated>Explore Destinations</En>
                <Ja>目的地を探す</Ja>
                <Zh>探索目的地</Zh>
                <Ko>여행지 둘러보기</Ko>
              </LocaleLink>
              <LocaleLink
                href="/tourist"
                className="text-sm font-medium text-white underline underline-offset-4 decoration-white/40 hover:decoration-white transition-colors"
              >
                <En translated>Plan Your Trip</En>
                <Ja>旅行を計画する</Ja>
                <Zh>规划你的行程</Zh>
                <Ko>여행 계획 세우기</Ko>
              </LocaleLink>
            </div>
          </div>
        </div>
      </section>

      {/* ============================ PRIMARY CTAs (Journey + Aussie English) ============================
          Two cards that surface the site's two highest-value content lanes
          for newcomers. Replaces the old persona-selector strip — the
          persona content is now on /journey with its own URLs. The CTAs
          here are small (one row on desktop, stacked on mobile) so the
          homepage stays visual. */}
      <section className="bg-white dark:bg-dark-surface border-b border-stone-200 dark:border-dark-border section-divider">
        <div className="max-w-6xl mx-auto px-6 py-10 md:py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
            {/* Card 1: Journey */}
            <LocaleLink
              href="/journey"
              className="reveal reveal-delay-1 group flex items-center justify-between gap-4 p-5 md:p-6 rounded-xl border border-stone-200 dark:border-dark-border bg-white dark:bg-dark-surface hover:border-stone-400 dark:hover:border-stone-500 transition-colors"
            >
              <div className="min-w-0">
                <p className="font-serif text-lg md:text-xl text-stone-900 dark:text-stone-100 leading-tight mb-1">
                  <En translated>New to Australia?</En>
                  <Ja>オーストラリアは初めてですか？</Ja>
                  <Zh>初来澳大利亚？</Zh>
                  <Ko>호주에 처음 오셨나요?</Ko>
                </p>
                <p className="text-sm font-medium text-stone-600 dark:text-stone-400">
                  <En translated>Start here →</En>
                  <Ja>ここから始める →</Ja>
                  <Zh>从这里开始 →</Zh>
                  <Ko>여기서 시작 →</Ko>
                </p>
              </div>
              <span aria-hidden="true" className="shrink-0 text-stone-400 group-hover:translate-x-0.5 transition-transform text-xl">→</span>
            </LocaleLink>

            {/* Card 2: Aussie English */}
            <LocaleLink
              href="/aussie-english"
              className="reveal reveal-delay-2 group flex items-center justify-between gap-4 p-5 md:p-6 rounded-xl border border-stone-200 dark:border-dark-border bg-white dark:bg-dark-surface hover:border-stone-400 dark:hover:border-stone-500 transition-colors"
            >
              <div className="min-w-0">
                <p className="font-serif text-lg md:text-xl text-stone-900 dark:text-stone-100 leading-tight mb-1">
                  <En translated>Stuck with English slang?</En>
                  <Ja>英語のスラングで困っていませんか？</Ja>
                  <Zh>听不懂英语俚语？</Zh>
                  <Ko>호주식 영어가 안 통하나요?</Ko>
                </p>
                <p className="text-sm font-medium text-stone-600 dark:text-stone-400">
                  <En translated>Check here →</En>
                  <Ja>こちらを確認 →</Ja>
                  <Zh>点这里查看 →</Zh>
                  <Ko>여기 확인 →</Ko>
                </p>
              </div>
              <span aria-hidden="true" className="shrink-0 text-stone-400 group-hover:translate-x-0.5 transition-transform text-xl">→</span>
            </LocaleLink>
          </div>
        </div>
      </section>

      {/* ============================ MORE DESTINATIONS ============================ */}
      <section className="bg-stone-50 dark:bg-darkbg section-divider">
                <div className="max-w-6xl mx-auto px-6 py-16 md:py-24">
          <div className="flex items-end justify-between mb-8 reveal">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-sunset-ink mb-2">
                <En translated>Destinations</En>
                <Ja>目的地</Ja>
                <Zh>目的地</Zh>
                <Ko>여행지</Ko>
              </p>
              <h2 className="font-serif text-4xl md:text-5xl text-stone-900 dark:text-stone-100">
                <En translated>Where to go next</En>
                <Ja>次はどこへ</Ja>
                <Zh>下一站去哪儿</Zh>
                <Ko>다음 여행지는?</Ko>
              </h2>
            </div>
            <LocaleLink
              href="/destinations"
              className="hidden md:inline-flex items-center gap-1 text-sm font-medium text-sunset-ink hover:text-sunset-light transition-colors"
            >
              <En translated>View all</En>
              <Ja>すべて見る</Ja>
              <Zh>查看全部</Zh>
              <Ko>전체 보기</Ko>
              <span>→</span>
            </LocaleLink>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
            {remainingDestinations.map((d, i) => (
              <LocaleLink
                key={d.slug}
                href={`/destinations/${d.slug}`}
                className={`reveal reveal-delay-${(i % 5) + 1} group relative overflow-hidden rounded-2xl aspect-[4/5] bg-stone-900 shadow-md hover:shadow-2xl transition-shadow card-glow`}
              >
                <Image
                  src={d.cardImg}
                  alt={pickLocale(lang, d.name)}
                  fill
                  priority={i < 3}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-white/80" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <p className="text-[10px] font-medium uppercase tracking-widest text-white/60 mb-1.5">
                    <En translated>{d.region}</En>
                    <Ja>{regionLabel("ja", d.region)}</Ja>
                    <Zh>{regionLabel("zh", d.region)}</Zh>
                    <Ko>{regionLabel("ko", d.region)}</Ko>
                  </p>
                  <h3 className="font-serif text-2xl mb-1 leading-tight">
                    <En translated>{d.name.en}</En>
                    <Ja>{pickLocale("ja", d.name)}</Ja>
                    <Zh>{pickLocale("zh", d.name)}</Zh>
                    <Ko>{d.name.ko}</Ko>
                  </h3>
                  <p className="text-white/70 text-xs leading-relaxed">
                    <En translated>{d.tagline.en}</En>
                    <Ja>{pickLocale("ja", d.tagline)}</Ja>
                    <Zh>{pickLocale("zh", d.tagline)}</Zh>
                    <Ko>{d.tagline.ko}</Ko>
                  </p>
                </div>
              </LocaleLink>
            ))}
          </div>
          <div className="mt-8 text-center">
            <LocaleLink
              href="/destinations"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-sunset-ink hover:text-sunset-light transition-colors"
            >
              <En translated>See more destinations</En>
              <Ja>他の目的地を見る</Ja>
              <Zh>查看更多目的地</Zh>
              <Ko>더 많은 여행지 보기</Ko>
              <span>→</span>
            </LocaleLink>
          </div>
        </div>
      </section>

      {/* ============================ TOP EXPERIENCES ============================ */}
      <section className="bg-white dark:bg-dark-surface border-y border-stone-200 dark:border-dark-border">
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-24">
          <div className="flex items-end justify-between mb-8 reveal">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-sunset-ink mb-2">
                <En translated>Experiences</En>
                <Ja>体験</Ja>
                <Zh>体验</Zh>
                <Ko>경험</Ko>
              </p>
              <h2 className="font-serif text-4xl md:text-5xl text-stone-900 dark:text-stone-100">
                <En translated>Top experiences</En>
                <Ja>おすすめの体験</Ja>
                <Zh>热门体验</Zh>
                <Ko>추천 경험</Ko>
              </h2>
            </div>
            <LocaleLink
              href="/experiences"
              className="hidden md:inline-flex items-center gap-1 text-sm font-medium text-sunset-ink hover:text-sunset-light transition-colors"
            >
              <En translated>View all</En>
              <Ja>すべて見る</Ja>
              <Zh>查看全部</Zh>
              <Ko>전체 보기</Ko>
              <span>→</span>
            </LocaleLink>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
            {topExperiences.map((e, i) => (
              <LocaleLink
                key={e.href}
                href={e.href}
                className={`reveal reveal-delay-${(i % 5) + 1} group relative overflow-hidden rounded-2xl aspect-[4/5] bg-stone-900 shadow-md hover:shadow-2xl transition-shadow card-glow`}
              >
                <Image
                  src={e.heroImg}
                  alt={pickLocale(lang, { en: e.title, ko: e.koTitle, ja: e.jaTitle, zh: e.zhTitle })}
                  fill
                  priority={i < 3}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <p className="text-[10px] font-medium uppercase tracking-widest text-white/60 mb-1.5">
                    <En translated>Experience</En>
                    <Ja>体験</Ja>
                    <Zh>体验</Zh>
                    <Ko>경험</Ko>
                  </p>
                  <h3 className="font-serif text-2xl mb-1 leading-tight">
                    <En>{e.title}</En>
                  <Ja>{e.jaTitle ?? e.title}</Ja>
                    <Zh>{e.zhTitle ?? e.title}</Zh>
                    <Ko>{e.koTitle}</Ko>
                  </h3>
                  <p className="text-white/70 text-xs leading-relaxed">
                    <En>{e.blurb}</En>
                  <Ja>{e.jaBlurb ?? e.blurb}</Ja>
                    <Zh>{e.zhBlurb ?? e.blurb}</Zh>
                    <Ko>{e.koBlurb}</Ko>
                  </p>
                </div>
              </LocaleLink>
            ))}
          </div>
          <div className="mt-8 text-center">
            <LocaleLink
              href="/experiences"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-sunset-ink hover:text-sunset-light transition-colors"
            >
              <En translated>See more experiences</En>
              <Ja>他の体験を見る</Ja>
              <Zh>查看更多体验</Zh>
              <Ko>더 많은 경험 보기</Ko>
              <span>→</span>
            </LocaleLink>
          </div>
        </div>
      </section>

      <AdSlot format="horizontal" />

      {/* ============================ TOP FAQs (T6) ============================
          Pulls the three highest-leverage visitor questions from /faq so
          first-time visitors see the depth without leaving the home.
          Data is shared via app/lib/faqs.ts — single source of truth. */}
      <section className="bg-stone-50 dark:bg-darkbg border-t border-stone-200/60 dark:border-dark-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 md:py-20">
          <div className="flex items-end justify-between mb-8 reveal">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-sunset-ink mb-2">
                <En translated>Common questions</En>
                <Ja>よくある質問</Ja>
                <Zh>常见问题</Zh>
                <Ko>자주 묻는 질문</Ko>
              </p>
              <h2 className="font-serif text-3xl md:text-4xl text-stone-900 dark:text-stone-100">
                <En translated>Before you book</En>
                <Ja>予約の前に</Ja>
                <Zh>预订前须知</Zh>
                <Ko>예약 전에</Ko>
              </h2>
            </div>
            <LocaleLink
              href="/faq"
              className="hidden md:inline-flex items-center gap-1 text-sm font-medium text-sunset-ink hover:text-sunset-light transition-colors"
            >
              <En translated>See all questions</En>
              <Ja>すべての質問を見る</Ja>
              <Zh>查看所有问题</Zh>
              <Ko>전체 질문 보기</Ko>
              <span>→</span>
            </LocaleLink>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-5">
            {topHomepageFaqs.map((faq, i) => (
              <LocaleLink
                key={i}
                href="/faq"
                className={`reveal reveal-delay-${(i % 5) + 1} block p-5 rounded-2xl bg-white dark:bg-dark-surface border border-stone-200/60 dark:border-dark-border hover:border-sunset/40 hover:shadow-md transition-all h-full`}
              >
                <p className="font-serif text-base md:text-lg text-stone-900 dark:text-stone-100 mb-2 leading-snug">
                  <En translated>{faq.q.en}</En>
                  <Ja>{pickLocale("ja", faq.q)}</Ja>
                  <Zh>{pickLocale("zh", faq.q)}</Zh>
                  <Ko>{faq.q.ko}</Ko>
                </p>
                <FaqLead
                  en={faq.a.en}
                  ja={faq.a.ja}
                  zh={faq.a.zh}
                  ko={faq.a.ko}
                  className="text-stone-600 dark:text-stone-400 text-sm leading-relaxed"
                />
                <span className="mt-2 inline-block text-xs font-medium text-sunset-ink">→</span>
              </LocaleLink>
            ))}
          </div>
          <div className="mt-8 text-center">
            <LocaleLink
              href="/faq"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-sunset-ink hover:text-sunset-light transition-colors"
            >
              <En translated>Read more FAQs</En>
              <Ja>よくある質問をもっと見る</Ja>
              <Zh>阅读更多常见问题</Zh>
              <Ko>더 많은 질문 보기</Ko>
              <span>→</span>
            </LocaleLink>
          </div>
        </div>
      </section>

      {/* ============================ EDITORIAL NOTE (H3) ============================
          Last-reviewed signal — strengthens E-E-A-T and the helpful-content
          signal that surfaces this site as human-written on first paint.
          Aligns with the AdSense + helpful-content compliance pattern. */}
      <section className="bg-white dark:bg-dark-surface border-t border-stone-200/60 dark:border-dark-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 flex flex-wrap items-center justify-center gap-3 text-xs text-stone-600 dark:text-stone-300">
          <span>
            <En translated>Written and reviewed by Michael Bui</En>
            <Ja>執筆・監修：Michael Bui</Ja>
            <Zh>撰写与审核：Michael Bui</Zh>
            <Ko>작성·검토: Michael Bui</Ko>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            <En translated>{`Last reviewed: ${reviewedEn}`}</En>
            <Ja>{`最終更新：${reviewedJaZh}`}</Ja>
            <Zh>{`最近审核：${reviewedJaZh}`}</Zh>
            <Ko>{`최종 검토: ${reviewedKo}`}</Ko>
          </span>
        </div>
      </section>

      <SearchModal />
    </div>
  );
}
