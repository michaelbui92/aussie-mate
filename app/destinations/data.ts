import type { Destination, TripLength } from "./data/types.ts";
import blueMountains from "./data/blue-mountains.ts";
import hunterValley from "./data/hunter-valley.ts";
import southCoast from "./data/south-coast.ts";
import snowyMountains from "./data/snowy-mountains.ts";
import sydneyHarbour from "./data/sydney-harbour.ts";
import centralCoast from "./data/central-coast.ts";
import byronBay from "./data/byron-bay.ts";
import jervisBay from "./data/jervis-bay.ts";
import wollongong from "./data/wollongong.ts";
import portStephens from "./data/port-stephens.ts";
import bondiBeach from "./data/bondi-beach.ts";
import kiama from "./data/kiama.ts";
import manly from "./data/manly.ts";
import royalNationalPark from "./data/royal-national-park.ts";
import newcastle from "./data/newcastle.ts";
import palmBeach from "./data/palm-beach.ts";
import bondiCoogeeCoastalWalk from "./data/bondi-coogee-coastal-walk.ts";

export type { Destination, TripLength } from "./data/types.ts";

export const destinations: Destination[] = [
  blueMountains,
  hunterValley,
  southCoast,
  snowyMountains,
  sydneyHarbour,
  centralCoast,
  byronBay,
  jervisBay,
  wollongong,
  portStephens,
  bondiBeach,
  kiama,
  manly,
  royalNationalPark,
  newcastle,
  palmBeach,
  bondiCoogeeCoastalWalk,
];

export function getDestination(slug: string): Destination | undefined {
  return destinations.find(d => d.slug === slug);
}
