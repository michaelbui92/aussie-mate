import Image from "next/image";
import type { ReactNode } from "react";

/**
 * Full-bleed hero used by every experience page and by the destination pages.
 *
 * Six pages had grown near-identical copies of this block — same section, same
 * priority image, same gradient, same overlay geometry — differing only in copy.
 * The copy is passed as children so each page keeps its own voice.
 */
export default function PageHero({
  image,
  alt,
  gradient = "bg-gradient-to-t from-stone-950 via-stone-900/55 to-stone-900/10",
  children,
}: {
  image: string;
  alt: string;
  gradient?: string;
  children: ReactNode;
}) {
  return (
    <section className="relative mt-2 h-[42vh] min-h-[230px] max-h-[520px] overflow-hidden sm:h-[52vh] sm:min-h-[300px]">
      <Image src={image} alt={alt} fill priority sizes="100vw" className="object-cover" />
      <div className={`absolute inset-0 ${gradient}`} />
      <div className="absolute inset-0 max-w-5xl mx-auto px-4 sm:px-6 flex flex-col justify-end pb-14">
        {children}
      </div>
    </section>
  );
}
