export type TripLength = "weekend" | "day" | "longer" | "far";

export interface Destination {
  slug: string;
  name: { en: string; ko: string; ja?: string; zh?: string };
  tagline: { en: string; ko: string; ja?: string; zh?: string };
  heroImg: string;
  cardImg: string;
  accentColor: string;
  region: string;
  /** Drives the filter on /destinations hub. day = <2hr, weekend = 2-3hr,
   *  longer = 3+hr drive worth overnight, far = 5+hr or fly. */
  tripLength: TripLength;
  description: { en: string; ko: string; ja?: string; zh?: string };
  highlights: { en: string; ko: string; ja?: string; zh?: string; icon: string }[];
  bestTime: { en: string; ko: string; ja?: string; zh?: string };
  gettingThere: { en: string; ko: string; ja?: string; zh?: string };
  /** Suggested stay length for trip planning */
  suggestedDays: { en: string; ko: string; ja?: string; zh?: string };
  /** Last updated timestamp for content freshness */
  lastUpdated?: string;
  /** Related destinations for internal linking */
  relatedDestinations?: string[];
  /** Deeper dive into the top sights — name, 1-2 sentence blurb, time on site,
   *  rough cost. Optional: destinations without this field skip the section. */
  attractions?: {
    name: { en: string; ko: string; ja?: string; zh?: string };
    blurb: { en: string; ko: string; ja?: string; zh?: string };
    time: { en: string; ko: string; ja?: string; zh?: string };
    cost: { en: string; ko: string; ja?: string; zh?: string };
  }[];
  /** Detailed how to get there — drive, train, tours, parking (expands on gettingThere) */
  howToGetThere?: { en: string; ko: string; ja?: string; zh?: string };
  /** Expanded best time to visit — season-by-season breakdown */
  bestTimeDetailed?: { en: string; ko: string; ja?: string; zh?: string };
  /** Top 5–10 things to do, each with a short description */
  topThingsToDo?: {
    en: { title: string; description: string }[];
    ko: { title: string; description: string }[];
    ja?: { title: string; description: string }[];
    zh?: { title: string; description: string }[];
  };
  /** Local pro tips — insider knowledge, money-saving, timing advice */
  proTips?: {
    en: { tip: string; detail: string }[];
    ko: { tip: string; detail: string }[];
    ja?: { tip: string; detail: string }[];
    zh?: { tip: string; detail: string }[];
  };
}
