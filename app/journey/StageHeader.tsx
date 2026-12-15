// The header every Journey stage page shares: eyebrow, page title, one-line promise.
//
// It replaced a full-width white band that held nothing but the eyebrow — a 100px slab of
// white above an all-white page, which is what made the stage pages look unfinished. The
// heading also gives each stage an <h1>, which the pages previously did not have at all.

import { En, Ja, Ko, Zh } from "@/components/LangBlocks";
import { stages, type Stage } from "./stages";

const accents: Record<Stage["accent"], { ink: string; bar: string }> = {
  sky: { ink: "text-sky-800", bar: "bg-sky-400" },
  emerald: { ink: "text-emerald-800", bar: "bg-emerald-400" },
  teal: { ink: "text-teal-800", bar: "bg-teal-400" },
};

export default function StageHeader({ href }: { href: string }) {
  const stage = stages.find((s) => s.href === href);
  if (!stage) return null;
  const c = accents[stage.accent];
  const step = Number(stage.number);

  return (
    <div className="mx-auto max-w-5xl px-6 pt-8 md:pt-12">
      <p className={`text-[10px] font-medium uppercase tracking-[0.3em] ${c.ink}`}>
        <En translated>The Journey · Stage {stage.number}</En>
        <Ja>ジャーニー · ステージ{stage.number}</Ja>
        <Zh>旅程 · 第{stage.number}阶段</Zh>
        <Ko>호주 여정 · {step}단계</Ko>
      </p>

      <h1 className="mt-3 font-serif text-3xl leading-tight text-stone-900 dark:text-stone-100 md:text-4xl">
        <En>{stage.titleEn}</En>
        <Ja>{stage.titleJa ?? stage.titleEn}</Ja>
        <Zh>{stage.titleZh ?? stage.titleEn}</Zh>
        <Ko>{stage.titleKo}</Ko>
      </h1>

      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-600 dark:text-stone-400 md:text-base">
        <En>{stage.messageEn}</En>
        <Ja>{stage.messageJa ?? stage.messageEn}</Ja>
        <Zh>{stage.messageZh ?? stage.messageEn}</Zh>
        <Ko>{stage.messageKo}</Ko>
      </p>

      <div className={`mt-6 h-1 w-16 rounded-full ${c.bar}`} aria-hidden="true" />
    </div>
  );
}
