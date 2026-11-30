import {En, Ja, Ko, Zh} from "@/components/LangBlocks";

/**
 * Dated freshness line for money and legal pages.
 *
 * Every figure on these pages has an expiry: fares, fees, wage rates and notice
 * periods all move. A visible checked-date makes the next drift obvious to a
 * reader and to us, instead of letting a 2024 number sit under a 2026 headline.
 */
export default function FactCheckNote({checked}: {checked: string}) {
  return (
    <p className="text-xs text-stone-500 dark:text-stone-400 mb-6">
      <En translated>{`Figures checked against official sources and current as at ${checked}.`}</En>
      <Ja>{`数値は公式情報源と照合済み、${checked}時点で有効です。`}</Ja>
      <Zh>{`数字已对照官方来源核实，截至${checked}有效。`}</Zh>
      <Ko>{`수치는 공식 출처와 대조해 검증했으며 ${checked} 기준입니다.`}</Ko>
    </p>
  );
}
