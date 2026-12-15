import { En, Ja, Ko, Zh } from "@/components/LangBlocks";
import { CONTENT_DATES, CONTENT_DATE_FALLBACK } from "@/lib/content-dates";

/**
 * Dated freshness line for money and legal pages.
 *
 * Every figure on these pages has an expiry: fares, fees, wage rates and notice
 * periods all move. A visible checked-date makes the next drift obvious to a
 * reader and to us, instead of letting a 2024 number sit under a 2026 headline.
 *
 * Pass `path` (the route, e.g. "/transport") and the date comes from
 * content-dates.ts, which is generated from the last commit that touched the
 * page's content — so it cannot drift from the copy the way a hand-typed date
 * does. `checked` stays for the rare case with no entry in that map.
 */

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** "2026-12-13" -> "13 December 2026", without depending on the server's locale. */
export function longDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d || !MONTHS[m - 1]) return iso;
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

/** The same date written the way each language writes dates. */
function dateFor(locale: "en" | "ja" | "zh" | "ko", iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  if (locale === "en") return longDate(iso);
  if (locale === "ko") return `${y}\ub144 ${m}\uc6d4 ${d}\uc77c`;
  return `${y}\u5e74${m}\u6708${d}\u65e5`;
}

export default function FactCheckNote({
  checked,
  path,
}: {
  checked?: string;
  path?: string;
}) {
  const iso = (path ? CONTENT_DATES[path] : undefined) ?? CONTENT_DATE_FALLBACK;
  // `checked` is only ever hand-written in English; the generated map is ISO.
  const en = checked ?? longDate(iso);
  const ja = checked ?? dateFor("ja", iso);
  const zh = checked ?? dateFor("zh", iso);
  const ko = checked ?? dateFor("ko", iso);
  return (
    <p className="text-xs text-stone-500 dark:text-stone-400 mb-6">
      <En translated>{`Figures checked against official sources and current as at ${en}.`}</En>
      <Ja>{`数値は公式情報源と照合済み、${ja}時点で有効です。`}</Ja>
      <Zh>{`数字已对照官方来源核实，截至${zh}有效。`}</Zh>
      <Ko>{`수치는 공식 출처와 대조해 검증했으며 ${ko} 기준입니다.`}</Ko>
    </p>
  );
}
