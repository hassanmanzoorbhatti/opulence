import type { VehicleKey } from "./fleet";

export type AreaType = "city" | "airport" | "stadium" | "arena";

export interface Area {
  slug: string;
  name: string;
  shortName: string;
  type: AreaType;
  city: "Manchester" | "Liverpool";
  metaTitle: string;
  metaDesc: string;
  hero: string;
  intro: string[];
  offer: string[];
  vehicle: VehicleKey;
  vehicleReason: string;
  nearby: string[];
  relatedServices: string[];
}

export const AREAS: Area[] = [
  {
    slug: "manchester",
    name: "Manchester",
    shortName: "Manchester",
    type: "city",
    city: "Manchester",
    metaTitle: "Manchester Chauffeur Service — Opulence Transport",
    metaDesc: "Private chauffeur across Manchester. Fixed pricing, black Mercedes and Range Rover fleet, corporate accounts and by-the-hour hire, seven days a week.",
    hero: "Manchester Chauffeur Service",
    intro: [
      "We're a Manchester-based operator, so this is where we know every backstreet, tram diversion and match-day cordon by heart.",
      "From an early Deansgate breakfast run to a late pick-up outside Menagerie, our drivers work the city all day and don't need the sat-nav telling them the Mancunian Way is closed again.",
    ],
    offer: [
      "By-the-hour hire from Spinningfields, Ancoats, NOMA or the airport corridor",
      "Point-to-point across Greater Manchester with fixed, quoted fares",
      "Late-night restaurant, theatre and hotel runs with a discreet on-call driver",
      "Corporate accounts with monthly invoicing for city-centre firms",
    ],
    vehicle: "e-class",
    vehicleReason: "For most in-city work the E-Class is the sensible pick — small enough to weave through the city, comfortable enough for a full day on account.",
    nearby: ["manchester-airport", "etihad-stadium", "old-trafford", "ao-arena"],
    relatedServices: ["corporate-chauffeur", "hourly", "weddings"],
  },
  {
    slug: "liverpool",
    name: "Liverpool",
    shortName: "Liverpool",
    type: "city",
    city: "Liverpool",
    metaTitle: "Liverpool Chauffeur Service — Opulence Transport",
    metaDesc: "Chauffeur service across Liverpool and the wider Merseyside area. Fixed pricing, Mercedes and Range Rover fleet, hourly hire and airport transfers.",
    hero: "Liverpool Chauffeur Service",
    intro: [
      "Our second home. We run Liverpool the same way we run Manchester — locally, with drivers who live in the city and know it in the rain.",
      "From the Baltic Triangle up to Formby, the Cavern to Crosby, we're on call for everything from a wedding at St George's Hall to a Friday-night booth outside The Alchemist.",
    ],
    offer: [
      "Airport runs to Liverpool John Lennon and, when needed, Manchester T2",
      "Full match-day and gig-night coverage across the city",
      "As-directed hourly hire for shopping, dinner or a day out to Formby beach",
      "Corporate accounts for firms across the commercial district",
    ],
    vehicle: "s-class",
    vehicleReason: "For most Liverpool bookings — especially weddings, dinner runs and executive work — the S-Class earns its place. It's the car that says the effort has been made.",
    nearby: ["liverpool-airport", "anfield", "hill-dickinson-stadium", "ao-arena"],
    relatedServices: ["corporate-chauffeur", "hourly", "weddings"],
  },
  {
    slug: "manchester-airport",
    name: "Manchester Airport",
    shortName: "MCR Airport",
    type: "airport",
    city: "Manchester",
    metaTitle: "Manchester Airport Chauffeur & Transfers — Opulence Transport",
    metaDesc: "Manchester Airport chauffeur transfers. Flight tracking, meet & greet inside the terminal, 30 minutes free wait after landing. Fixed fares across all three terminals.",
    hero: "Manchester Airport Chauffeur Service",
    intro: [
      "T1, T2, T3 — same driver, same standard, same hourly rate whether your flight lands at 06:00 or 01:30.",
      "We track every arrival ourselves, adjust the pick-up for delays, and meet you inside the terminal at arrivals with a sign in your name, not out in the drop-off lane.",
    ],
    offer: [
      "Live flight tracking — we adjust automatically if you're early or late",
      "Meet & greet inside the terminal at arrivals, not on the kerb",
      "30 minutes of free wait time after your wheels-down",
      "Fixed fares to Manchester city centre, Liverpool, Chester, the Lake District and beyond",
      "Luggage handled properly, child seats on request",
    ],
    vehicle: "v-class",
    vehicleReason: "For airport work with luggage — especially couples plus suitcases, or families of four — the V-Class swallows everything without a Tetris session at the boot.",
    nearby: ["manchester", "liverpool", "etihad-stadium", "old-trafford"],
    relatedServices: ["airport-transfers", "corporate-chauffeur"],
  },
  {
    slug: "liverpool-airport",
    name: "Liverpool John Lennon Airport",
    shortName: "LPL Airport",
    type: "airport",
    city: "Liverpool",
    metaTitle: "Liverpool Airport Chauffeur & Transfers — Opulence Transport",
    metaDesc: "Liverpool John Lennon Airport chauffeur transfers. Flight tracking, meet & greet, 30 minutes free wait. Fixed fares to Liverpool, Manchester and across the North West.",
    hero: "Liverpool Airport Chauffeur Service",
    intro: [
      "Speke to city centre in under twenty minutes at 04:30 — but only if the driver knows to avoid the Silver Jubilee Bridge queue when the tunnel's shut.",
      "We cover every LPL arrival and departure with meet & greet inside the terminal, flight tracking, and a fixed fare quoted the moment you book.",
    ],
    offer: [
      "Live flight tracking on every arrival",
      "Meet & greet inside the terminal with a name board",
      "30 minutes of free wait time post-landing",
      "Fixed fares to Liverpool city centre, Manchester, Chester, Southport, and beyond",
      "Cross-airport transfers to Manchester T2 when your connection needs it",
    ],
    vehicle: "e-class",
    vehicleReason: "For most LPL runs, one or two travellers with normal cabin bags, the E-Class is the right call — quicker to load, easier through the terminal exits.",
    nearby: ["liverpool", "anfield", "hill-dickinson-stadium", "manchester-airport"],
    relatedServices: ["airport-transfers", "corporate-chauffeur"],
  },
  {
    slug: "etihad-stadium",
    name: "Etihad Stadium",
    shortName: "Etihad",
    type: "stadium",
    city: "Manchester",
    metaTitle: "Etihad Stadium Chauffeur — Match Days & Concerts | Opulence Transport",
    metaDesc: "Chauffeur to the Etihad Stadium for Manchester City matches, hospitality and concerts. Timed pre-match drop-off, agreed collection point, no post-match scramble.",
    hero: "Etihad Stadium Chauffeur Service",
    intro: [
      "Getting into the Etihad on a match day is a plan, not a route. We do it thirty-plus times a season — we know which side of Alan Turing Way empties first, and which side ties you up until the last stragglers leave.",
      "Whether it's Tunnel Club hospitality or a seat in the East Stand, we drop you close and pick you up somewhere sensible.",
    ],
    offer: [
      "Timed pre-match drop-off — arrive 60-90 minutes before kick-off, not stuck in traffic at 14:55",
      "Discreet post-match collection point agreed with your driver in advance",
      "Hospitality entrance routing for Tunnel Club, 1894 and Chairman's Club guests",
      "Concert coverage — Oasis, Coldplay, Foo Fighters, all handled the same way",
      "Return waiting option if you prefer the same driver both ways",
    ],
    vehicle: "s-class",
    vehicleReason: "For Etihad hospitality nights the S-Class matches the room you're walking into. For a group of four or five it steps up to the V-Class.",
    nearby: ["manchester", "co-op-live", "ao-arena", "manchester-airport"],
    relatedServices: ["football-and-stadiums", "hourly"],
  },
  {
    slug: "old-trafford",
    name: "Old Trafford",
    shortName: "Old Trafford",
    type: "stadium",
    city: "Manchester",
    metaTitle: "Old Trafford Chauffeur — United Match Days | Opulence Transport",
    metaDesc: "Chauffeur to Old Trafford for Manchester United matches, hospitality and events. Pre-match timed drop-off, sensible post-match pick-up, no post-full-time gridlock.",
    hero: "Old Trafford Chauffeur Service",
    intro: [
      "Sir Matt Busby Way after full time is not somewhere you want to be waiting in a taxi rank. We plan the collection off the ground — usually along Chester Road or up towards MediaCity — so you're moving while everyone else is still on foot.",
      "For Executive Suites, the Manchester Suite and matchday hospitality, we know the correct entrance and drop you there.",
    ],
    offer: [
      "Timed pre-match drop-off on the correct side of the ground for your entrance",
      "Hospitality routing for Executive Suites, Manchester Suite and Legends Lounge guests",
      "Post-match collection point agreed in advance, well clear of the immediate cordon",
      "Concert coverage for events at the ground",
      "Return waiting option — same driver both ways, no reassignment",
    ],
    vehicle: "s-class",
    vehicleReason: "The S-Class is the right car for United hospitality. Bigger group — up to seven with luggage — go V-Class instead.",
    nearby: ["manchester", "manchester-airport", "etihad-stadium", "ao-arena"],
    relatedServices: ["football-and-stadiums", "hourly"],
  },
  {
    slug: "anfield",
    name: "Anfield",
    shortName: "Anfield",
    type: "stadium",
    city: "Liverpool",
    metaTitle: "Anfield Chauffeur — Liverpool FC Match Days | Opulence Transport",
    metaDesc: "Chauffeur to Anfield for Liverpool FC matches, hospitality and concerts. Pre-match timed drop-off, agreed post-match collection, coordinated with the walk-out crowd.",
    hero: "Anfield Chauffeur Service",
    intro: [
      "Anfield is walkable from a lot of places and a nightmare from a lot of others. On a big European night, the cordon around the Kop puts an hour on the wrong drop-off point.",
      "We drop where we should — usually a short walk from your entrance — and collect from somewhere the crowd doesn't hit for another twenty minutes.",
    ],
    offer: [
      "Pre-match drop-off timed to your kick-off, not a guess",
      "Hospitality routing for the Boot Room, Reds Lounge and 1892 Suite",
      "Post-match collection off the immediate cordon, on your driver's mobile",
      "European night coverage — hotel pick-up, ground, dinner, hotel — one driver",
      "Concert coverage handled the same way",
    ],
    vehicle: "s-class",
    vehicleReason: "For Anfield hospitality the S-Class is right. For a group heading over from Manchester for the day, the V-Class earns its keep.",
    nearby: ["liverpool", "hill-dickinson-stadium", "liverpool-airport", "ao-arena"],
    relatedServices: ["football-and-stadiums", "hourly"],
  },
  {
    slug: "hill-dickinson-stadium",
    name: "Hill Dickinson Stadium",
    shortName: "Hill Dickinson",
    type: "stadium",
    city: "Liverpool",
    metaTitle: "Hill Dickinson Stadium Chauffeur — Everton FC | Opulence Transport",
    metaDesc: "Chauffeur to Hill Dickinson Stadium at Bramley-Moore Dock for Everton FC matches, hospitality and events. Pre-match drop-off and post-match collection handled properly.",
    hero: "Hill Dickinson Stadium Chauffeur Service",
    intro: [
      "Everton's new ground on the waterfront changes the whole approach — the old Goodison routes are gone and Regent Road fills up quickly on a match day.",
      "We've been running it since the ground opened. We know the drop-off streets that stay moving and the pick-up points that don't get bottled up after the whistle.",
    ],
    offer: [
      "Pre-match drop-off close to your correct entrance at Bramley-Moore Dock",
      "Hospitality routing for the new lounges and premium areas",
      "Post-match collection off Regent Road or up towards the city centre, agreed in advance",
      "Combined ground + dinner + hotel routing for a full match day",
      "Return waiting option — same driver both ways",
    ],
    vehicle: "s-class",
    vehicleReason: "Hospitality at Hill Dickinson goes S-Class. Groups of five or more head to the V-Class — same standard, more space.",
    nearby: ["liverpool", "anfield", "liverpool-airport", "ao-arena"],
    relatedServices: ["football-and-stadiums", "hourly"],
  },
  {
    slug: "ao-arena",
    name: "AO Arena",
    shortName: "AO Arena",
    type: "arena",
    city: "Manchester",
    metaTitle: "AO Arena Manchester Chauffeur — Concerts & Events | Opulence Transport",
    metaDesc: "Chauffeur to the AO Arena Manchester for concerts, comedy and events. Kerbside drop-off close to the entrance, driver on standby for the encore exit.",
    hero: "AO Arena Chauffeur Service",
    intro: [
      "Victoria Station side, Trinity Way side — the AO Arena has two very different drop-offs depending on the show and where you're sitting.",
      "We ask the block you're in, drop you at the shortest walk, then hold in a sensible spot so the encore exit isn't a twenty-minute queue in the rain.",
    ],
    offer: [
      "Drop-off matched to your block for the shortest walk in",
      "Driver on standby nearby — on your mobile from the encore",
      "Discreet late-night return with pre-agreed pick-up point",
      "Bundled dinner-and-arena routing for a proper night out",
      "Return waiting so you're not opening an app at 23:00",
    ],
    vehicle: "e-class",
    vehicleReason: "For couples and pairs it's the E-Class. For a group of four heading out for dinner then a gig, the V-Class is the easier ride.",
    nearby: ["manchester", "co-op-live", "etihad-stadium", "manchester-airport"],
    relatedServices: ["concerts-and-events", "hourly"],
  },
  {
    slug: "co-op-live",
    name: "Co-Op Live",
    shortName: "Co-Op Live",
    type: "arena",
    city: "Manchester",
    metaTitle: "Co-Op Live Chauffeur — Manchester Arena Chauffeur | Opulence Transport",
    metaDesc: "Chauffeur to Co-Op Live in East Manchester for concerts, comedy and events. Timed drop-off, driver on standby for encore, coordinated with the Etihad campus traffic.",
    hero: "Co-Op Live Chauffeur Service",
    intro: [
      "Co-Op Live shares its patch with the Etihad, which means on some nights you're dealing with an arena crowd plus a stadium crowd on the same access roads.",
      "We know when Alan Turing Way clogs, when Ashton New Road works, and where to hold once you're inside — so the trip in and the trip out both feel deliberate.",
    ],
    offer: [
      "Timed drop-off routed to avoid the campus bottleneck",
      "Driver on standby for the encore, on your mobile from the last song",
      "Late-night discreet return with a pre-agreed pick-up point",
      "Combined dinner + arena routing across the city centre",
      "Full concert coverage — one driver, one vehicle, no reassignment",
    ],
    vehicle: "v-class",
    vehicleReason: "For a group of four to six going out to Co-Op Live, the V-Class is the pick — comfortable, private, and everyone gets in and out at the same door.",
    nearby: ["manchester", "ao-arena", "etihad-stadium", "manchester-airport"],
    relatedServices: ["concerts-and-events", "hourly"],
  },
];

export const AREA_BY_SLUG: Record<string, Area> = Object.fromEntries(
  AREAS.map((a) => [a.slug, a])
);
