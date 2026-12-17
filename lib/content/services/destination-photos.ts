import type { Photo } from "./types";

/**
 * Hero photo of each nationwide / worldwide destination page: a real photo of
 * the place (public/images/photos/places/), never AI-generated. Sourced through
 * Openverse from Wikimedia Commons and rawpixel, commercial use and
 * modification allowed (CC0, CC BY, CC BY-SA; no NC / ND). Converted to black
 * and white in the file, like the site's other heroes.
 *
 * CC BY / BY-SA require attribution: those carry a `credit`, kept as the image
 * title on the hero (ServiceHero). CC0 photos need none; source kept here.
 * Airports show the city they serve; country and region hubs an iconic city.
 *
 * Media in /public is cached for 30 days without hashing: a replaced photo
 * needs a new file name.
 */

type PlaceKey =
  | "new-york" | "boston" | "philadelphia" | "atlanta" | "miami" | "chicago" | "dallas" | "houston"
  | "los-angeles" | "san-francisco" | "toronto" | "montreal" | "vancouver" | "calgary" | "florence"
  | "london" | "berlin" | "frankfurt" | "rome" | "zurich" | "geneva" | "paris" | "nice" | "madrid"
  | "barcelona" | "amsterdam" | "istanbul" | "dubai" | "doha" | "tokyo" | "singapore" | "sydney"
  | "seoul" | "hong-kong";

interface PlacePhoto {
  file: string;
  alt: string;
  /** Source page of the original (author, license, history). */
  source: string;
  /** Attribution, only for CC BY / BY-SA. */
  author?: string;
  license?: string;
}

const P = (file: string, alt: string, source: string, author?: string, license?: string): PlacePhoto => ({
  file,
  alt,
  source,
  author,
  license,
});

const commons = (curid: number) => `https://commons.wikimedia.org/w/index.php?curid=${curid}`;

const PLACES: Record<PlaceKey, PlacePhoto> = {
  "new-york": P("new-york-city-lower-manhattan-skyline.webp", "Lower Manhattan skyline and One World Trade Center seen across the Hudson River", commons(87090471), "Fred Hsu", "CC BY-SA 4.0"),
  boston: P("boston-financial-district-skyline.webp", "Boston Financial District skyline and Rowes Wharf across the harbor in early morning light", commons(22492958), "Y.Sawa", "CC BY-SA 3.0"),
  philadelphia: P("philadelphia-center-city-skyline-schuylkill.webp", "Center City Philadelphia skyline reflected in the Schuylkill River", commons(173492358), "Mefman00", "CC BY-SA 4.0"),
  atlanta: P("atlanta-downtown-skyline-jackson-street-bridge.webp", "Downtown Atlanta skyline seen from the Jackson Street Bridge above Freedom Parkway", commons(178259184), "Marc Merlin", "CC BY-SA 4.0"),
  miami: P("miami-downtown-skyline-biscayne-bay.webp", "Downtown Miami skyline across Biscayne Bay under scattered clouds", commons(24274902), "Miamitom", "CC BY-SA 2.5"),
  chicago: P("chicago-skyline-grant-park.webp", "Chicago skyline with Willis Tower rising behind Grant Park and the lakefront", commons(124625428), "Sea Cow", "CC BY-SA 4.0"),
  dallas: P("dallas-skyline-arts-district.webp", "Downtown Dallas towers above the Arts District", commons(63756791), "Gattacal", "CC BY-SA 4.0"),
  houston: P("houston-downtown-skyline.webp", "Downtown Houston office towers against a clear sky", commons(8330682), "Hequals2henry", "CC BY-SA 3.0"),
  "los-angeles": P("los-angeles-downtown-skyline-echo-park.webp", "Downtown Los Angeles skyline at dusk beyond Echo Park Lake and its palm trees", commons(53790268), "Adoramassey", "CC BY-SA 4.0"),
  "san-francisco": P("san-francisco-skyline-golden-gate-marin.webp", "San Francisco skyline and hills seen across the bay from the Marin Headlands", commons(161349162)),
  toronto: P("toronto-skyline-harbourfront.webp", "Toronto skyline with the CN Tower seen from the harbour", commons(11824577), "Wladyslaw", "CC BY-SA 3.0"),
  montreal: P("montreal-downtown-skyline.webp", "Downtown Montréal skyline across the St. Lawrence River", commons(28703078), "MTLskyline", "CC BY-SA 3.0"),
  vancouver: P("vancouver-skyline-north-shore-mountains.webp", "Downtown Vancouver skyline below the North Shore Mountains", commons(86400743), "Kyle Pearce", "CC BY-SA 2.0"),
  calgary: P("calgary-downtown-skyline.webp", "Downtown Calgary skyline and the Calgary Tower under a cloudy sky", commons(69349590), "Realc", "CC BY-SA 4.0"),
  florence: P("florence-panorama-piazzale-michelangelo.webp", "Florence old town with the Duomo and Palazzo Vecchio seen from Piazzale Michelangelo", commons(88175370), "Ray in Manila", "CC BY 2.0"),
  london: P("london-city-skyline-thames.webp", "City of London skyline with the Gherkin seen across the River Thames", commons(4978324), "Diliff", "CC BY-SA 3.0"),
  berlin: P("berlin-brandenburg-gate-pariser-platz.webp", "Brandenburg Gate on Pariser Platz in Berlin, with the Tiergarten behind it", commons(62882965), "KK nationsonline", "CC BY-SA 4.0"),
  frankfurt: P("frankfurt-skyline-main-river.webp", "European Central Bank tower and the Frankfurt skyline reflected in the Main river at dawn", commons(41624392), "DXR", "CC BY-SA 4.0"),
  rome: P("rome-panorama-altare-della-patria.webp", "Twin church domes and Trajan's Column by the Imperial Forums, seen from the Altare della Patria in Rome", commons(41366201), "Petar Milošević", "CC BY-SA 4.0"),
  zurich: P("zurich-old-town-limmat.webp", "Grossmünster twin towers and Zurich old town along the Limmat river", commons(82962698), "Pedro Szekely", "CC BY-SA 2.0"),
  geneva: P("geneva-jet-d-eau-lake.webp", "Jet d'Eau fountain rising over Lake Geneva", commons(42497053), "Tiia Monto", "CC BY-SA 3.0"),
  paris: P("paris-eiffel-tower-seine-day.webp", "Eiffel Tower at the end of the Seine, seen from a bridge in western Paris", commons(59750353), "Guilhem Vellut", "CC BY 2.0"),
  nice: P("nice-promenade-des-anglais-baie-des-anges.webp", "Promenade des Anglais along the Baie des Anges in Nice, with Castle Hill beyond", commons(61545995), "Txllxt TxllxT", "CC BY-SA 4.0"),
  madrid: P("madrid-gran-via-metropolis.webp", "Metropolis Building dome and the Gran Vía in Madrid seen from a rooftop", commons(131073829), "Nan Palmero", "CC BY 2.0"),
  barcelona: P("barcelona-skyline-parc-guell.webp", "Barcelona rooftops stretching to the Mediterranean, seen from Park Güell", commons(47157694), "Chris Koerner", "CC BY 2.0"),
  amsterdam: P("amsterdam-herengracht-canal-houses.webp", "Canal houses and moored boats along the Herengracht in Amsterdam", commons(154416812), "Michielverbeek", "CC BY 4.0"),
  istanbul: P("istanbul-bosphorus-skyline-maidens-tower.webp", "Maiden's Tower in the Bosphorus with the Istanbul shoreline behind it", commons(111800276), "Radosław Botev", "CC BY 3.0"),
  dubai: P("dubai-skyline-burj-khalifa.webp", "Aerial view of the Dubai skyline with the Burj Khalifa and Sheikh Zayed Road towers", commons(82789105), "Tim Reckmann", "CC BY 2.0"),
  doha: P("doha-west-bay-skyline.webp", "West Bay towers of Doha seen across the water", commons(25558613), "Haakon S. Krohn", "CC BY-SA 3.0"),
  tokyo: P("tokyo-tower-skyline-dusk.webp", "Tokyo Tower lit at dusk above the surrounding city", "https://www.rawpixel.com/image/6042841/photo-image-background-public-domain-free"),
  singapore: P("singapore-cbd-skyline-dusk.webp", "Singapore Central Business District and Marina Bay at dusk", commons(81619823), "Basile Morin", "CC BY-SA 4.0"),
  sydney: P("sydney-opera-house-harbour-bridge-dusk.webp", "Sydney Opera House and Harbour Bridge across the harbour at dusk", commons(82284289), "Benh Lieu Song", "CC BY-SA 4.0"),
  seoul: P("seoul-skyline-han-river-yeouido.webp", "Yeouido towers in Seoul seen across the Han River", commons(56310166), "Bohao Zhao", "CC BY 3.0"),
  "hong-kong": P("hong-kong-victoria-harbour-skyline-dusk.webp", "Hong Kong skyline and Victoria Harbour at dusk, seen from Victoria Peak", commons(43134410), "Romain Pontida", "CC BY-SA 2.0"),
};

/** Destination slug → place shown. Airports: the city they serve. */
const BY_SLUG: Record<string, PlaceKey> = {
  "new-york-city-car-limo-service": "new-york",
  "boston-car-limo-service": "boston",
  "philadelphia-car-limo-service": "philadelphia",
  "atlanta-car-limo-service": "atlanta",
  "miami-car-limo-service": "miami",
  "chicago-car-limo-service": "chicago",
  "dallas-car-limo-service": "dallas",
  "houston-car-limo-service": "houston",
  "los-angeles-car-limo-service": "los-angeles",
  "san-francisco-car-limo-service": "san-francisco",
  "jfk-airport-car-limo-service": "new-york",
  "lga-airport-car-limo-service": "new-york",
  "ewr-airport-car-limo-service": "new-york",
  "bos-airport-car-limo-service": "boston",
  "ord-airport-car-limo-service": "chicago",
  "lax-airport-car-limo-service": "los-angeles",
  "sfo-airport-car-limo-service": "san-francisco",
  "mia-airport-car-limo-service": "miami",
  "canada-chauffeured-transportation": "toronto",
  "toronto-gta-car-limo-service": "toronto",
  "montreal-car-limo-service": "montreal",
  "vancouver-car-limo-service": "vancouver",
  "calgary-car-limo-service": "calgary",
  "yyz-airport-car-limo-service": "toronto",
  "yul-airport-car-limo-service": "montreal",
  "yvr-airport-car-limo-service": "vancouver",
  "yyc-airport-car-limo-service": "calgary",
  "europe-private-driver-chauffeur-planning": "florence",
  "uk-chauffeur-car-service": "london",
  "germany-chauffeur-car-service": "berlin",
  "italy-private-driver-chauffeur-service": "rome",
  "switzerland-chauffeur-car-service": "zurich",
  "paris-chauffeur-car-service": "paris",
  "nice-cannes-french-riviera-chauffeur-service": "nice",
  "madrid-chauffeur-car-service": "madrid",
  "barcelona-chauffeur-car-service": "barcelona",
  "amsterdam-chauffeur-private-car-service": "amsterdam",
  "istanbul-chauffeur-private-car-service": "istanbul",
  "uae-chauffeur-car-service": "dubai",
  "doha-chauffeur-car-service": "doha",
  "japan-private-driver-chauffeur-service": "tokyo",
  "singapore-chauffeur-limousine-service": "singapore",
  "australia-chauffeur-private-car-service": "sydney",
  "seoul-private-car-chauffeur-service": "seoul",
  "hong-kong-chauffeur-private-car-service": "hong-kong",
  "lhr-airport-chauffeur-transfer": "london",
  "cdg-airport-private-transfer": "paris",
  "fra-airport-private-transfer": "frankfurt",
  "gva-airport-private-transfer": "geneva",
  "zrh-airport-private-transfer": "zurich",
  "dxb-airport-private-transfer": "dubai",
  "hnd-airport-private-transfer": "tokyo",
  "hkg-airport-private-transfer": "hong-kong",
};

/** The hero photo of a destination page. Throws on a slug with no place, so a
 *  new destination cannot ship with a missing photo. */
export function destinationPhoto(slug: string): Photo {
  const key = BY_SLUG[slug];
  if (!key) throw new Error(`destination-photos: no place photo for "${slug}"`);
  const p = PLACES[key];
  return {
    src: `/images/photos/places/${p.file}`,
    alt: p.alt,
    ...(p.author && p.license ? { credit: { author: p.author, license: p.license, href: p.source } } : {}),
  };
}

/** Share image (og:image) of a destination page: its own place photo, cut to
 *  1200×630 JPG in public/images/og/places/ (same base name as the hero). The
 *  site default shows the DC fleet, wrong for Miami or Paris (feedback 17-dec).
 *  Regenerate with ffmpeg when a hero photo changes:
 *  scale=1200:-2,crop=1200:630 on the hero webp. */
export function destinationShareImage(slug: string) {
  const key = BY_SLUG[slug];
  if (!key) throw new Error(`destination-photos: no place photo for "${slug}"`);
  const p = PLACES[key];
  return { url: `/images/og/places/${p.file.replace(/\.webp$/, ".jpg")}`, width: 1200, height: 630, alt: p.alt };
}
