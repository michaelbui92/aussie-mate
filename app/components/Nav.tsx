"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { En, Ja, Ko, Zh, useLang, type Lang } from "./LangBlocks";
import { useTheme } from "./ThemeProvider";
import { useSearch } from "@/components/SearchModal";
import { ChevronDown } from "@/components/Icons";
import { localeHref, stripLocale } from "@/lib/locale-href";
import { pickLocale, type Localized } from "@/lib/locale";
import { navLabel } from "./nav-i18n";
import { destinations, type TripLength } from "@/destinations/data";

// `label` stays the English string: it is the canonical React key and the
// open/close state. `i18n`, when present, carries the destination's own
// localised name so the Destinations dropdown lists Japanese place names on a
// /ja page instead of the English ones the data file holds beside them.
type NavItem = { href: string; label: string; i18n?: Localized };

type NavGroup = {
  label: string;
  /** Flat item list (used by Living/Explore/Learn/More). */
  items?: NavItem[];
  /** Grouped sub-sections (used by Destinations). Mutually exclusive with items. */
  sections?: { heading: string; items: NavItem[] }[];
  /** Optional trailing link rendered after sections, e.g. a "View all" CTA. */
  trailing?: NavItem;
};

// Build the Destinations group from the data file so adding/removing a
// destination auto-updates the nav. Ordering: items keep the order they
// appear in `destinations`, grouped by tripLength.
const TRIP_LENGTH_ORDER: TripLength[] = ["day", "weekend", "longer"];
const TRIP_LENGTH_HEADING: Record<TripLength, string> = {
  day: "Day trips",
  weekend: "Weekends",
  longer: "Multi-day",
  far: "Further afield",
};
const destinationsGroup: NavGroup = {
  label: "Destinations",
  sections: TRIP_LENGTH_ORDER.map((tl) => ({
    heading: TRIP_LENGTH_HEADING[tl],
    items: destinations
      .filter((d) => d.tripLength === tl)
      .map((d) => ({ href: `/destinations/${d.slug}`, label: d.name.en, i18n: d.name })),
  })).filter((s) => s.items.length > 0),
  trailing: { href: "/destinations", label: "View all destinations" },
};

const navGroups: NavGroup[] = [
  {
    label: "Aussie English",
    items: [
      { href: "/aussie-english", label: "Learn Aussie Slang" },
    ],
  },
  {
    label: "The Journey",
    items: [
      { href: "/journey/before-you-come", label: "Before you come" },
      { href: "/journey/arrived", label: "I arrived" },
      { href: "/journey/home", label: "I call this home" },
    ],
  },
  {
    label: "Living",
    items: [
      { href: "/apartment", label: "Apartment" },
      { href: "/finance", label: "Finance" },
      { href: "/transport", label: "Transport" },
      { href: "/weather", label: "Weather" },
      { href: "/study", label: "Study" },
      { href: "/workplace", label: "Workplace" },
    ],
  },
  destinationsGroup,
  {
    label: "Experiences",
    items: [
      { href: "/experiences/beaches", label: "Beaches" },
      { href: "/experiences/wildlife", label: "Wildlife" },
      { href: "/experiences/food", label: "Food & Wine" },
      { href: "/experiences/adventure", label: "Adventure" },
      { href: "/experiences/culture", label: "Culture" },
      { href: "/experiences/road-trips", label: "Road Trips" },
    ],
    trailing: { href: "/experiences", label: "View all experiences" },
  },
  { label: "Learn", items: [
    { href: "/visa", label: "Visa Guide" },
    { href: "/faq", label: "FAQ" },
    { href: "/about", label: "About AussieGuides" },
  ]},
];

// Language options, in dropdown order. Single source of truth: the trigger
// label, the menu items and the URL prefix all read from this list, so a
// language can never appear in one place and not the others.
const LANGS: { code: Lang; native: string; short: string }[] = [
  { code: "en", native: "English", short: "EN" },
  { code: "ko", native: "한국어", short: "한국어" },
  { code: "ja", native: "日本語", short: "日本語" },
  { code: "zh", native: "中文", short: "中文" },
];

function NavPill({
  children,
  onClick,
  ariaLabel,
  ariaExpanded,
  className = "",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  ariaLabel: string;
  ariaExpanded?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      aria-expanded={ariaExpanded}
      aria-haspopup={ariaExpanded === undefined ? undefined : "menu"}
      className={`h-11 px-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-stone-100 dark:bg-dark-surface text-stone-700 dark:text-stone-200 hover:bg-sunset hover:text-white transition-all duration-200 ease-out active:scale-95 ${className}`}
    >
      {children}
    </button>
  );
}

function isActiveInGroup(pathname: string, group: NavGroup) {
  const allItems = [
    ...(group.items ?? []),
    ...(group.sections?.flatMap((s) => s.items) ?? []),
    ...(group.trailing ? [group.trailing] : []),
  ];
  return allItems.some((it) => pathname === it.href);
}

export default function Nav() {
  const pathname = usePathname();
  const router = useRouter();
  const { lang, setLang } = useLang();
  // The nav config is authored in English and there is no <En>/<Ja> pair to key off,
  // so the labels come from the shared map instead. Without this every group label,
  // dropdown heading and item label rendered English on ja/zh/ko pages - including the
  // Destinations dropdown, which is how a Japanese reader reaches the destinations tree.
  const t = (s: string) => navLabel(lang, s);
  const labelOf = (item: NavItem) => (item.i18n ? pickLocale(lang, item.i18n) : t(item.label));
  const { theme, toggle: toggleTheme } = useTheme();
  const { openSearch } = useSearch();

  // Every internal href leaves through L(), so a Japanese reader who clicks a nav item
  // stays on /ja instead of being dropped into the English page. `lang` is seeded from
  // the URL by the root layout, so the href in the SERVER-rendered HTML is already
  // prefixed -- a crawler that does not run JavaScript sees the locale links too.
  const L = (path: string) => localeHref(lang, path);
  // The item hrefs are keyed on the unprefixed path ("/transport") while pathname is the
  // public, possibly prefixed one ("/ja/transport"), so the two never matched on a
  // prefixed page: no active state and no highlight. Compare the bare path.
  const barePath = stripLocale(pathname || "/");

  // Switch the URL, not only the preference: a link someone copies has to carry its language, or a
  // Korean reader receiving /aussie-english is handed English. usePathname is the rewritten path, so
  // adding or removing the prefix is all this needs to do.
  //
  // Go straight to a chosen language -- no cycling.
  //
  // The URL is switched, not only the preference: a link someone copies has to
  // carry its language, or a Korean reader receiving /aussie-english is handed
  // English. usePathname is the rewritten path, so adding or removing the prefix
  // is all this needs to do.
  //
  // Uses setLang, NOT toggleLang: toggleLang is en<->ko only, so it would write
  // "en" into the state and localStorage while the URL was being pushed to /ja --
  // the pill and <html lang> then read English on a Japanese page.
  const chooseLang = (nextLang: Lang) => {
    setLang(nextLang);
    const bare = (pathname || "/").replace(/^\/(ko|zh|ja)(?=\/|$)/, "") || "/";
    router.push(nextLang === "en" ? bare : `/${nextLang}${bare}`);
    setOpenDropdown(null);
  };
  const [menuOpen, setMenuOpen] = useState(false);

  // Mobile menu behaves like a dialog: Escape closes it, focus moves into it
  // and returns to the hamburger on close.
  useEffect(() => {
    if (!menuOpen) return;
    const panel = document.getElementById("mobile-menu");
    const opener = document.getElementById("menu-toggle");
    panel?.querySelector<HTMLElement>("a, button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      opener?.focus();
    };
  }, [menuOpen]);
  // Single source of truth for which dropdown is open. null = none.
  // Set by hover or click; cleared by leave-with-grace, ESC, route change, outside click.
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  // Hover-leave grace timer — when the mouse leaves a group button, give the
  // user 120ms to cross the gap into the dropdown panel without it closing.
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cancelClose = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const scheduleClose = useCallback(() => {
    cancelClose();
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 120);
  }, [cancelClose]);

  const openGroup = useCallback(
    (label: string) => {
      cancelClose();
      setOpenDropdown(label);
    },
    [cancelClose]
  );

  // Close on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        cancelClose();
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [cancelClose]);

  // Close on ESC
  useEffect(() => {
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") {
        cancelClose();
        setOpenDropdown(null);
        setMenuOpen(false);
      }
    }
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [cancelClose]);

  // Close on route change
  useEffect(() => {
    cancelClose();
    setOpenDropdown(null);
    setMenuOpen(false);
  }, [pathname, cancelClose]);

  // Cleanup timer on unmount
  useEffect(() => {
    return () => cancelClose();
  }, [cancelClose]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 bg-white/85 dark:bg-darkbg/85 backdrop-blur-md border-b border-stone-200/60 dark:border-dark-border/60"
    >
      <div className="max-w-6xl xl:max-w-[1320px] mx-auto px-4 sm:px-6 min-h-20 flex items-center gap-4 py-2">
        {/* Logo — clicking goes home; no separate Home pill. L("/") is the home page
            of the reader's own language, so the logo does not drop a /ja reader
            into the English home. */}
        <Link
          href={L("/")}
          className="flex items-center shrink-0 group relative"
          aria-label="AussieGuides home"
        >
          <span className="font-serif text-xl text-stone-900 dark:text-stone-100 transition-colors duration-300 group-hover:text-sunset">
            AussieGuides
          </span>
          {/* Animated underline on hover */}
          <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-sunset origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out rounded-full" />
        </Link>

        {/* Desktop nav — hover-to-open grouped dropdowns */}
        <div
          className="hidden md:flex items-center gap-0.5 grow flex-nowrap min-w-0 ml-5 max-lg:overflow-x-auto lg:overflow-visible lg:shrink-0 max-lg:[mask-image:linear-gradient(to_right,black_calc(100%-36px),transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&>div]:shrink-0"
          onMouseLeave={scheduleClose}
        >
          {navGroups.map((group) => {
            const isOpen = openDropdown === group.label;
            const isActive = isActiveInGroup(barePath, group);
            return (
              <div
                key={group.label}
                className="relative"
                onMouseEnter={() => openGroup(group.label)}
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenDropdown(isOpen ? null : group.label)
                  }
                  onFocus={() => openGroup(group.label)}
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  aria-label={`${t(group.label)} menu`}
                  className={`group relative px-2.5 py-1.5 rounded-full text-sm font-medium whitespace-nowrap inline-flex items-center gap-1 transition-colors duration-200 ${
                    isOpen || isActive
                      ? "text-sunset-ink"
                      : "text-stone-600 dark:text-stone-300 hover:text-sunset"
                  }`}
                >
                  {t(group.label)}
                  <ChevronDown
                    className={`w-3 h-3 transition-transform duration-300 ease-out ${
                      isOpen ? "rotate-180 text-sunset-ink" : ""
                    }`}
                  />
                  {/* Active/hover underline */}
                  <span
                    className={`pointer-events-none absolute left-2.5 right-2.5 -bottom-0.5 h-[2px] bg-sunset rounded-full origin-center transition-transform duration-300 ease-out ${
                      isOpen || isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </button>

                {/* Dropdown panel — always rendered so entry/exit can animate */}
                <div
                  role="menu"
                  aria-label={`${t(group.label)} submenu`}
                  onMouseEnter={() => openGroup(group.label)}
                  onMouseLeave={scheduleClose}
                  className={`absolute top-full left-0 mt-2 min-w-[200px] bg-white dark:bg-darkbg border border-stone-200/60 dark:border-dark-border rounded-xl shadow-lg py-1.5 z-50 origin-top transition-all duration-200 ease-out ${
                    isOpen
                      ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
                      : "opacity-0 -translate-y-1 scale-[0.98] pointer-events-none"
                  }`}
                >
                  {group.sections
                    ? group.sections.map((section) => (
                        <div key={section.heading} className="px-1">
                          <p className="px-3 pt-2 pb-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-500 dark:text-stone-500">
                            {t(section.heading)}
                          </p>
                          {section.items.map((item) => {
                            const itemActive = barePath === item.href;
                            return (
                              <Link
                                key={item.href}
                                href={L(item.href)}
                                role="menuitem"
                                tabIndex={isOpen ? 0 : -1}
                                className={`group/item relative block px-4 py-1.5 text-sm transition-all duration-200 ${
                                  itemActive
                                    ? "text-sunset-ink font-medium"
                                    : "text-stone-600 dark:text-stone-300 hover:text-sunset hover:pl-5"
                                }`}
                              >
                                <span
                                  className={`absolute left-1.5 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-sunset transition-all duration-200 ${
                                    itemActive
                                      ? "opacity-100 scale-100"
                                      : "opacity-0 scale-0 group-hover/item:opacity-100 group-hover/item:scale-100"
                                  }`}
                                />
                                {labelOf(item)}
                              </Link>
                            );
                          })}
                        </div>
                      ))
                    : group.items?.map((item, i) => {
                        const itemActive = barePath === item.href;
                        return (
                          <Link
                            key={item.href}
                            href={L(item.href)}
                            role="menuitem"
                            tabIndex={isOpen ? 0 : -1}
                            style={{ transitionDelay: isOpen ? `${i * 25}ms` : "0ms" }}
                            className={`group/item relative block px-3 py-2 text-sm transition-all duration-200 ${
                              itemActive
                                ? "text-sunset-ink font-medium"
                                : "text-stone-600 dark:text-stone-300 hover:text-sunset hover:pl-5"
                            }`}
                          >
                            <span
                              className={`absolute left-1.5 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-sunset transition-all duration-200 ${
                                itemActive
                                  ? "opacity-100 scale-100"
                                  : "opacity-0 scale-0 group-hover/item:opacity-100 group-hover/item:scale-100"
                              }`}
                            />
                            {labelOf(item)}
                          </Link>
                        );
                      })}
                  {group.trailing && (
                    <>
                      <div className="my-1 mx-3 border-t border-stone-200/60 dark:border-dark-border/60" />
                      <Link
                        href={L(group.trailing.href)}
                        role="menuitem"
                        tabIndex={isOpen ? 0 : -1}
                        onClick={() => {
                          cancelClose();
                          setOpenDropdown(null);
                        }}
                        className="group/item relative block px-3 py-2 text-sm font-medium text-sunset-ink hover:text-sunset-dark transition-all duration-200"
                      >
                        {t(group.trailing.label)} →
                      </Link>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Action buttons */}
        <div className="ml-auto flex items-center gap-2 shrink-0">
          <NavPill onClick={openSearch} ariaLabel="Search">
            <svg
              className="w-4 h-4 transition-transform duration-200 group-hover:scale-110"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <span className="hidden lg:inline text-xs font-semibold">
              <En translated>Search</En>
              <Ja>検索</Ja>
              <Zh>搜索</Zh>
              <Ko>검색</Ko>
            </span>
          </NavPill>

          {/* Language picker — a dropdown, not a cycling pill. Cycling hid the
              options and forced a visitor to step through languages they did not
              want; it also made it impossible to see which languages are on
              offer. Reuses the nav's existing dropdown state so hover, the
              leave-grace timer, ESC, outside click and route change all behave
              like every other menu in the header. */}
          <div
            className="relative"
            onMouseEnter={() => openGroup("lang")}
            onMouseLeave={scheduleClose}
          >
            <NavPill
              onClick={() => (openDropdown === "lang" ? setOpenDropdown(null) : openGroup("lang"))}
              ariaLabel={`${LANGS.find((l) => l.code === lang)?.short ?? "EN"} - choose language`}
              ariaExpanded={openDropdown === "lang"}
            >
              <span className="text-xs font-bold tracking-wide">
                {LANGS.find((l) => l.code === lang)?.short ?? "EN"}
              </span>
              <svg
                className={`w-3 h-3 transition-transform duration-200 ${openDropdown === "lang" ? "rotate-180" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
              </svg>
            </NavPill>

            <div
              role="menu"
              aria-label="Language"
              onMouseEnter={() => openGroup("lang")}
              onMouseLeave={scheduleClose}
              className={`absolute top-full right-0 mt-2 min-w-[170px] bg-white dark:bg-darkbg border border-stone-200/60 dark:border-dark-border rounded-xl shadow-lg py-1.5 z-50 origin-top-right transition-all duration-200 ease-out ${
                openDropdown === "lang"
                  ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
                  : "opacity-0 -translate-y-1 scale-[0.98] pointer-events-none"
              }`}
            >
              {LANGS.map((l) => {
                const active = lang === l.code;
                return (
                  <button
                    key={l.code}
                    type="button"
                    role="menuitem"
                    tabIndex={openDropdown === "lang" ? 0 : -1}
                    onClick={() => chooseLang(l.code)}
                    className={`w-full flex items-center gap-2.5 px-4 py-1.5 text-sm text-left transition-all duration-200 ${
                      active
                        ? "text-sunset-ink font-medium"
                        : "text-stone-600 dark:text-stone-300 hover:text-sunset"
                    }`}
                  >
                    <span className="w-3 text-center" aria-hidden="true">
                      {active ? "•" : ""}
                    </span>
                    <span>{l.native}</span>
                    <span className="ml-auto text-[10px] uppercase tracking-widest opacity-40">
                      {l.code}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <NavPill
            onClick={toggleTheme}
            ariaLabel={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            className="!w-11 !px-0 hidden lg:flex"
          >
            <span
              className="w-4 h-4 flex items-center justify-center text-base leading-none transition-transform duration-500 ease-out hover:rotate-45"
              aria-hidden="true"
            >
              {theme === "light" ? "☽" : "☀"}
            </span>
          </NavPill>

          {/* Hamburger (mobile only) */}
          <button
            type="button"
            id="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden h-11 w-11 inline-flex items-center justify-center rounded-full bg-stone-100 dark:bg-dark-surface text-stone-700 dark:text-stone-200 hover:bg-sunset hover:text-white transition-all duration-200 active:scale-90"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <div className="relative w-4 h-4">
              <span
                className={`absolute left-0 right-0 h-[2px] bg-current rounded-full transition-all duration-300 ease-out ${
                  menuOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-1"
                }`}
              />
              <span
                className={`absolute left-0 right-0 h-[2px] bg-current rounded-full transition-all duration-300 ease-out ${
                  menuOpen ? "opacity-0" : "top-1/2 -translate-y-1/2 opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 right-0 h-[2px] bg-current rounded-full transition-all duration-300 ease-out ${
                  menuOpen ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-1"
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu — grouped (no Home link; logo serves that) */}
      {menuOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="md:hidden border-t border-stone-200/60 dark:border-dark-border/60 bg-white dark:bg-darkbg animate-in slide-in-from-top-2 duration-200"
        >
          <nav className="max-w-6xl mx-auto px-4 py-4 space-y-4">
            {navGroups.map((group, gi) => (
              <div
                key={group.label}
                className="space-y-1.5"
                style={{
                  animation: `fadeSlideIn 300ms ease-out ${gi * 60}ms both`,
                }}
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-stone-500 dark:text-stone-500 px-3">
                  {t(group.label)}
                </p>
                {group.sections
                  ? group.sections.map((section) => (
                      <div key={section.heading} className="space-y-1 pl-3">
                        <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-stone-500 dark:text-stone-500 px-3">
                          {t(section.heading)}
                        </p>
                        <div className="flex flex-wrap gap-1 pl-3">
                          {section.items.map((item) => {
                            const itemActive = barePath === item.href;
                            return (
                              <Link
                                key={item.href}
                                href={L(item.href)}
                                onClick={() => setMenuOpen(false)}
                                className={`min-h-[44px] inline-flex items-center px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-200 active:scale-95 ${
                                  itemActive
                                    ? "text-white bg-sunset-ink"
                                    : "text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-dark-surface"
                                }`}
                              >
                                {labelOf(item)}
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    ))
                  : (
                    <div className="flex flex-wrap gap-1 pl-3">
                      {(group.items ?? []).map((item) => {
                        const itemActive = barePath === item.href;
                        return (
                          <Link
                            key={item.href}
                            href={L(item.href)}
                            onClick={() => setMenuOpen(false)}
                            className={`min-h-[44px] inline-flex items-center px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-200 active:scale-95 ${
                              itemActive
                                ? "text-white bg-sunset-ink"
                                : "text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-dark-surface"
                            }`}
                          >
                            {labelOf(item)}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                {group.trailing && (
                  <div className="pl-3 pt-1">
                    <Link
                      href={L(group.trailing.href)}
                      onClick={() => setMenuOpen(false)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-sunset-ink hover:underline"
                    >
                      {t(group.trailing.label)} →
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      )}

      {/* Keyframes for mobile menu stagger animation (Tailwind doesn't define these) */}
      <style jsx global>{`
        @keyframes fadeSlideIn {
          from {
            opacity: 0;
            transform: translateY(-4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </header>
  );
}
