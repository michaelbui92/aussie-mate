import JsonLd from "@/components/JsonLd";
import LocaleLink from "@/components/LocaleLink";
import { pickLocale, type Lang } from "@/lib/locale";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import {En, Ja, Ko, Zh} from "@/components/LangBlocks";
import { visas, getVisa } from "../data";
import { seoFor, fitTitle, fitDescription, faqLdJson } from "@/lib/seo";
import { visaDescription } from "../../lib/page-meta";
import FactCheckNote from "@/components/FactCheckNote";

export async function generateStaticParams() {
  return visas.map((v) => ({ slug: v.slug }));
}

// Unknown slugs must 404 rather than render a 200 shell with no canonical. The status is set in
// proxy.ts, while the response does not exist yet -- `dynamicParams = false` alone does not do
// it: these routes are request-rendered (proxy.ts sets x-am-locale, so the layout reads headers())
// and a dynamic route ignores dynamicParams, so Next streamed the 404 body with a 200 status.
// Measured 2026-11-28: /visa/nope-xyz answered 200 locally and on production. notFound() here --
// in the page or in generateMetadata -- arrives after that status is sent, so keep both: the
// proxy sets the status, this renders the body.
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const v = getVisa(slug);
  if (!v) notFound(); // renders the 404 body; proxy.ts sets the status
  // The page body is localised, but the tab title and the search-result headline read .en --
  // an English headline in front of a page that reads in Japanese.
  const locale = ((await headers()).get("x-am-locale") ?? "en") as Lang;
  return {
    ...seoFor(`/visa/${slug}`, locale),
    title: fitTitle(`${pickLocale(locale, v.name)} | AussieGuides`),
    // A tagline is written for a card, not a result: one ran to 228 characters, so it is
    // capped to the length a search result actually shows.
    // Longer per-locale copy where we have it; the tagline is a card line, short for a result.
    description: fitDescription(visaDescription(slug, locale) ?? pickLocale(locale, v.tagline)),
  };
}

function Section({
  eyebrowEn,
  eyebrowJa,
  eyebrowZh,
  eyebrowKo,
  children,
}: {
  eyebrowEn: string;
  eyebrowJa?: string;
  eyebrowZh?: string;
  eyebrowKo: string;
  children: React.ReactNode;
}) {
  return (
    <section className="reveal">
      <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-stone-500 dark:text-stone-500 mb-4">
        <En>{eyebrowEn}</En>
              <Ja>{eyebrowJa ?? eyebrowEn}</Ja>
        <Zh>{eyebrowZh ?? eyebrowEn}</Zh>
        <Ko>{eyebrowKo}</Ko>
      </p>
      {children}
    </section>
  );
}

export default async function VisaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const v = getVisa(slug);
  if (!v) notFound();
  // The locale the root layout resolved, so the FAQPage schema's inLanguage matches the
  // page. Previously this always declared ["en"] on the Japanese and Chinese routes.
  const locale = ((await headers()).get("x-am-locale") ?? "en") as Lang;

  return (
    <div className="bg-stone-50 dark:bg-darkbg min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-sunset/15 via-stone-50 to-amber-50 dark:from-sunset/20 dark:via-darkbg dark:to-amber-950/20 border-b border-stone-200/60 dark:border-dark-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16">
          <LocaleLink
            href="/visa"
            className="inline-flex items-center gap-2 text-stone-500 dark:text-stone-400 hover:text-sunset text-xs uppercase tracking-[0.3em] mb-6 transition-colors"
          >
            ← <En translated>All visas</En><Ja>すべてのビザ</Ja><Zh>所有签证</Zh>
            <Ko>전체 비자</Ko>
          </LocaleLink>
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-sunset-ink mb-3">
            {v.code}
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-stone-900 dark:text-stone-100 leading-[1.05] mb-4">
            <En translated>{v.name.en}</En>
            <Ja>{pickLocale("ja", v.name)}</Ja>
            <Zh>{pickLocale("zh", v.name)}</Zh>
            <Ko>{v.name.ko}</Ko>
          </h1>
          <p className="font-serif text-lg md:text-xl text-stone-700 dark:text-stone-300 max-w-2xl leading-relaxed">
            <En translated>{v.tagline.en}</En>
            <Ja>{pickLocale("ja", v.tagline)}</Ja>
            <Zh>{pickLocale("zh", v.tagline)}</Zh>
            <Ko>{v.tagline.ko}</Ko>
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        {/* Fees, income thresholds and stay lengths below all move — show the date. */}
        <FactCheckNote path={`/visa/${slug}`} />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-10">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-10">
            <Section eyebrowJa="概要" eyebrowZh="概述" eyebrowEn="Overview" eyebrowKo="개요">
              <p className="font-serif text-lg text-stone-800 dark:text-stone-200 leading-relaxed">
                <En translated>{v.audience.en}</En>
                <Ja>{pickLocale("ja", v.audience)}</Ja>
                <Zh>{pickLocale("zh", v.audience)}</Zh>
                <Ko>{v.audience.ko}</Ko>
              </p>
            </Section>

            <Section eyebrowJa="主な要件" eyebrowZh="主要要求" eyebrowEn="Key requirements" eyebrowKo="주요 요건">
              <ul className="space-y-3">
                {v.keyRequirements.map((r) => (
                  <li
                    key={r.en}
                    className="flex items-start gap-3 p-4 rounded-2xl bg-white dark:bg-dark-surface border border-stone-200/60 dark:border-dark-border"
                  >
                    <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-sunset mt-2.5" />
                    <p className="font-serif text-base text-stone-900 dark:text-stone-100 leading-snug">
                      <En translated>{r.en}</En>
                      <Ja>{pickLocale("ja", r)}</Ja>
                      <Zh>{pickLocale("zh", r)}</Zh>
                      <Ko>{r.ko}</Ko>
                    </p>
                  </li>
                ))}
              </ul>
            </Section>

            <Section eyebrowJa="手順" eyebrowZh="分步指南" eyebrowEn="Step by step" eyebrowKo="단계별 안내">
              <ol className="space-y-3">
                {v.steps.map((s, i) => (
                  <li
                    key={s.en}
                    className="flex items-start gap-4 p-4 rounded-2xl bg-white dark:bg-dark-surface border border-stone-200/60 dark:border-dark-border"
                  >
                    <span className="shrink-0 w-7 h-7 rounded-full bg-sunset-ink text-white text-sm font-semibold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <p className="font-serif text-base text-stone-900 dark:text-stone-100 leading-snug">
                      <En translated>{s.en}</En>
                      <Ja>{pickLocale("ja", s)}</Ja>
                      <Zh>{pickLocale("zh", s)}</Zh>
                      <Ko>{s.ko}</Ko>
                    </p>
                  </li>
                ))}
              </ol>
            </Section>

            <Section eyebrowJa="経験からのヒント" eyebrowZh="经验提示" eyebrowEn="Tips from experience" eyebrowKo="경험에서 나온 팁">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {v.tips.map((t) => (
                  <div
                    key={t.en}
                    className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/20 border border-amber-100/60 dark:border-amber-900/30"
                  >
                    <p className="font-serif text-base text-stone-800 dark:text-stone-200 leading-snug">
                      <En translated>{t.en}</En>
                      <Ja>{pickLocale("ja", t)}</Ja>
                      <Zh>{pickLocale("zh", t)}</Zh>
                      <Ko>{t.ko}</Ko>
                    </p>
                  </div>
                ))}
              </div>
            </Section>

            <Section eyebrowJa="メリット・デメリット" eyebrowZh="优缺点" eyebrowEn="Pros & cons" eyebrowKo="장단점">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100/60 dark:border-emerald-900/30">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-emerald-700 dark:text-emerald-400 mb-3">
                    <En translated>Pros</En>
                    <Ja>メリット</Ja>
                    <Zh>优点</Zh>
                    <Ko>장점</Ko>
                  </p>
                  <ul className="space-y-2">
                    {v.pros.map((p) => (
                      <li
                        key={p.en}
                        className="flex items-start gap-2 text-sm text-stone-700 dark:text-stone-200"
                      >
                        <span className="text-emerald-600 dark:text-emerald-400">
                          +
                        </span>
                        <span>
                          <En translated>{p.en}</En>
                          <Ja>{pickLocale("ja", p)}</Ja>
                          <Zh>{pickLocale("zh", p)}</Zh>
                          <Ko>{p.ko}</Ko>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-5 rounded-2xl bg-rose-50 dark:bg-rose-950/20 border border-rose-100/60 dark:border-rose-900/30">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-rose-700 dark:text-rose-400 mb-3">
                    <En translated>Cons</En>
                    <Ja>デメリット</Ja>
                    <Zh>缺点</Zh>
                    <Ko>단점</Ko>
                  </p>
                  <ul className="space-y-2">
                    {v.cons.map((c) => (
                      <li
                        key={c.en}
                        className="flex items-start gap-2 text-sm text-stone-700 dark:text-stone-200"
                      >
                        <span className="text-rose-700 dark:text-rose-400">
                          −
                        </span>
                        <span>
                          <En translated>{c.en}</En>
                          <Ja>{pickLocale("ja", c)}</Ja>
                          <Zh>{pickLocale("zh", c)}</Zh>
                          <Ko>{c.ko}</Ko>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Section>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <div className="p-5 rounded-2xl bg-white dark:bg-dark-surface border border-stone-200/60 dark:border-dark-border">
              <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-stone-500 dark:text-stone-500 mb-2">
                <En translated>Duration</En>
                <Ja>滞在期間</Ja>
                <Zh>停留期限</Zh>
                <Ko>체류 기간</Ko>
              </p>
              <p className="text-sm text-stone-700 dark:text-stone-200 leading-relaxed">
                <En translated>{v.duration.en}</En>
                <Ja>{pickLocale("ja", v.duration)}</Ja>
                <Zh>{pickLocale("zh", v.duration)}</Zh>
                <Ko>{v.duration.ko}</Ko>
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-white dark:bg-dark-surface border border-stone-200/60 dark:border-dark-border">
              <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-stone-500 dark:text-stone-500 mb-2">
                <En translated>Work rights</En>
                <Ja>就労権</Ja>
                <Zh>工作权利</Zh>
                <Ko>근무 권한</Ko>
              </p>
              <p className="text-sm text-stone-700 dark:text-stone-200 leading-relaxed">
                <En translated>{v.workRights.en}</En>
                <Ja>{pickLocale("ja", v.workRights)}</Ja>
                <Zh>{pickLocale("zh", v.workRights)}</Zh>
                <Ko>{v.workRights.ko}</Ko>
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-white dark:bg-dark-surface border border-stone-200/60 dark:border-dark-border">
              <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-stone-500 dark:text-stone-500 mb-2">
                <En translated>Study rights</En>
                <Ja>就学権</Ja>
                <Zh>学习权利</Zh>
                <Ko>수학 권한</Ko>
              </p>
              <p className="text-sm text-stone-700 dark:text-stone-200 leading-relaxed">
                <En translated>{v.studyRights.en}</En>
                <Ja>{pickLocale("ja", v.studyRights)}</Ja>
                <Zh>{pickLocale("zh", v.studyRights)}</Zh>
                <Ko>{v.studyRights.ko}</Ko>
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-white dark:bg-dark-surface border border-stone-200/60 dark:border-dark-border">
              <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-stone-500 dark:text-stone-500 mb-2">
                <En translated>Cost</En>
                <Ja>費用</Ja>
                <Zh>费用</Zh>
                <Ko>비용</Ko>
              </p>
              <p className="text-sm text-stone-700 dark:text-stone-200 leading-relaxed">
                <En translated>{v.cost.en}</En>
                <Ja>{pickLocale("ja", v.cost)}</Ja>
                <Zh>{pickLocale("zh", v.cost)}</Zh>
                <Ko>{v.cost.ko}</Ko>
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-white dark:bg-dark-surface border border-stone-200/60 dark:border-dark-border">
              <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-stone-500 dark:text-stone-500 mb-2">
                <En translated>Processing time</En>
                <Ja>処理期間</Ja>
                <Zh>处理时间</Zh>
                <Ko>처리 기간</Ko>
              </p>
              <p className="text-sm text-stone-700 dark:text-stone-200 leading-relaxed">
                <En translated>{v.processingTime.en}</En>
                <Ja>{pickLocale("ja", v.processingTime)}</Ja>
                <Zh>{pickLocale("zh", v.processingTime)}</Zh>
                <Ko>{v.processingTime.ko}</Ko>
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-stone-900 dark:bg-stone-800 text-white border border-stone-800">
              <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-stone-500 mb-3">
                <En translated>Next steps</En>
                <Ja>次のステップ</Ja>
                <Zh>下一步</Zh>
                <Ko>다음 단계</Ko>
              </p>
              <p className="text-sm text-stone-200 leading-relaxed mb-4">
                <En translated>{v.nextSteps.en}</En>
                <Ja>{pickLocale("ja", v.nextSteps)}</Ja>
                <Zh>{pickLocale("zh", v.nextSteps)}</Zh>
                <Ko>{v.nextSteps.ko}</Ko>
              </p>
              <ul className="space-y-2">
                {v.links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-sunset-ink hover:underline"
                    >
                      <En translated>{l.label.en} →</En>
                      <Ja>{pickLocale("ja", l.label)} →</Ja>
                      <Zh>{pickLocale("zh", l.label)} →</Zh>
                      <Ko>{l.label.ko} →</Ko>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Other visas */}
        <section className="mt-16 pt-12 border-t border-stone-200/60 dark:border-dark-border">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-stone-500 dark:text-stone-500 mb-6">
            <En translated>Compare other visas</En>
            <Ja>他のビザを比較</Ja>
            <Zh>比较其他签证</Zh>
            <Ko>다른 비자 비교</Ko>
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {visas
              .filter((x) => x.slug !== v.slug)
              .map((other) => (
                <LocaleLink
                  key={other.slug}
                  href={`/visa/${other.slug}`}
                  className="group block p-4 rounded-2xl bg-white dark:bg-dark-surface border border-stone-200/60 dark:border-dark-border hover:border-sunset/40 hover:shadow-md transition-all"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-sunset-ink mb-1.5">
                    {other.code}
                  </p>
                  <p className="font-serif text-sm text-stone-900 dark:text-stone-100 group-hover:text-sunset transition-colors leading-tight">
                    <En translated>{other.name.en}</En>
                    <Ja>{pickLocale("ja", other.name)}</Ja>
                    <Zh>{pickLocale("zh", other.name)}</Zh>
                    <Ko>{other.name.ko}</Ko>
                  </p>
                </LocaleLink>
              ))}
          </div>
        </section>
      </div>

      {/* Structured data for Google rich results.
          - FAQPage schema: questions auto-derived from the visa's own fields
            (duration / workRights / studyRights / cost / processingTime). Zero
            new content needed; rich-result eligible immediately.
          - BreadcrumbList: shows "Home › Visa Guide › Working Holiday (417)"
            path under the page title in SERP. */}
      <JsonLd data={faqLdJson(
              [
                {
                  q: { en: `How long is the ${v.name.en} valid?`, ja: `${v.name.ja ?? v.name.en}の有効期間は？`, zh: `${v.name.zh ?? v.name.en}的有效期是多久？`, ko: `${v.name.ko ?? v.name.en}의 유효 기간은 얼마나 되나요?` },
                  a: { en: v.duration.en },
                },
                {
                  q: { en: `Can I work on the ${v.name.en}?`, ja: `${v.name.ja ?? v.name.en}で働けますか？`, zh: `我可以用${v.name.zh ?? v.name.en}工作吗？`, ko: `${v.name.ko ?? v.name.en}으로 일할 수 있나요?` },
                  a: { en: v.workRights.en },
                },
                {
                  q: { en: `Can I study on the ${v.name.en}?`, ja: `${v.name.ja ?? v.name.en}で勉強できますか？`, zh: `我可以用${v.name.zh ?? v.name.en}学习吗？`, ko: `${v.name.ko ?? v.name.en}으로 공부할 수 있나요?` },
                  a: { en: v.studyRights.en },
                },
                {
                  q: { en: `How much does the ${v.name.en} cost?`, ja: `${v.name.ja ?? v.name.en}の費用はいくらですか？`, zh: `${v.name.zh ?? v.name.en}需要多少钱？`, ko: `${v.name.ko ?? v.name.en} 비용은 얼마인가요?` },
                  a: { en: v.cost.en },
                },
                {
                  q: { en: `How long does ${v.name.en} processing take?`, ja: `${v.name.ja ?? v.name.en}の審査にどのくらいかかりますか？`, zh: `${v.name.zh ?? v.name.en}的审理需要多长时间？`, ko: `${v.name.ko ?? v.name.en} 처리는 얼마나 걸리나요?` },
                  a: { en: v.processingTime.en },
                },
                {
                  q: { en: `Who is the ${v.name.en} for?`, ja: `${v.name.ja ?? v.name.en}は誰のためですか？`, zh: `${v.name.zh ?? v.name.en}适合谁？`, ko: `${v.name.ko ?? v.name.en}은 누구를 위한 건가요?` },
                  a: { en: v.audience.en },
                },
              ],
              `visa/${slug}`,
              locale
            )} />

    </div>
  );
}
