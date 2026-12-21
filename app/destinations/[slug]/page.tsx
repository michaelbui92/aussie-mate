import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import LocaleLink from "@/components/LocaleLink";
import Image from "next/image";
import { headers } from "next/headers";
import { pickLocale, type Lang } from "@/lib/locale";
import { groupParagraphs } from "@/lib/text-shape";
import { SplitParagraph } from "@/components/Readable";
import { regionLabel } from "@/lib/region-i18n";
import { DEST_TEMPLATES, RELATE_TEMPLATES } from "../i18n";
import { notFound } from "next/navigation";
import {En, Ja, Ko, Zh} from "@/components/LangBlocks";
import { destinations, getDestination } from "../data";
import { seoFor, fitTitle, fitDescription, faqLdJson, articleLdJson } from "@/lib/seo";
import RelatedContent from "@/components/RelatedContent";
import * as Icons from "@/components/Icons";

// Map highlight.icon string -> Icon component. Falls back to a small
// sunset bullet via `null` so adding a new highlight icon doesn't break
// the page. Strings outside the map render the original bullet — safe
// backward-compatible change.
type IconCmp = React.ComponentType<{ className?: string; strokeWidth?: number }>;
const HIGHLIGHT_ICON_MAP: Record<string, IconCmp> = {
  mountain: Icons.Mountain,
  hiking: Icons.Mountain,
  swim: Icons.Waves,
  museum: Icons.Building2,
  wine: Icons.Wine,
  sun: Icons.Sunrise,
  utensils: Icons.ReceiptAlt,
  beach: Icons.Beach,
  whale: Icons.Waves,
  ski: Icons.Mountain,
  wheat: Icons.Tree,
  car: Icons.Car,
};

export async function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

// Unknown slugs must 404 rather than render a 200 shell with no canonical. The status is set in
// proxy.ts, while the response does not exist yet -- `dynamicParams = false` alone does not do
// it: these routes are request-rendered (proxy.ts sets x-am-locale, so the layout reads headers())
// and a dynamic route ignores dynamicParams, so Next streamed the 404 body with a 200 status.
// Measured 2026-11-28: /visa/nope-xyz answered 200 locally and on production. notFound() here --
// in the page or in generateMetadata -- arrives after that status is sent, so keep both: the
// proxy sets the status, this renders the body.
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = getDestination(slug);
  if (!d) notFound(); // renders the 404 body; proxy.ts sets the status
  // The locale the root layout already resolved, so the title and description match the page
  // the reader actually gets. Until now these were built from .en on every locale.
  const locale = ((await headers()).get("x-am-locale") ?? "en") as Lang;
  const t = DEST_TEMPLATES[locale];
  const name = pickLocale(locale, d.name);
  const gettingThere = pickLocale(locale, d.gettingThere);
  // Extract the drive time for the title. The Japanese and Chinese values write it as 時間
  // and 小时 rather than hrs, so those alternatives are matched too.
  const driveTime = gettingThere.match(/(\d+(?:[–-]\d+)?\s*(?:hrs?|hours?|min|時間|小时))/i);
  // The tail of the title used to be a fixed phrase ("Beaches, Walks & Things to Do") on
  // every destination, which read as wrong on the Hunter Valley and the Snowy Mountains and
  // made every result look identical. The destination's own tagline says what the place is.
  // A destination title carries the place name, the drive time and what the place actually is.
  // The last part used to be a fixed phrase ("Beaches, Walks & Things to Do") on every page,
  // which was wrong on the Hunter Valley and the Snowy Mountains and made every result look
  // the same, so it now comes from the destination's own tagline. Taglines run long, and a
  // headline cut at the 60-character mark ends on a stray "&", so the tagline is trimmed to
  // whatever room the name and drive time leave — and dropped rather than left as a fragment
  // when less than 40% of it survives, or when the script has no word breaks to cut at.
  const WIDE = /[\u1100-\u11ff\u3000-\u9fff\uac00-\ud7af\uff00-\uffef]/u;
  const width = (s: string) => [...s].reduce((n, c) => n + (WIDE.test(c) ? 2 : 1), 0);
  const trimTagline = (s: string, max: number) => {
    if (width(s) <= max) return s;
    if (max <= 0) return "";
    let out = "";
    for (const ch of s) {
      if (width(out + ch) > max) break;
      out += ch;
    }
    const cut = out.lastIndexOf(" ");
    if (cut <= 0) return "";                       // no word break: Japanese, or one long word
    let kept = out.slice(0, cut).replace(/[\s,&\uff0c\u3001\u30fb\u2013\u2014-]+$/, "");
    // A cut that lands on a conjunction ("…blowhole & a", "…capital & the") reads as broken,
    // so drop trailing conjunctions and the article behind them.
    kept = kept.replace(/[\s,]*(?:[&\u00b7]|and|or|with|to|for|of|plus)\s*(?:a|an|the)?$/i, "").trim();
    kept = kept.replace(/[\s,&\uff0c\u3001\u30fb\u2013\u2014-]+$/, "");
    // Korean cuts dangle on a connective ("…거리에 있는"), which is worse than saying less.
    if (/(?:있는|이는|하는|최대|그리고|및|와|과|의)$/u.test(kept)) return "";
    return width(kept) >= width(s) * 0.4 ? kept : "";
  };
  const rawTagline = pickLocale(locale, d.tagline).replace(/[\s.\u3002]+$/, "");
  // Order of preference: name + drive time + what it is, then name + what it is, then the
  // name alone. A destination whose tagline says something worth reading (the Hunter Valley's
  // wine, Kiama's blowhole) should lose the drive time before it loses that.
  const build = (withTime: boolean, tag: string) =>
    (withTime ? t.title_time : t.title_plain)
      .replace("{name}", name)
      .replace("{time}", withTime && driveTime ? driveTime[0] : "")
      .replace("{tagline}", tag);
  const bare = (s: string) => s.replace(/[\s\u2014|\uff1a:\uff5c,-]+$/, "");
  // 44 wide-units of headline leaves room for " · AussieGuides" inside what a result shows.
  // 40 rather than 44: the brand suffix is 15 units, and 44 + 15 came back at 62 characters on
  // the longer taglines, which is past the point a result shows.
  const roomFor = (withTime: boolean) => 40 - width(bare(build(withTime, "")));
  let title = "";
  for (const withTime of driveTime ? [true, false] : [false]) {
    const tag = trimTagline(rawTagline, roomFor(withTime));
    if (tag) { title = build(withTime, tag); break; }
    if (!title) title = bare(build(withTime, ""));
  }
  // Build a search-friendly description that front-loads the answer, then cap it: the
  // three parts together ran to 428 characters on Kiama, and Google shows about 155.
  // Split on a sentence end — a full stop followed by a space or the end, or a Japanese or
  // Chinese full stop which has no space after it — so "1–1.5 days" and "~2.5hrs" are not
  // cut at the decimal point. The old split(".") produced "(1–1." live.
  const firstSentence = (s: string) => {
    const clean = s.replace(/\s+/g, " ").trim();
    const at = clean.search(/。|\.(?=\s|$)/);
    return at === -1 ? clean : clean.slice(0, at);
  };
  const shortDesc = firstSentence(pickLocale(locale, d.description));
  return {
    ...seoFor(`/destinations/${slug}`, locale),
    title: fitTitle(title),
    description: fitDescription(
      `${firstSentence(gettingThere)}. ${firstSentence(pickLocale(locale, d.suggestedDays))}. ${shortDesc}`
    ),
  };
}

// Per-destination FAQs — common visitor questions. Surfaced as Google rich
// results (Q&A expandables in SERP) and as visible Q&A at the bottom of
// the page for users who scroll that far.
function buildFaqs(d: ReturnType<typeof getDestination> & {}) {
  if (!d) return [];
  // Questions are templates per locale; answers come from the destination's own localised
  // fields. Both were English (or Korean) only, so the FAQ block and its schema showed
  // English text on the Japanese and Chinese pages.
  const question = (key: "faq_days" | "faq_besttime" | "faq_gettingthere") =>
    (["en", "ko", "ja", "zh"] as const).reduce<Record<string, string>>((acc, l) => {
      acc[l] = DEST_TEMPLATES[l][key].replace("{name}", pickLocale(l, d.name));
      return acc;
    }, {}) as { en: string; ko: string; ja: string; zh: string };
  const answer = (field: "suggestedDays" | "bestTime" | "gettingThere") => ({
    en: d[field].en,
    ko: d[field].ko,
    ja: pickLocale("ja", d[field]),
    zh: pickLocale("zh", d[field]),
  });
  return [
    { q: question("faq_days"), a: answer("suggestedDays") },
    { q: question("faq_besttime"), a: answer("bestTime") },
    { q: question("faq_gettingthere"), a: answer("gettingThere") },
  ];
}

// The per-language arrays run parallel to the English one, so an item is found by index.
// These two sections previously rendered an English block and a Korean block only, and the
// English block was not marked translated, so Japanese and Chinese readers got the English text.
function itemAt<T>(
  list: { en: T[]; ko?: T[]; ja?: T[]; zh?: T[] },
  lang: Lang,
  i: number
): T | undefined {
  return (list[lang] ?? list.en)[i];
}

// The planning copy marks emphasis with **...** — a bold lead-in on each paragraph plus inline
// emphasis, written that way in all four locales (howToGetThere / bestTimeDetailed). Nothing on
// the site converted the marker, so every one of those pages showed the asterisks to the reader.
// Split the string on the marker and wrap the odd-numbered parts in <strong>: the data keeps the
// emphasis the writers intended, and only the render site changes.
function withEmphasis(text?: string) {
  if (!text || !text.includes("**")) return text;
  return text
    .split("**")
    .map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : part));
}

// The long body copy (howToGetThere, bestTimeDetailed) is stored with real paragraph breaks: a
// blank line between paragraphs, up to six of them in one section, in all four locales. The
// renderer put the whole string in a single <p>, and HTML collapses a run of newlines to a single
// space, so every one of those sections arrived as one undifferentiated block of 2,700-4,900
// characters.
// Split the string on the blank line and let each chunk be its own paragraph. A lone newline is a
// line break inside a paragraph rather than a new section, so those are preserved with
// whitespace-pre-line instead of being flattened to a space.
function bodyParagraphs(text?: string): string[] {
  if (!text) return [];
  return text
    .split(/\n[ \t]*\n/)
    .map((block) => block.trim())
    .filter(Boolean);
}

// Shared renderer for multi-paragraph body copy. Keeps withEmphasis applied inside each paragraph
// so the **Label:** lead-ins still render bold — they read as inline headings once the paragraphs
// are separated. Used by the howToGetThere and bestTimeDetailed blocks; anything else that renders
// a long data string into a single element should use it too.
const BODY_COPY = "text-stone-700 dark:text-stone-300 text-sm leading-relaxed";

function BodyParagraphs({ text, className, lang }: { text?: string; className: string; lang: Lang }) {
  // A blank line is a paragraph break the author intended; inside one of those blocks a 176-word wall
  // is still a wall, so each block is regrouped into paragraphs of about 26 words (English/Korean) at
  // sentence boundaries. No copy is touched - only where the breaks fall.
  const blocks = bodyParagraphs(text).flatMap((block) => {
    const chunks = groupParagraphs(block, lang);
    // Keep authored bold spans intact when a sentence boundary cuts through one. Leave malformed
    // source paragraphs unchanged rather than joining them to the next authored paragraph.
    if ((block.match(/\*\*/g)?.length ?? 0) % 2 !== 0) return chunks;
    const balanced: string[] = [];
    let pending = "";
    let open = false;
    let offset = 0;
    for (const chunk of chunks) {
      const position = block.indexOf(chunk, offset);
      const separator = block.slice(offset, position);
      offset = position + chunk.length;
      pending = pending ? pending + separator + chunk : chunk;
      if ((chunk.match(/\*\*/g)?.length ?? 0) % 2 !== 0) open = !open;
      if (!open) {
        balanced.push(pending);
        pending = "";
      }
    }
    return balanced;
  });
  if (blocks.length === 0) return null;
  return (
    <div className="space-y-3">
      {blocks.map((block, i) => (
        <p key={i} className={`${className} whitespace-pre-line`}>
          {withEmphasis(block)}
        </p>
      ))}
    </div>
  );
}

export default async function DestinationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const d = getDestination(slug);
  if (!d) notFound();
  const faqs = buildFaqs(d);
  // The locale the root layout resolved, so the FAQPage and Article schema render in the
  // reader's language. Both blocks previously hard-coded English.
  const locale = ((await headers()).get("x-am-locale") ?? "en") as Lang;

  return (
    <div className="bg-stone-50 dark:bg-darkbg min-h-screen">
      {/* Hero */}
      <PageHero image={d.heroImg} alt={pickLocale(locale, d.name)} gradient="bg-[linear-gradient(to_top,rgba(12,10,9,0.7),rgba(12,10,9,0.15)_45%,transparent_80%),linear-gradient(to_right,rgba(12,10,9,0.68),rgba(12,10,9,0.22)_50%,transparent)]">
          <LocaleLink
            href="/destinations"
            className="inline-flex items-center gap-2 text-white/85 hover:text-white text-[11px] uppercase tracking-[0.18em] mb-5 transition-colors hero-text-shadow"
          >
            ← <En translated>All destinations</En><Ja>すべての目的地</Ja><Zh>全部目的地</Zh><Ko>전체 여행지</Ko>
          </LocaleLink>
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-white/85 mb-3 hero-text-shadow">
            <En translated>{d.region}</En>
            <Ja>{regionLabel("ja", d.region)}</Ja>
            <Zh>{regionLabel("zh", d.region)}</Zh>
            <Ko>{regionLabel("ko", d.region)}</Ko>
          </p>
          <h1 className="font-serif text-5xl md:text-7xl text-white leading-[0.95] mb-4">
            <En translated>{d.name.en}</En>
            <Ja>{pickLocale("ja", d.name)}</Ja>
            <Zh>{pickLocale("zh", d.name)}</Zh>
            <Ko>{d.name.ko}</Ko>
          </h1>
          <p className="text-white/90 text-base md:text-lg max-w-xl leading-relaxed hero-text-shadow">
            <En translated>{d.tagline.en}</En>
            <Ja>{pickLocale("ja", d.tagline)}</Ja>
            <Zh>{pickLocale("zh", d.tagline)}</Zh>
            <Ko>{d.tagline.ko}</Ko>
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <a href="#things-to-do"
               className="inline-flex items-center gap-1.5 rounded-full bg-sunset px-4 py-2 text-sm font-semibold text-stone-950 hover:bg-sunset-light transition-colors">
              <En translated>Things to do</En><Ja>やること</Ja><Zh>可以做的事</Zh><Ko>할 일</Ko>
            </a>
            <a href="#getting-there"
               className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-white/70 px-4 py-2 text-sm font-medium text-white hover:bg-white/15 transition-colors">
              <En translated>How to get there</En><Ja>行き方</Ja><Zh>怎么去</Zh><Ko>가는 방법</Ko>
            </a>
          </div>
      </PageHero>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] gap-8 md:gap-12 items-start">
          {/* Main content */}
          <div className="space-y-10 min-w-0">
            {/* Description */}
            <section className="reveal">
              <div className="mb-3">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">
                  <En translated>About this place</En>
                  <Ja>この場所について</Ja>
                  <Zh>关于这个地方</Zh>
                  <Ko>이곳에 대해</Ko>
                </h2>
                {d && d.lastUpdated && (
                  <p className="mt-1 mb-4 text-[11px] text-stone-500 dark:text-stone-400">
                    <En translated>Last updated: {new Date(d.lastUpdated).toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' })}</En>
                    <Ja>最終更新日：{new Date(d.lastUpdated).toLocaleDateString('ja-JP')}</Ja>
                    <Zh>最后更新：{new Date(d.lastUpdated).toLocaleDateString('zh-CN')}</Zh>
                    <Ko>최종 업데이트: {new Date(d.lastUpdated).toLocaleDateString('ko-KR')}</Ko>
                  </p>
                )}
              </div>
              <SplitParagraph
                className="font-serif text-lg md:text-xl text-stone-800 dark:text-stone-200 leading-relaxed max-w-[62ch]"
                en={d.description.en}
                ja={pickLocale("ja", d.description)}
                zh={pickLocale("zh", d.description)}
                ko={d.description.ko}
              />
            </section>

            {/* Highlights */}
            <section id="things-to-do" className="reveal scroll-mt-24">
              <h2 className="pt-6 border-t border-stone-200/70 dark:border-dark-border text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400 mb-5">
                <En translated>Highlights</En>
                <Ja>ハイライト</Ja>
                <Zh>亮点</Zh>
                <Ko>하이라이트</Ko>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {d.highlights.map((h, i) => {
                  const Icon = h.icon && HIGHLIGHT_ICON_MAP[h.icon];
                  return (
                    <div
                      key={h.en}
                      className={`reveal reveal-delay-${(i % 5) + 1} flex items-start gap-3 p-4 rounded-xl bg-white dark:bg-dark-surface border border-stone-200/70 dark:border-dark-border hover:border-sunset/50 hover:shadow-sm transition-all`}
                    >
                      {Icon ? (
                        <Icon className="shrink-0 w-5 h-5 text-sunset-ink mt-0.5" strokeWidth={2} />
                      ) : (
                        <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-sunset mt-2.5" />
                      )}
                      <p className="font-serif text-base text-stone-900 dark:text-stone-100 leading-snug">
                        <En translated>{h.en}</En>
                        <Ja>{pickLocale("ja", h)}</Ja>
                        <Zh>{pickLocale("zh", h)}</Zh>
                        <Ko>{h.ko}</Ko>
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Attractions — deeper dive with time + cost. Renders only when
                the destination has the optional `attractions` field populated,
                so older entries without it are unaffected. */}
            {d.attractions && d.attractions.length > 0 && (
              <section className="reveal">
                <h2 className="pt-6 border-t border-stone-200/70 dark:border-dark-border text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400 mb-2">
                  <En translated>Attractions</En>
                  <Ja>見どころ</Ja>
                  <Zh>景点</Zh>
                  <Ko>주요 명소</Ko>
                </h2>
                <p className="text-sm text-stone-500 dark:text-stone-400 mb-5 max-w-2xl">
                  <En translated>What to see, how long to spend, and roughly what it costs.</En>
                  <Ja>何を見るか、どのくらい滞在するか、おおよその費用。</Ja>
                  <Zh>看什么、待多久，以及大致的花费。</Zh>
                  <Ko>볼 거리, 머무를 시간, 대략적인 비용.</Ko>
                </p>
                <div className="space-y-3">
                  {d.attractions.map((a, i) => (
                    <div
                      key={a.name.en}
                      className={`reveal reveal-delay-${(i % 5) + 1} p-5 rounded-xl bg-white dark:bg-dark-surface border border-stone-200/70 dark:border-dark-border hover:border-sunset/50 hover:shadow-sm transition-all`}
                    >
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <h3 className="font-serif text-lg md:text-xl text-stone-900 dark:text-stone-100 leading-snug">
                          <En translated>{a.name.en}</En>
                          <Ja>{pickLocale("ja", a.name)}</Ja>
                          <Zh>{pickLocale("zh", a.name)}</Zh>
                          <Ko>{a.name.ko}</Ko>
                        </h3>
                        <div className="shrink-0 flex flex-col items-end gap-0.5 text-[11px] uppercase tracking-wider">
                          <span className="text-sunset-ink font-semibold">
                            <En translated>{a.time.en}</En>
                            <Ja>{pickLocale("ja", a.time)}</Ja>
                            <Zh>{pickLocale("zh", a.time)}</Zh>
                            <Ko>{a.time.ko}</Ko>
                          </span>
                          <span className="text-stone-500 dark:text-stone-400 font-medium">
                            <En translated>{a.cost.en}</En>
                            <Ja>{pickLocale("ja", a.cost)}</Ja>
                            <Zh>{pickLocale("zh", a.cost)}</Zh>
                            <Ko>{a.cost.ko}</Ko>
                          </span>
                        </div>
                      </div>
                      <SplitParagraph
                        className="text-stone-600 dark:text-stone-400 text-sm leading-relaxed"
                        en={a.blurb.en}
                        ja={pickLocale("ja", a.blurb)}
                        zh={pickLocale("zh", a.blurb)}
                        ko={a.blurb.ko}
                      />
                    </div>
                  ))}
                </div>
              </section>
            )}
            
            {/* How to get there — detailed. Expands on the sidebar summary. */}
            {d.howToGetThere && (
              <section className="reveal">
                <h2 className="pt-6 border-t border-stone-200/70 dark:border-dark-border text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400 mb-3">
                  <En translated>How to get there</En>
                  <Ja>行き方</Ja>
                  <Zh>如何到达</Zh>
                  <Ko>가는 방법</Ko>
                </h2>
                <div className="p-5 rounded-2xl bg-white dark:bg-dark-surface border border-stone-200/60 dark:border-dark-border">
                  <En translated>
                    <BodyParagraphs text={d.howToGetThere.en} className={BODY_COPY} lang="en" />
                  </En>
                  <Ja>
                    <BodyParagraphs text={pickLocale("ja", d.howToGetThere)} className={BODY_COPY} lang="ja" />
                  </Ja>
                  <Zh>
                    <BodyParagraphs text={pickLocale("zh", d.howToGetThere)} className={BODY_COPY} lang="zh" />
                  </Zh>
                  <Ko>
                    <BodyParagraphs text={d.howToGetThere.ko} className={BODY_COPY} lang="ko" />
                  </Ko>
                </div>
              </section>
            )}

            {/* Best time to visit — detailed season breakdown */}
            {d.bestTimeDetailed && (
              <section className="reveal">
                <h2 className="pt-6 border-t border-stone-200/70 dark:border-dark-border text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400 mb-3">
                  <En translated>Best time to visit</En>
                  <Ja>訪れるのに最適な時期</Ja>
                  <Zh>最佳游览时间</Zh>
                  <Ko>방문 최적기</Ko>
                </h2>
                <div className="p-5 rounded-2xl bg-gradient-to-br from-amber-50 to-amber-100/50 dark:from-amber-950/30 dark:to-amber-900/20 border border-amber-100/60 dark:border-amber-900/30">
                  <En translated>
                    <BodyParagraphs text={d.bestTimeDetailed.en} className={BODY_COPY} lang="en" />
                  </En>
                  <Ja>
                    <BodyParagraphs text={pickLocale("ja", d.bestTimeDetailed)} className={BODY_COPY} lang="ja" />
                  </Ja>
                  <Zh>
                    <BodyParagraphs text={pickLocale("zh", d.bestTimeDetailed)} className={BODY_COPY} lang="zh" />
                  </Zh>
                  <Ko>
                    <BodyParagraphs text={d.bestTimeDetailed.ko} className={BODY_COPY} lang="ko" />
                  </Ko>
                </div>
              </section>
            )}

            {/* Top things to do — curated 5-10 picks */}
            {d.topThingsToDo && d.topThingsToDo.en.length > 0 && (() => {
              const ttd = d.topThingsToDo!;
              return (
              <section className="reveal">
                <h2 className="pt-6 border-t border-stone-200/70 dark:border-dark-border text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400 mb-5">
                  <En translated>Top things to do</En>
                  <Ja>おすすめのアクティビティ</Ja>
                  <Zh>必做之事</Zh>
                  <Ko>추천 활동</Ko>
                </h2>
                <div className="space-y-4">
                  {ttd.en.map((item, i) => (
                    <div
                      key={item.title}
                      className={`reveal reveal-delay-${(i % 5) + 1} p-5 rounded-xl bg-white dark:bg-dark-surface border border-stone-200/70 dark:border-dark-border hover:border-sunset/50 hover:shadow-sm transition-all`}
                    >
                      <h3 className="font-serif text-base md:text-lg text-stone-900 dark:text-stone-100 mb-2 leading-snug">
                        <En translated>{i + 1}. {item.title}</En>
                        <Ja>{i + 1}. {itemAt(ttd, "ja", i)?.title}</Ja>
                        <Zh>{i + 1}. {itemAt(ttd, "zh", i)?.title}</Zh>
                        <Ko>{i + 1}. {itemAt(ttd, "ko", i)?.title}</Ko>
                      </h3>
                      <SplitParagraph
                        className="text-stone-600 dark:text-stone-400 text-sm leading-relaxed"
                        en={item.description}
                        ja={itemAt(ttd, "ja", i)?.description ?? item.description}
                        zh={itemAt(ttd, "zh", i)?.description ?? item.description}
                        ko={itemAt(ttd, "ko", i)?.description ?? item.description}
                      />
                    </div>
                  ))}
                </div>
              </section>
              );
            })()}

            {/* Pro tips — insider knowledge */}
            {d.proTips && d.proTips.en.length > 0 && (() => {
              const pt = d.proTips!;
              return (
              <section className="reveal">
                <h2 className="pt-6 border-t border-stone-200/70 dark:border-dark-border text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400 mb-5">
                  <En translated>Pro tips</En>
                  <Ja>プロのヒント</Ja>
                  <Zh>内行贴士</Zh>
                  <Ko>전문가 팁</Ko>
                </h2>
                <div className="space-y-4">
                  {pt.en.map((item, i) => (
                    <div
                      key={item.tip}
                      className={`reveal reveal-delay-${(i % 5) + 1} p-5 rounded-2xl bg-white dark:bg-dark-surface border border-stone-200/60 dark:border-dark-border`}
                    >
                      <h3 className="font-serif text-base md:text-lg text-stone-900 dark:text-stone-100 mb-2 leading-snug">
                        <En translated>{item.tip}</En>
                        <Ja>{itemAt(pt, "ja", i)?.tip}</Ja>
                        <Zh>{itemAt(pt, "zh", i)?.tip}</Zh>
                        <Ko>{itemAt(pt, "ko", i)?.tip}</Ko>
                      </h3>
                      <SplitParagraph
                        className="text-stone-600 dark:text-stone-400 text-sm leading-relaxed"
                        en={item.detail}
                      

                      ja={itemAt(pt, "ja", i)?.detail ?? item.detail}
                      zh={itemAt(pt, "zh", i)?.detail ?? item.detail}
                      ko={itemAt(pt, "ko", i)?.detail ?? item.detail}
                      />
                    </div>
                  ))}
                </div>
              </section>
              );
            })()}

            {/* FAQ — answers the three most-asked visitor questions */}
            <section className="reveal">
              <h2 className="pt-6 border-t border-stone-200/70 dark:border-dark-border text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400 mb-5">
                <En translated>Plan your trip</En>
                <Ja>旅の計画</Ja>
                <Zh>规划你的行程</Zh>
                <Ko>여행 계획</Ko>
              </h2>
              <div className="space-y-4">
                {faqs.map((faq, i) => (
                  <div
                    key={i}
                    className={`reveal reveal-delay-${(i % 5) + 1} p-5 rounded-2xl bg-white dark:bg-dark-surface border border-stone-200/60 dark:border-dark-border`}
                  >
                    <h2 className="font-serif text-base md:text-lg text-stone-900 dark:text-stone-100 mb-2 leading-snug">
                      <En translated>{faq.q.en}</En>
                      <Ja>{pickLocale("ja", faq.q)}</Ja>
                      <Zh>{pickLocale("zh", faq.q)}</Zh>
                      <Ko>{faq.q.ko}</Ko>
                    </h2>
                    <p className="text-stone-600 dark:text-stone-400 text-sm md:text-base leading-relaxed">
                      <En translated>{faq.a.en}</En>
                      <Ja>{pickLocale("ja", faq.a)}</Ja>
                      <Zh>{pickLocale("zh", faq.a)}</Zh>
                      <Ko>{faq.a.ko}</Ko>
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar — logistics first (Getting there is the first implicit
              question after choosing a destination). Best time + suggested
              stay follow as day-planning details. */}
          <div className="space-y-4 lg:sticky lg:top-24">
            <div id="getting-there" className="reveal scroll-mt-24 p-5 rounded-xl bg-white dark:bg-dark-surface border border-stone-200 dark:border-dark-border border-l-[3px] border-l-sunset">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-900 dark:text-stone-100 mb-2">
                <En translated>Getting there</En>
                <Ja>アクセス</Ja>
                <Zh>如何前往</Zh>
                <Ko>가는 방법</Ko>
              </h2>
              <p className="text-stone-700 dark:text-stone-300 text-[14px] leading-relaxed">
                <En translated>{d.gettingThere.en}</En>
                <Ja>{pickLocale("ja", d.gettingThere)}</Ja>
                <Zh>{pickLocale("zh", d.gettingThere)}</Zh>
                <Ko>{d.gettingThere.ko}</Ko>
              </p>
            </div>

            <div className="reveal p-5 rounded-xl bg-white dark:bg-dark-surface border border-stone-200 dark:border-dark-border">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-900 dark:text-stone-100 mb-2">
                <En translated>Best time to visit</En>
                <Ja>訪れるのに最適な時期</Ja>
                <Zh>最佳游览时间</Zh>
                <Ko>방문 최적기</Ko>
              </p>
              <p className="text-stone-700 dark:text-stone-300 text-[14px] leading-relaxed">
                <En translated>{d.bestTime.en}</En>
                <Ja>{pickLocale("ja", d.bestTime)}</Ja>
                <Zh>{pickLocale("zh", d.bestTime)}</Zh>
                <Ko>{d.bestTime.ko}</Ko>
              </p>
            </div>

            <div className="reveal p-5 rounded-xl bg-white dark:bg-dark-surface border border-stone-200 dark:border-dark-border">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-900 dark:text-stone-100 mb-2">
                <En translated>Suggested stay</En>
                <Ja>おすすめの滞在期間</Ja>
                <Zh>建议停留时间</Zh>
                <Ko>권장 일정</Ko>
              </p>
              <p className="text-stone-700 dark:text-stone-300 text-[14px] leading-relaxed">
                <En translated>{d.suggestedDays.en}</En>
                <Ja>{pickLocale("ja", d.suggestedDays)}</Ja>
                <Zh>{pickLocale("zh", d.suggestedDays)}</Zh>
                <Ko>{d.suggestedDays.ko}</Ko>
              </p>
            </div>
          </div>
        </div>

        {/* Other destinations */}
        <section className="mt-16 pt-12 border-t border-stone-200/60 dark:border-dark-border">
          <h2 className="pt-6 border-t border-stone-200/70 dark:border-dark-border text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400 mb-6">
            <En translated>More places to explore</En>
            <Ja>もっと探せる場所</Ja>
            <Zh>更多值得探索的地方</Zh>
            <Ko>더 많은 여행지</Ko>
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {(d && d.relatedDestinations 
              ? d.relatedDestinations.map(slug => destinations.find(dest => dest.slug === slug)).filter(Boolean)
              : destinations.filter(x => x.slug !== d?.slug).slice(0, 5)
            ).map((other, i) => (
              other && (
                <LocaleLink
                  key={other.slug}
                  href={`/destinations/${other.slug}`}
                  className={`reveal reveal-delay-${(i % 5) + 1} group block`}
                >
                  <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-stone-900 shadow-sm group-hover:shadow-xl transition-shadow">
                    <Image
                      src={other.cardImg}
                      alt={pickLocale(locale, other.name)}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
                      <p className="font-serif text-sm leading-tight">
                        <En translated>{other.name.en}</En>
                        <Ja>{pickLocale("ja", other.name)}</Ja>
                        <Zh>{pickLocale("zh", other.name)}</Zh>
                        <Ko>{other.name.ko}</Ko>
                      </p>
                    </div>
                  </div>
                </LocaleLink>
              )
            ))}
          </div>
        </section>
      </div>

      {/* Internal-link context — destination → trip planning */}
      <RelatedContent
        items={[
          {
            href: "/tourist",
            title: { en: "Plan your Sydney trip", ja: "シドニー旅行を計画する", zh: "规划你的悉尼之行", ko: "시드니 여행 계획" },
            // Personalise by trip length: day/weekend copy reads as a
            // specific invitation, not a generic "use X as a trip".
            // Korean copy mirrors the same intent.
            description: {
              // English, Japanese and Chinese come from the generated template set; the Korean
              // copy stays here. One sentence per trip length, personalised with the place name.
              en: RELATE_TEMPLATES.en[d.tripLength].replace("{name}", d.name.en),
              ja: RELATE_TEMPLATES.ja[d.tripLength].replace("{name}", pickLocale("ja", d.name)),
              zh: RELATE_TEMPLATES.zh[d.tripLength].replace("{name}", pickLocale("zh", d.name)),
              ko: (() => {
                if (d.tripLength === "day") {
                  return `시드니 베이스에서 ${d.name.ko} 당일치기 — 기차, 아침 일정, 주요 전망대까지 짜보세요.`;
                }
                if (d.tripLength === "weekend") {
                  return `시드니에서 ${d.name.ko} 주말 여행 — 1박, 두 끼, 핵심 장소, 그리고 일요일 아침 산책.`;
                }
                if (d.tripLength === "longer") {
                  return `${d.name.ko}은 3일 이상 충분 — 긴 일정에서만 보이는 명소가 있습니다.`;
                }
                return `${d.name.ko}은 진짜 여행 — 항공 또는 운전으로, 일주일을 잡고 천천히 즐기세요.`;
              })(),
            },
          },
          {
            href: "/transport",
            title: { en: "Getting around", ja: "移動手段", zh: "出行交通", ko: "이동 수단" },
            description: {
              en: "Opal cards, train timetables, and car-hire tips for regional trips.", ja: "Opalカード、電車の時刻表、地方旅行のためのレンタカーのヒント。", zh: "Opal卡、火车时刻表，以及地区旅行的租车建议。",
              ko: "오팔 카드, 기차 시간표, 지방 여행을 위한 자동차 렌탈 팁.",
            },
          },
          {
            href: "/finance",
            title: { en: "Budget for the trip", ja: "旅行の予算", zh: "旅行预算", ko: "여행 예산" },
            description: {
              en: "Daily costs for couples, solo travellers, and families across NSW.", ja: "カップル、単身旅行者、家族のNSW各地での1日あたりの費用。", zh: "情侣、独行旅客和家庭在新南威尔士州各地的每日开销。",
              ko: "커플, 1인 여행자, 가족의 NSW 일일 비용.",
            },
          },
        ]}
      />

      {/* JSON-LD: Article + FAQPage + BreadcrumbList */}
      <JsonLd data={articleLdJson({
              path: `destinations/${d.slug}`,
              headline: `${pickLocale(locale, d.name)} — ${pickLocale(locale, d.tagline)}`,
              description: pickLocale(locale, d.description),
              locale,
            })} />
      <JsonLd data={faqLdJson(faqs.map(f => ({ q: f.q, a: f.a })), `destinations/${d.slug}`, locale)} />

    </div>
  );
}