import type { Metadata } from "next";
import { headers } from "next/headers";
import { seoFor, withSeo } from "@/lib/seo";
import { En, Ja, Ko, Zh } from "@/components/LangBlocks";
import { SplitParagraph } from "@/components/Readable";
import { pickLocale, type Lang } from "@/lib/locale";
import { ABOUT_SECTIONS, ABOUT_HERO, ABOUT_META } from "./data";
import { ABOUT_PROJECTS } from "./projects";
import LocaleLink from "@/components/LocaleLink";


// Per request, so a Japanese reader searching for this site does not meet an English title.
// The canonical and hreflang come from the root layout, which reads the same header.
export async function generateMetadata(): Promise<Metadata> {
  const locale = ((await headers()).get("x-am-locale") ?? "en") as Lang;
  return withSeo(
    {
      ...seoFor("/about", locale),
      title: pickLocale(locale, ABOUT_META.title),
      description: pickLocale(locale, ABOUT_META.description),
    },
    "/about"
  );
}

const bodySections = ABOUT_SECTIONS;

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <header className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-20">
        <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-sunset-ink mb-3">
          <En translated>{ABOUT_HERO.eyebrow.en}</En>
          <Ja>{ABOUT_HERO.eyebrow.ja}</Ja>
          <Zh>{ABOUT_HERO.eyebrow.zh}</Zh>
          <Ko>{ABOUT_HERO.eyebrow.ko}</Ko>
        </p>
        <h1 className="font-serif text-4xl md:text-6xl text-stone-900 dark:text-stone-100 leading-[0.95] mb-4">
          <En translated>{ABOUT_HERO.h1.en}</En>
          <Ja>{ABOUT_HERO.h1.ja}</Ja>
          <Zh>{ABOUT_HERO.h1.zh}</Zh>
          <Ko>{ABOUT_HERO.h1.ko}</Ko>
        </h1>
        <p className="text-stone-600 dark:text-stone-400 leading-relaxed text-lg max-w-2xl">
          <En translated>{ABOUT_HERO.subtitle.en}</En>
          <Ja>{ABOUT_HERO.subtitle.ja}</Ja>
          <Zh>{ABOUT_HERO.subtitle.zh}</Zh>
          <Ko>{ABOUT_HERO.subtitle.ko}</Ko>
        </p>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pb-16 space-y-10">
        {bodySections.map((s, i) => (
          <section key={s.id} className={`reveal reveal-delay-${(i % 5) + 1}`}>
            <div className="flex items-start gap-3 mb-3">
              <span className="text-2xl shrink-0">{s.emoji}</span>
              <div>
                <h2 className="font-serif text-2xl md:text-3xl text-stone-900 dark:text-stone-100 leading-tight">
                  <En translated>{s.title.en}</En>
                  <Ja>{s.title.ja}</Ja>
                  <Zh>{s.title.zh}</Zh>
                  <Ko>{s.title.ko}</Ko>
                </h2>
                <p className="text-sm text-stone-500 dark:text-stone-400 mt-0.5">
                  <En translated>{s.desc.en}</En>
                  <Ja>{s.desc.ja}</Ja>
                  <Zh>{s.desc.zh}</Zh>
                  <Ko>{s.desc.ko}</Ko>
                </p>
              </div>
            </div>
            <div className="text-stone-600 dark:text-stone-400 leading-relaxed text-base md:text-lg space-y-3">
                {s.body.map((p, j) => (
                  <SplitParagraph key={j} en={p.en} ja={p.ja} zh={p.zh} ko={p.ko} />
                ))}
            </div>
          </section>
        ))}

        {/* Projects - merged in from the old My Projects page */}
        <section id="projects" className="reveal">
          <div className="flex items-start gap-3 mb-3">
            <div>
              <h2 className="font-serif text-2xl md:text-3xl text-stone-900 dark:text-stone-100 leading-tight">
                <En translated>{ABOUT_PROJECTS.title.en}</En>
                <Ja>{ABOUT_PROJECTS.title.ja}</Ja>
                <Zh>{ABOUT_PROJECTS.title.zh}</Zh>
                <Ko>{ABOUT_PROJECTS.title.ko}</Ko>
              </h2>
              <p className="text-sm text-stone-500 dark:text-stone-400 mt-0.5">
                <En translated>{ABOUT_PROJECTS.desc.en}</En>
                <Ja>{ABOUT_PROJECTS.desc.ja}</Ja>
                <Zh>{ABOUT_PROJECTS.desc.zh}</Zh>
                <Ko>{ABOUT_PROJECTS.desc.ko}</Ko>
              </p>
            </div>
          </div>
          <p className="text-stone-600 dark:text-stone-400 leading-relaxed text-base md:text-lg mb-5">
            <En translated>{ABOUT_PROJECTS.intro.en}</En>
            <Ja>{ABOUT_PROJECTS.intro.ja}</Ja>
            <Zh>{ABOUT_PROJECTS.intro.zh}</Zh>
            <Ko>{ABOUT_PROJECTS.intro.ko}</Ko>
          </p>
          <div className="space-y-5">
            {ABOUT_PROJECTS.tools.map((tool, i) => (
              <article
                key={tool.id}
                className={`reveal reveal-delay-${(i % 5) + 1} ${tool.accent} border rounded-2xl p-6 md:p-7`}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <h3 className="font-serif text-xl md:text-2xl text-stone-900 dark:text-stone-100">{tool.title}</h3>
                      <span className="text-[10px] font-medium uppercase tracking-[0.2em] px-2.5 py-1 rounded-full border border-current/20 text-stone-600 dark:text-stone-300 bg-white/60 dark:bg-dark-surface/60">
                        {tool.badge}
                      </span>
                    </div>
                    <p className="font-serif text-base text-stone-700 dark:text-stone-300 italic mb-2">
                      <En translated>{tool.headline.en}</En>
                      <Ja>{tool.headline.ja}</Ja>
                      <Zh>{tool.headline.zh}</Zh>
                      <Ko>{tool.headline.ko}</Ko>
                    </p>
                    <SplitParagraph
                      className="text-sm md:text-base text-stone-600 dark:text-stone-400 leading-relaxed mb-3"
                      en={tool.desc.en}
                      ja={tool.desc.ja}
                      zh={tool.desc.zh}
                      ko={tool.desc.ko}
                    />
                    <SplitParagraph
                      className="text-sm md:text-base text-stone-700 dark:text-stone-300 leading-relaxed mb-3"
                      en={tool.origins.en}
                      ja={tool.origins.ja}
                      zh={tool.origins.zh}
                      ko={tool.origins.ko}
                    />
                  </div>
                </div>
                <ul className="space-y-1.5 mb-4">
                  {tool.features.en.map((f, fi) => (
                    <li key={fi} className="flex items-start gap-2 text-sm text-stone-600 dark:text-stone-400">
                      <span className="text-sage-ink shrink-0 mt-0.5">✓</span>
                      <En translated>{f}</En>
                      <Ja>{tool.features.ja[fi] ?? f}</Ja>
                      <Zh>{tool.features.zh[fi] ?? f}</Zh>
                      <Ko>{tool.features.ko[fi] ?? f}</Ko>
                    </li>
                  ))}
                </ul>
                <p className="text-xs font-medium text-sunset-ink mb-4">
                  ✦ <En translated>{tool.highlight.en}</En>
                  <Ja>{tool.highlight.ja}</Ja>
                  <Zh>{tool.highlight.zh}</Zh>
                  <Ko>{tool.highlight.ko}</Ko>
                </p>
                <a
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-medium text-sm px-5 py-2.5 rounded-full bg-sunset-ink text-white hover:bg-sunset-light transition-colors shadow-sm"
                >
                  <En translated>{tool.visit.en}</En>
                  <Ja>{tool.visit.ja}</Ja>
                  <Zh>{tool.visit.zh}</Zh>
                  <Ko>{tool.visit.ko}</Ko>
                  <span>→</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* Contact */}
        
        <div className="text-center pt-2">
          <LocaleLink href="/" className="text-sm text-sunset-ink hover:underline">
            ← Back to AussieGuides
          </LocaleLink>
        </div>
      </div>


    </div>
  );
}
