// /journey/arrived — re-uses the existing ArrivedContent component.

import type { Metadata } from "next";
import { headers } from "next/headers";
import { pageMeta } from "@/lib/page-meta";
import { En, Ja, Ko, Zh } from "@/components/LangBlocks";
import { withSeo } from "@/lib/seo";
import ArrivedContent from "@/components/personas/ArrivedContent";
import FactCheckNote from "@/components/FactCheckNote";
import StageHeader from "../StageHeader";

export async function generateMetadata(): Promise<Metadata> {
  // Per request, so the tab title and the search-result headline are in the reader's
  // language. The canonical and hreflang come from the root layout, which reads the same
  // header. `Metadata` is imported by every page that uses withSeo.
  const locale = ((await headers()).get("x-am-locale") ?? "en") as
    Parameters<typeof pageMeta>[1];
  return withSeo({
    title: pageMeta("journey/arrived", locale).title,
    description: pageMeta("journey/arrived", locale).description,
  },
  "journey/arrived"
);
}


export default function ArrivedPage() {
  return (
    <div className="bg-stone-50 dark:bg-darkbg">
      <StageHeader href="/journey/arrived" />
      <section className="bg-stone-50 dark:bg-darkbg">
        <div className="max-w-5xl mx-auto px-6 py-10 md:py-14">
          <div className="bg-white dark:bg-dark-surface rounded-3xl shadow-xl shadow-stone-900/5 dark:shadow-black/30 p-6 md:p-10 border border-stone-100 dark:border-dark-border">
            <FactCheckNote path="/journey/arrived" />
            <ArrivedContent />
          </div>
        </div>
      </section>
    </div>
  );
}
