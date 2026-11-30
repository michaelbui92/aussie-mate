import {En, Ja, Ko, Zh} from "@/components/LangBlocks";

export type EventItem = {
  when: string;
  title: { en: string; ja: string; zh: string; ko: string };
  blurb: { en: string; ja: string; zh: string; ko: string };
};

/**
 * Seasonal events block.
 *
 * Only the pages where a reader would actually plan around a date get one — a
 * visiting guide, the beaches, culture and the harbour. Dates are the one thing
 * that goes stale fastest on a site like this, so each list carries the month
 * window and is short enough to keep true.
 */
export default function SeasonalEvents({
  title,
  items,
}: {
  title: { en: string; ja: string; zh: string; ko: string };
  items: EventItem[];
}) {
  return (
    <section className="max-w-3xl pb-16">
      <h2 className="font-serif text-2xl md:text-3xl mb-1">
        <En translated>{title.en}</En>
        <Ja>{title.ja}</Ja>
        <Zh>{title.zh}</Zh>
        <Ko>{title.ko}</Ko>
      </h2>
      <p className="text-sm text-stone-500 dark:text-stone-400 mb-5">
        <En translated>Fixed annual events, 2026–27. Check the current dates and booking before you travel.</En>
        <Ja>毎年行われる催しです。最新の開催日と予約は必ずご確認ください。</Ja>
        <Zh>每年定期举办的活動。出行前請確認當年日期與預約。</Zh>
        <Ko>해마다 열리는 행사입니다. 방문 전에 올해 일정과 예약을 확인하세요.</Ko>
      </p>
      <dl className="space-y-5">
        {items.map((item) => (
          <div key={item.title.en} className="border-l-2 border-sunset/50 pl-4">
            <dt className="text-xs font-medium uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400 mb-1">{item.when}</dt>
            <dd>
              <p className="font-serif text-lg mb-1">
                <En translated>{item.title.en}</En>
                <Ja>{item.title.ja}</Ja>
                <Zh>{item.title.zh}</Zh>
                <Ko>{item.title.ko}</Ko>
              </p>
              <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed">
                <En translated>{item.blurb.en}</En>
                <Ja>{item.blurb.ja}</Ja>
                <Zh>{item.blurb.zh}</Zh>
                <Ko>{item.blurb.ko}</Ko>
              </p>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
