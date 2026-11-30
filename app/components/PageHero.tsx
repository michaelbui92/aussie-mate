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
  gradient = "bg-gradient-to-t from-stone-900 via-stone-900/60 to-stone-900/30",
  children,
}: {
  image: string;
  alt: string;
  gradient?: string;
  children: ReactNode;
}) {
  return (
    <section className="relative h-[60vh] min-h-[420px] overflow-hidden">
      <Image src={image} alt={alt} fill priority sizes="100vw" className="object-cover" />
      <div className={`absolute inset-0 ${gradient}`} />
      <div className="absolute inset-0 max-w-5xl mx-auto px-4 sm:px-6 flex flex-col justify-end pb-10">
        {children}
      </div>
    </section>
  );
}
