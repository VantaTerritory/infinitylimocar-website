/**
 * Fleet: single source for the home carousel, the fleet page, the nav and the
 * quote form. Source: the client's Strategic Intake (Part A, question 3.1).
 *
 * Own fleet (14 vehicles): 2 executive sedans, 1 Mercedes-Benz S-Class,
 * 4 SUVs, 4 luxury SUVs, 1 Cadillac Escalade IQL, 2 Mercedes Sprinters, all
 * late-model. Through partner operators: Mercedes-Maybach, stretch
 * limousines, minibuses (22 to 38 passengers) and motorcoaches.
 * Client feedback (12-dec-2026): no model years anywhere ("Late Model Fleet"
 * wording instead); the sedan seats up to 2; SUVs split into Executive SUV and
 * Luxury SUV, which absorb the former standalone Lincoln Navigator and
 * Chevrolet Suburban cards.
 * The published fleet total is pending AD/client confirmation, so unit counts
 * stay out of visible copy.
 *
 * Images (interim, spec v2 §5.1): one real session photo per category from
 * public/images/photos/session/, shown B/W at a uniform 3:2 crop (crop per
 * slug in components/sections/fleet/fleetPhotos.ts) until the matched
 * left-profile set arrives. A vehicle never borrows another vehicle's photo:
 * `photo-pending.png` marks a vehicle with no real photo (typographic card).
 * Pending from the client: a photo for Executive SUV (Expedition, Suburban or
 * Yukon); the Drive upload of 4-dec, IMG_5538 to IMG_5553, is all Sprinter and
 * Capitol shots.
 * `partner` stays as data (quote form, grouping on /fleet) but is no longer
 * printed as a tag on the cards (client feedback, 4-dec).
 */
export interface Vehicle {
  slug: string;
  name: string;
  models: string;
  passengers: string;
  bags: string;
  text: string;
  image: string;
  /** Matching `vehicle_category` value of the quote form (lib/data/quote.ts). */
  quoteCategory: string;
  /** Operated through a partner operator, not part of Infinity's own fleet. */
  partner?: boolean;
}

export const FLEET: Vehicle[] = [
  {
    slug: "sedan",
    name: "Executive Sedan",
    models: "Lincoln Continental, Volvo S90, Lincoln Nautilus or similar",
    passengers: "Up to 2",
    bags: "2",
    text: "Airport runs and business appointments for one or two travelers.",
    image: "/images/photos/session/infinity-limo-washington-dc-mercedes-s-class-car-service-0129.webp",
    quoteCategory: "Executive Sedan",
  },
  {
    slug: "mercedes-benz-s-class",
    name: "Mercedes-Benz S-Class",
    models: "Mercedes-Benz S-Class",
    passengers: "2–3",
    bags: "2",
    text: "For executives and guests when the car itself is part of the welcome.",
    image: "/images/photos/session/infinity-limo-washington-dc-mercedes-s-class-car-service-0005.webp",
    quoteCategory: "Mercedes S-Class",
  },
  {
    slug: "executive-suv",
    name: "Executive SUV",
    models: "Ford Expedition, Chevrolet Suburban, GMC Yukon or similar",
    passengers: "2–6",
    bags: "5",
    text: "Room for six and their bags, for airport pickups, teams and family travel.",
    image: "/images/photos/session/infinity-limo-washington-dc-luxury-suv-car-service-0227.webp",
    quoteCategory: "Executive SUV",
  },
  {
    slug: "luxury-suv",
    name: "Luxury SUV",
    models: "Lincoln Navigator, Cadillac Escalade or similar",
    passengers: "2–6",
    bags: "5",
    text: "A full-size luxury SUV for executives, families and airport runs with luggage.",
    image: "/images/photos/session/infinity-limo-washington-dc-luxury-suv-car-service-exterior-0014.webp",
    quoteCategory: "Luxury SUV",
  },
  {
    slug: "cadillac-escalade-iql",
    name: "Cadillac Escalade IQL",
    models: "Cadillac Escalade IQL (electric)",
    passengers: "2–6",
    bags: "5",
    text: "The extended, all-electric Escalade: quiet cabin, full SUV space.",
    image: "/images/photos/session/infinity-limo-washington-dc-luxury-suv-car-service-curbside-0374.webp",
    quoteCategory: "Luxury SUV",
  },
  {
    slug: "mercedes-sprinter",
    name: "Mercedes Sprinter",
    models: "Mercedes-Benz Sprinter passenger van",
    passengers: "2–14",
    bags: "12",
    text: "Teams, families and wedding parties that need to arrive together, bags included.",
    image: "/images/photos/session/infinity-limo-washington-dc-sprinter-van-transportation-exterior-0527.webp",
    quoteCategory: "Sprinter Van",
  },
  {
    slug: "mercedes-maybach",
    name: "Mercedes-Maybach",
    models: "Mercedes-Maybach S-Class, through a partner operator",
    passengers: "2–3",
    bags: "2",
    text: "Arranged on request for VIP arrivals and milestone occasions.",
    image: "/images/fleet/photo-pending.png",
    quoteCategory: "Mercedes-Maybach",
    partner: true,
  },
  {
    slug: "stretch-limo",
    name: "Stretch Limousine",
    models: "Stretch limousines through partner operators",
    passengers: "2–14",
    bags: "1",
    text: "Weddings, prom and celebrations.",
    image: "/images/photos/session/stretch-limo-mkt-exterior-infinity-limo-car.webp",
    quoteCategory: "Stretch Limo",
    partner: true,
  },
  {
    slug: "mini-bus",
    name: "Minibus",
    models: "22 to 38 passenger minibuses through partner operators",
    passengers: "22–38",
    bags: "30",
    text: "Mid-size groups, hotel shuttles and event programs.",
    image: "/images/photos/session/minibus.webp",
    quoteCategory: "Minibus",
    partner: true,
  },
  {
    slug: "coach",
    name: "Motorcoach",
    models: "Full-size motorcoaches through partner operators",
    passengers: "Up to 55",
    bags: "55",
    text: "Conventions, charters and large group moves.",
    image: "/images/photos/session/motorcoach.webp",
    quoteCategory: "Motorcoach",
    partner: true,
  },
];

/** Vehicles Infinity owns and operates. */
export const OWN_FLEET = FLEET.filter((v) => !v.partner);
/** Vehicles arranged through partner operators. */
export const PARTNER_FLEET = FLEET.filter((v) => v.partner);
