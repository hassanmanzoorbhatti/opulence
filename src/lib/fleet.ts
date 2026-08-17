import eclassAsset from "@/assets/car-eclass.webp";
import vclassAsset from "@/assets/car-vclass.webp";
import sclassAsset from "@/assets/car-sclass.webp";
import rrAsset from "@/assets/car-rangerover.webp";
import eclassInt from "@/assets/car-eclass-interior.jpg";
import vclassInt from "@/assets/car-vclass-interior.jpg";
import sclassInt from "@/assets/car-sclass-interior.jpg";
import rrInt from "@/assets/car-rangerover-interior.jpg";

const eclassImg = eclassAsset;
const vclassImg = vclassAsset;
const sclassImg = sclassAsset;
const rrImg = rrAsset;

export type VehicleKey = "e-class" | "v-class" | "s-class" | "range-rover-vogue";

export interface Vehicle {
  key: VehicleKey;
  slug: string;
  name: string;
  tagline: string;
  positioning: string;
  pax: number;
  luggage: number;
  from: number;
  image: string;
  interior: string;
  bestFor: string;
  description: string[];
  features: string[];
}

export const FLEET: Vehicle[] = [
  {
    key: "e-class",
    slug: "e-class",
    name: "Mercedes E-Class",
    tagline: "The everyday standard.",
    positioning: "For every journey",
    pax: 3,
    luggage: 2,
    from: 45,
    image: eclassImg,
    interior: eclassInt,
    bestFor: "Solo travellers, couples, airport runs",
    description: [
      "The E-Class is our workhorse — but calling it a workhorse feels wrong. It's a full executive sedan with black leather, climate control front and rear, and enough quiet to make a phone call sound like you're at your desk.",
      "For most of our airport transfers and short corporate hops, this is the car that turns up. Under three years old, valeted, driven by a chauffeur in a proper suit.",
    ],
    features: [
      "Bottled still and sparkling water",
      "Phone chargers (USB-C and Lightning)",
      "Climate control, front and rear",
      "Tinted rear windows",
    ],
  },
  {
    key: "v-class",
    slug: "v-class",
    name: "Mercedes V-Class",
    tagline: "Groups without compromise.",
    positioning: "For the group",
    pax: 7,
    luggage: 7,
    from: 55,
    image: vclassImg,
    interior: vclassInt,
    bestFor: "Family airport transfers, corporate groups, tour parties",
    description: [
      "Seven passengers, seven full-size cases, and no-one riding in the boot. The V-Class is what we send when a party arrives together — think family holidays, roadshow teams, hospitality guests.",
      "Captain-style rear seats face inward around a table, so meetings and conversations continue on the move. It looks like an MPV; it feels like a lounge.",
    ],
    features: [
      "Captain chairs with tilt and slide",
      "Rear table for laptops and meetings",
      "Panoramic glass roof",
      "Individual reading lights and USB per seat",
    ],
  },
  {
    key: "s-class",
    slug: "s-class",
    name: "Mercedes S-Class",
    tagline: "The executive flagship.",
    positioning: "For VIP arrivals",
    pax: 3,
    luggage: 2,
    from: 60,
    image: sclassImg,
    interior: sclassInt,
    bestFor: "Executive travel, weddings, VIP arrivals",
    description: [
      "The S-Class is the car people hire because arriving matters. Long wheelbase, reclining rear seats, four-zone climate, and a ride that flattens the road.",
      "It's the one we recommend for weddings, hospitality guests you want to impress, and the kind of client meeting where the car outside says as much as the presentation inside.",
    ],
    features: [
      "Reclining rear seats with massage",
      "Four-zone climate control",
      "Burmester sound system",
      "Champagne cooler on request",
    ],
  },
  {
    key: "range-rover-vogue",
    slug: "range-rover-vogue",
    name: "Range Rover Vogue",
    tagline: "Presence, quietly delivered.",
    positioning: "For presence",
    pax: 4,
    luggage: 3,
    from: 90,
    image: rrImg,
    interior: rrInt,
    bestFor: "VIP arrivals, private security requests, arriving in weather",
    description: [
      "The Range Rover carries the same passenger comfort as our S-Class but with the sightline, the weight and the presence of a full-size SUV. It's the vehicle we send when the arrival is the moment.",
      "It also happens to be the car that shrugs off a Manchester winter — heated everything, four-wheel drive, and a boot that swallows heavy luggage without a fight.",
    ],
    features: [
      "Executive rear seats with massage",
      "Panoramic sliding roof",
      "Heated and cooled seats front and rear",
      "Privacy glass and higher ride height",
    ],
  },
];

export const FLEET_BY_SLUG: Record<string, Vehicle> = FLEET.reduce(
  (acc, v) => ({ ...acc, [v.slug]: v }),
  {},
);
