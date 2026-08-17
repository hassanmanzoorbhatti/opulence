import { Briefcase, Cake, Clock, Music2, PlaneLanding, Trophy, type LucideIcon } from "lucide-react";
import type { VehicleKey } from "./fleet";
import svcAirport from "@/assets/service-airport.webp";
import svcCorporate from "@/assets/service-corporate.webp";
import svcFootball from "@/assets/service-football.webp";
import svcConcerts from "@/assets/service-concerts.webp";
import svcWeddings from "@/assets/service-weddings.webp";
import svcHourly from "@/assets/service-hourly.webp";
import aboutChauffeur from "@/assets/about-chauffeur.webp";
import aboutStory from "@/assets/about-story.webp";
import aboutTrust from "@/assets/about-trust.webp";
import fleetLineupImg from "@/assets/fleet-lineup.jpg";

const serviceAirport = svcAirport;
const serviceCorporate = svcCorporate;
const serviceFootball = svcFootball;
const serviceConcerts = svcConcerts;
const serviceWeddings = svcWeddings;
const serviceHourly = svcHourly;
const includedChauffeur = aboutChauffeur;
const includedStory = aboutStory;
const includedTrust = aboutTrust;

export interface Service {
  slug: string;
  title: string;
  eyebrow: string;
  icon: LucideIcon;
  short: string;
  long: string;
  heroImage: string;
  included: string[];
  howItWorks: { title: string; body: string }[];
  recommended: VehicleKey[];
  faqs: { q: string; a: string }[];
  metaDesc: string;
  relatedAreas: string[];
  includedImage?: string;
  includedImageAlt?: string;
  includedHeading?: string;
  includedSubheading?: string;
  coverageEyebrow?: string;
  coverageHeading?: string;
  recommendedReasons?: Partial<Record<VehicleKey, string>>;
}

export const SERVICES: Service[] = [
  {
    slug: "airport-transfers",
    title: "Airport Transfers",
    eyebrow: "Manchester & Liverpool Airports",
    icon: PlaneLanding,
    short: "Manchester & Liverpool Airport, flight-tracked with 30 minutes free wait.",
    long: "Chauffeured transfers to and from Manchester Airport and Liverpool John Lennon, priced before you leave home and tracked to the minute you actually land.",
    heroImage: serviceAirport,
    included: [
      "Live flight tracking on every pickup — the timer starts when your wheels touch, not when you booked",
      "30 minutes of free waiting after landing, so customs and baggage stay off the meter",
      "Meet-and-greet inside arrivals on request, chauffeur waiting airside-adjacent with a named board",
      "No app to download and no code to give at the kerb — your chauffeur finds you, not the other way round",
      "One agreed fare, held even if the flight lands three hours late",
    ],
    howItWorks: [
      { title: "Send us the flight", body: "Add the flight number when you book. From there we watch the schedule and adjust the pickup ourselves." },
      { title: "Land, walk, done", body: "Chauffeur is already on-site as you clear passport control. Named board at arrivals if you asked for one." },
      { title: "Straight to the door", body: "One car, one price, direct to the address you gave us — hotel, home or first meeting of the day." },
    ],
    recommended: ["e-class", "s-class"],
    faqs: [
      { q: "What happens if my flight is delayed?", a: "Nothing changes on your end. We monitor the flight in real time and shift the pickup automatically — no calls, no charges." },
      { q: "How long can the chauffeur wait after landing?", a: "The first 30 minutes after touchdown are free. Beyond that we charge £15 per additional 30 minutes, applied only if you're still not clear of the terminal." },
      { q: "Which airports are covered as standard?", a: "Manchester Airport (all three terminals) and Liverpool John Lennon. Leeds Bradford, East Midlands and Birmingham are available on request with a longer lead time." },
      { q: "Can the chauffeur come inside the terminal?", a: "Yes. Ask for the meet-and-greet option at booking and your chauffeur will be at arrivals holding a name board when you walk through." },
    ],
    metaDesc: "Manchester Airport chauffeur and Liverpool Airport transfers. Flight-tracked pickups, 30 minutes free wait, fixed pricing agreed before you fly.",
    relatedAreas: ["manchester-airport", "liverpool-airport"],
    includedImage: includedChauffeur,
    includedImageAlt: "Opulence Transport chauffeur loading luggage at Manchester Airport arrivals",
    includedHeading: "Everything handled before you land.",
    includedSubheading: "Booked once, tracked automatically, priced for good.",
    coverageEyebrow: "Airports we cover",
    coverageHeading: "Both airports, every terminal.",
    recommendedReasons: {
      "e-class": "The standard airport car — comfortable, discreet, right-sized for most transfers.",
      "s-class": "For arrivals that should feel like an occasion, not just a lift home.",
    },
  },
  {
    slug: "corporate-chauffeur",
    title: "Corporate Chauffeur",
    eyebrow: "Executive travel",
    icon: Briefcase,
    short: "Client hosting, roadshows and day-to-day executive travel across the North West.",
    long: "A retained chauffeur service built around how professionals actually work — repeat bookings routed to the same driver, one invoice at the end of the month, and no fuss about a two-stop detour.",
    heroImage: serviceCorporate,
    included: [
      "The same chauffeur assigned to your repeat bookings wherever schedules allow",
      "Corporate account billing — one itemised VAT invoice per month, no expense receipts to chase",
      "Every chauffeur NDA-bound and DBS-checked, comfortable with confidential conversations in the back",
      "Wi-Fi and phone charging on board so the car doubles as the office between meetings",
      "Multi-stop roadshow itineraries handled from a single booking, chauffeur waiting through each meeting",
    ],
    howItWorks: [
      { title: "Set up the account", body: "Ten-minute call with the office to agree billing contact, preferred vehicle and any regular runs." },
      { title: "Book by the pattern", body: "Ad-hoc via the site, or forward the diary and we'll build the week around it. One chauffeur per client where possible." },
      { title: "One invoice at month end", body: "Every job itemised, VAT broken out, payable at 30 days. Finance keeps the paperwork, you keep the car." },
    ],
    recommended: ["e-class", "s-class", "v-class"],
    faqs: [
      { q: "Can we request the same chauffeur each time?", a: "That's the default on a retained account. We hold a lead chauffeur per client and only substitute when their schedule genuinely can't cover it." },
      { q: "How does billing work?", a: "Monthly in arrears. Every booking appears as a line item on one VAT invoice, cost-coded to whichever department or matter you gave us at booking." },
      { q: "Can you handle a full roadshow across a week?", a: "Yes. Send us the itinerary and we'll assign a single chauffeur for the run — Manchester, Leeds, London and back is a routine shape for us." },
      { q: "Is short-notice booking a problem?", a: "Rarely. Same-day for existing account clients is almost always covered — call the office and we'll confirm within a few minutes." },
    ],
    metaDesc: "Executive chauffeur Manchester and Liverpool. Corporate car hire with same-chauffeur continuity, monthly invoicing and NDA-bound business travel drivers.",
    relatedAreas: ["manchester", "liverpool"],
    includedImage: includedTrust,
    includedImageAlt: "Opulence Transport corporate chauffeur car ready for a client pickup in Manchester",
    includedHeading: "Everything a busy schedule needs.",
    includedSubheading: "Same chauffeur, one invoice, no expense receipts to chase.",
    coverageEyebrow: "Areas we cover",
    coverageHeading: "Across Manchester and Liverpool.",
    recommendedReasons: {
      "e-class": "The everyday executive car — quiet, quick, kerbside without the fuss.",
      "s-class": "For client hosting and the meetings that need to land properly.",
      "v-class": "When the whole team travels together to the same room.",
    },
  },
  {
    slug: "football-and-stadiums",
    title: "Football & Stadium Transfers",
    eyebrow: "Match day travel",
    icon: Trophy,
    short: "Drop-off timed to beat the rush, collection point set before kick-off.",
    long: "Match-day chauffeur transfers to the Etihad Stadium, Old Trafford, Anfield and Hill Dickinson Stadium, plus away days across the country. The same hourly rate whether the fixture is a midweek league game or a Saturday derby.",
    heroImage: serviceFootball,
    included: [
      "Drop-off timed to arrive before the pre-match rush, not stuck in it",
      "Named collection point agreed at booking so full-time doesn't become a scramble",
      "Coverage for Manchester City, Manchester United, Liverpool and Everton home fixtures",
      "Group vehicles for away-day parties travelling together to grounds across the country",
      "One flat price locked in at booking — no derby-day or cup-final surge",
    ],
    howItWorks: [
      { title: "Send the fixture", body: "Match, kick-off time, pickup address and party size. We plan the route around the cordons that day." },
      { title: "Dropped ahead of the crowd", body: "We arrive early enough to park you close to the ground before the tram routes back up." },
      { title: "Collected at the named point", body: "Chauffeur is at the agreed spot before the final whistle blows. Extra time and injury time included." },
    ],
    recommended: ["range-rover-vogue", "v-class"],
    faqs: [
      { q: "Which grounds do you serve for match days?", a: "Etihad Stadium, Old Trafford, Anfield and Hill Dickinson Stadium as standard. Away fixtures anywhere in England or Scotland on a day-rate basis." },
      { q: "How close can the chauffeur actually drop me?", a: "As close as the match-day cordons allow — that varies by fixture and by the police plan on the day. We agree the specific drop-off point with you the night before." },
      { q: "What if the match goes to extra time?", a: "The chauffeur waits. Extra time, injury time, penalties and the post-match walk-back to the car are all inside the flat fee." },
      { q: "Can you carry a bigger group to an away game?", a: "Yes — the V-Class seats up to seven with luggage, and we run these regularly for weekend away trips including overnight stays." },
    ],
    metaDesc: "Match day chauffeur Manchester and Liverpool. Etihad Stadium transfer, Old Trafford chauffeur service and Anfield match day cars with fixed pricing.",
    relatedAreas: ["etihad-stadium", "old-trafford", "anfield", "hill-dickinson-stadium"],
    includedImage: fleetLineupImg,
    includedImageAlt: "Opulence Transport black fleet ready for a match day transfer to a North West stadium",
    includedHeading: "Timed around the fixture, not just the address.",
    includedSubheading: "Drop-off ahead of the crowd, collection point set before kick-off.",
    coverageEyebrow: "Grounds we cover",
    coverageHeading: "Every North West ground.",
    recommendedReasons: {
      "range-rover-vogue": "Presence at the drop-off and space for the party of four.",
      "v-class": "Seven seats for the away day, luggage in the boot.",
    },
  },
  {
    slug: "concerts-and-events",
    title: "Concerts & Events",
    eyebrow: "Arenas and hospitality",
    icon: Music2,
    short: "AO Arena and Co-Op Live — dropped at doors, collected without the queue.",
    long: "Chauffeured drop-off and collection for concerts and hospitality nights at Manchester's two major venues, plus private events and awards evenings across the region.",
    heroImage: serviceConcerts,
    included: [
      "Coverage for AO Arena and Co-Op Live, plus private venues across Manchester and Liverpool",
      "Drop-off timed to doors, collection timed to curfew — not to whenever the encore finishes",
      "Private hospitality transfers for VIP guests, box holders and sponsor guests",
      "Group vehicles for parties of up to seven travelling to and from the same venue together",
      "One agreed fare with no event-night surcharge, regardless of who's playing",
    ],
    howItWorks: [
      { title: "Give us the venue and times", body: "Doors, expected finish, drop and collection addresses. We plan for the queue you won't be in." },
      { title: "Dropped at the door", body: "Straight to the VIP or nearest available drop lane. No walking from a car park two streets over." },
      { title: "Collected the moment you leave", body: "Named meeting point agreed before the show. Chauffeur waits, you walk out, you're gone." },
    ],
    recommended: ["s-class", "v-class"],
    faqs: [
      { q: "How does drop-off work at AO Arena?", a: "Trinity Way or Hunts Bank depending on which entrance your ticket uses. We confirm the exact drop lane based on the event on the day." },
      { q: "And at Co-Op Live?", a: "The dedicated Etihad Campus drop-off, bypassing the tram queues on Ashton New Road that build up an hour before doors." },
      { q: "Can you handle a whole hospitality box?", a: "Yes — up to seven guests in one V-Class or several sedans coordinated to arrive together. We often do this for corporate hospitality nights." },
      { q: "What about private venues and awards dinners?", a: "Same service, different postcode. Give us the venue, timings and guest list size and we'll price it as a single retained booking." },
    ],
    metaDesc: "AO Arena chauffeur and Co-Op Live transfer service in Manchester. Concert night drop-off, hospitality transfers and event chauffeur with fixed pricing.",
    relatedAreas: ["ao-arena", "co-op-live"],
    includedImage: includedStory,
    includedImageAlt: "Opulence Transport chauffeur car at a Manchester arena drop-off",
    includedHeading: "Built around the event, not a fixed time slot.",
    includedSubheading: "Doors, curfew, hospitality — coordinated end to end.",
    coverageEyebrow: "Venues we cover",
    coverageHeading: "Both major Manchester arenas.",
    recommendedReasons: {
      "s-class": "The occasion car — flagship comfort for a night out worth marking.",
      "v-class": "Seven guests, one vehicle, one drop lane.",
    },
  },
  {
    slug: "weddings",
    title: "Weddings",
    eyebrow: "The arrival",
    icon: Cake,
    short: "The car planned around your ceremony schedule — not just an address and a time.",
    long: "Wedding-day chauffeur cars across Manchester, Liverpool and Cheshire venues, planned around the ceremony order rather than dropped into a diary slot.",
    heroImage: serviceWeddings,
    included: [
      "White or ivory bonnet ribbon fitted on the morning, on request",
      "Timings planned around your ceremony schedule and photographer, not just pickup and drop",
      "Chauffeur in a full dark suit — never a branded polo shirt or company jacket",
      "Vehicle presented photograph-ready: valeted the night before and again on arrival",
      "Coverage across Manchester, Liverpool and Cheshire wedding venues without a mileage surcharge",
    ],
    howItWorks: [
      { title: "Sit down and plan the day", body: "We meet or call, walk through the schedule and agree who goes where, when — the ceremony sets the times, not our diary." },
      { title: "The morning of", body: "Ribbon fitted, chauffeur in position 30 minutes before you're ready to leave. Photographs by the car whenever the album calls for it." },
      { title: "The exit", body: "Final drop is wherever the night ends — hotel, hall, or straight to the airport for the honeymoon flight." },
    ],
    recommended: ["s-class", "range-rover-vogue"],
    faqs: [
      { q: "Which cars are available for weddings?", a: "The S-Class and Range Rover Vogue are our wedding-day cars. Both black, both immaculate, both photographed regularly on real weddings across the region." },
      { q: "Can you handle bridal party and guests as well?", a: "Yes — an S-Class for the bride and a V-Class following for parents or bridesmaids is the most common shape we book." },
      { q: "How early should we book the date?", a: "For peak season (April to September Saturdays), as far ahead as you can. A refundable deposit holds the date until final numbers are confirmed." },
      { q: "Do you cover Cheshire and country venues?", a: "Yes — a large share of our weddings are outside the two cities. No mileage surcharge applies within roughly an hour of Manchester or Liverpool." },
    ],
    metaDesc: "Wedding car hire Manchester and Liverpool. Luxury wedding chauffeur across Cheshire venues with ribbon fitted, timings planned around your ceremony.",
    relatedAreas: ["manchester", "liverpool"],
    includedImage: includedTrust,
    includedImageAlt: "Opulence Transport wedding car — black S-Class with ribbon fitted for the ceremony",
    includedHeading: "Every detail considered.",
    includedSubheading: "Ribbon fitted, timings planned around your ceremony.",
    coverageEyebrow: "Areas we cover",
    coverageHeading: "Manchester and Liverpool.",
    recommendedReasons: {
      "s-class": "The flagship wedding car — black, photograph-ready, quietly imposing.",
      "range-rover-vogue": "Height and presence for the exit photograph, room for the dress.",
    },
  },
  {
    slug: "hourly",
    title: "Hourly / As-Directed",
    eyebrow: "Retained hire",
    icon: Clock,
    short: "By the hour or the full day — your itinerary, our car and chauffeur.",
    long: "Book a chauffeur and car by the hour or as a full-day retainer. Ideal for city days with several stops, shopping and viewing trips, film and location work, or out-of-town runs.",
    heroImage: serviceHourly,
    included: [
      "Book by the hour, half day or full day — same flat rate applies throughout",
      "Chauffeur waits between stops, so nothing needs to be re-booked mid-itinerary",
      "Itinerary can change on the day — direct the chauffeur as you go, no charge to change",
      "Suited to multi-stop city days, shopping trips, viewings, film work and out-of-town runs",
      "One hourly rate that holds regardless of how many stops you actually make",
    ],
    howItWorks: [
      { title: "Book the window", body: "Start time, rough plan and party size. Three-hour minimum, no maximum — we run full 12-hour retained days regularly." },
      { title: "Direct on the day", body: "Route, stops and finish time can all change en route. The chauffeur waits at each stop; no re-booking needed." },
      { title: "One clean price", body: "Hourly rate agreed at booking, held for the whole hire. Fuel, parking and wait time already inside it." },
    ],
    recommended: ["e-class", "s-class"],
    faqs: [
      { q: "What's the minimum hire?", a: "Three hours. Hourly rates run from £75/hour for the E-Class up to £120/hour for the Range Rover Vogue." },
      { q: "Can we change the plan mid-day?", a: "Yes — that's the whole point. Add stops, cut them, extend the finish time on the day. Nothing needs to be re-booked and the price doesn't move." },
      { q: "Do you cover full days out to London or Edinburgh?", a: "Regularly. Full-day retained hires are quoted as day rate plus round-trip mileage, agreed before you leave." },
      { q: "Is fuel and parking included?", a: "Fuel is always included. Parking at pre-agreed stops is included; ad-hoc parking outside the plan is billed at cost with a receipt." },
    ],
    metaDesc: "Chauffeur by the hour Manchester and Liverpool. As-directed chauffeur hire with unlimited stops, waiting time and flat hourly pricing.",
    relatedAreas: ["manchester", "liverpool"],
    includedImage: includedChauffeur,
    includedImageAlt: "Opulence Transport chauffeur waiting kerbside between stops in Manchester",
    includedHeading: "Flexible by design.",
    includedSubheading: "Your itinerary, our car and chauffeur — for as long as you need it.",
    coverageEyebrow: "Areas we cover",
    coverageHeading: "Manchester and Liverpool.",
    recommendedReasons: {
      "e-class": "The everyday choice for city days with multiple stops.",
      "s-class": "Flagship comfort for longer days and out-of-town runs.",
    },
  },
];

export const SERVICE_BY_SLUG: Record<string, Service> = SERVICES.reduce(
  (acc, s) => ({ ...acc, [s.slug]: s }),
  {},
);
