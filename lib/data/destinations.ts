/**
 * Nationwide & worldwide destinations linked from the mega menu (Airports,
 * Locations, Worldwide). Slugs = the client's redesign (kinsta), which the
 * menu already used; none of them exists on the live WordPress, so there is
 * nothing to redirect.
 *
 * One entry per route, rendered by app/[destination]/page.tsx through the
 * same ServicePage (index archetype) as every other hub. Registry entries
 * (lib/seo/pages.ts) and page content (lib/content/services/destinations.ts)
 * are generated from this list.
 *
 * Copy rule: service outside the DC region is coordinated by Infinity and
 * operated by vetted local affiliates. Only public facts here (airport names,
 * districts). No fleet totals, partner counts, prices or local offices.
 */
export type DestinationRegion = "us" | "canada" | "europe" | "middle-east" | "asia-pacific";
export type DestinationKind = "hub" | "country" | "city" | "airport";

export interface Destination {
  slug: string;
  /** Short label (menu, footer, "Also useful"). */
  label: string;
  h1: string;
  /** Place name used in running copy ("in London", "at Heathrow"). */
  name: string;
  kind: DestinationKind;
  region: DestinationRegion;
  /** Districts, venues or cities travelers ask for, as one list. */
  places: string;
  /** Airports served for this place (codes and names). */
  airports: string;
  /** Optional extra paragraph with local planning notes. */
  note?: string;
}

const D = (
  slug: string,
  label: string,
  h1: string,
  name: string,
  kind: DestinationKind,
  region: DestinationRegion,
  places: string,
  airports: string,
  note?: string
): Destination => ({ slug, label, h1, name, kind, region, places, airports, note });

export const DESTINATIONS: readonly Destination[] = [
  // ─── United States: cities ───
  D("new-york-city-car-limo-service", "New York City", "New York City Car & Limo Service", "New York City", "city", "us",
    "Midtown, Lower Manhattan, Hudson Yards, Brooklyn and Westchester", "JFK, LaGuardia (LGA) and Newark (EWR)",
    "Manhattan pickups depend on building access and street rules: send the exact entrance, not only the address."),
  D("boston-car-limo-service", "Boston", "Boston Car & Limo Service", "Boston", "city", "us",
    "the Financial District, Back Bay, the Seaport and Cambridge", "Boston Logan (BOS)"),
  D("philadelphia-car-limo-service", "Philadelphia", "Philadelphia Car & Limo Service", "Philadelphia", "city", "us",
    "Center City, University City and the Main Line", "Philadelphia International (PHL) and 30th Street Station"),
  D("atlanta-car-limo-service", "Atlanta", "Atlanta Car & Limo Service", "Atlanta", "city", "us",
    "Downtown, Midtown, Buckhead and the convention district", "Hartsfield-Jackson Atlanta International (ATL)"),
  D("miami-car-limo-service", "Miami / South Florida", "Miami & South Florida Car & Limo Service", "Miami and South Florida", "city", "us",
    "Brickell, Miami Beach, Fort Lauderdale and Palm Beach", "Miami (MIA), Fort Lauderdale (FLL) and Palm Beach (PBI)",
    "Cruise departures from PortMiami or Port Everglades need the ship, the terminal and the boarding time."),
  D("chicago-car-limo-service", "Chicago", "Chicago Car & Limo Service", "Chicago", "city", "us",
    "the Loop, River North, the Magnificent Mile and McCormick Place", "O’Hare (ORD) and Midway (MDW)"),
  D("dallas-car-limo-service", "Dallas", "Dallas Car & Limo Service", "Dallas", "city", "us",
    "Downtown, Uptown, Las Colinas and Fort Worth", "Dallas/Fort Worth (DFW) and Dallas Love Field (DAL)"),
  D("houston-car-limo-service", "Houston", "Houston Car & Limo Service", "Houston", "city", "us",
    "Downtown, the Galleria, the Energy Corridor and the Texas Medical Center", "George Bush Intercontinental (IAH) and Hobby (HOU)"),
  D("los-angeles-car-limo-service", "Los Angeles", "Los Angeles Car & Limo Service", "Los Angeles", "city", "us",
    "Downtown, Beverly Hills, Century City, Santa Monica and Burbank", "Los Angeles International (LAX), Burbank (BUR) and Van Nuys for private aviation",
    "Distances in Los Angeles are long and traffic is variable: hourly service often fits a day of meetings better than separate transfers."),
  D("san-francisco-car-limo-service", "San Francisco", "San Francisco Car & Limo Service", "San Francisco", "city", "us",
    "the Financial District, SoMa, Silicon Valley and Napa Valley", "San Francisco (SFO), Oakland (OAK) and San José (SJC)"),

  // ─── United States: airports ───
  D("jfk-airport-car-limo-service", "New York JFK", "JFK Airport Car & Limo Service", "JFK", "airport", "us",
    "Manhattan, Brooklyn, Long Island and Westchester", "John F. Kennedy International Airport (JFK), New York"),
  D("lga-airport-car-limo-service", "LaGuardia (LGA)", "LaGuardia Airport Car & Limo Service", "LaGuardia", "airport", "us",
    "Midtown, Lower Manhattan, Queens and Westchester", "LaGuardia Airport (LGA), New York"),
  D("ewr-airport-car-limo-service", "Newark (EWR)", "Newark Airport Car & Limo Service", "Newark", "airport", "us",
    "Manhattan, Jersey City and northern New Jersey", "Newark Liberty International Airport (EWR), New Jersey"),
  D("bos-airport-car-limo-service", "Boston Logan (BOS)", "Boston Logan Airport Car & Limo Service", "Boston Logan", "airport", "us",
    "Downtown Boston, Back Bay, Cambridge and the suburbs", "Boston Logan International Airport (BOS)"),
  D("ord-airport-car-limo-service", "Chicago O’Hare (ORD)", "O’Hare Airport Car & Limo Service", "O’Hare", "airport", "us",
    "the Loop, River North, Rosemont and the suburbs", "Chicago O’Hare International Airport (ORD)"),
  D("lax-airport-car-limo-service", "Los Angeles (LAX)", "LAX Airport Car & Limo Service", "LAX", "airport", "us",
    "Beverly Hills, Santa Monica, Century City and Downtown Los Angeles", "Los Angeles International Airport (LAX)"),
  D("sfo-airport-car-limo-service", "San Francisco (SFO)", "SFO Airport Car & Limo Service", "SFO", "airport", "us",
    "San Francisco, the Peninsula and Silicon Valley", "San Francisco International Airport (SFO)"),
  D("mia-airport-car-limo-service", "Miami (MIA)", "Miami Airport Car & Limo Service", "Miami International", "airport", "us",
    "Brickell, Miami Beach, Coral Gables and PortMiami", "Miami International Airport (MIA)"),

  // ─── Canada ───
  D("canada-chauffeured-transportation", "Canada", "Canada Chauffeured Transportation", "Canada", "hub", "canada",
    "Toronto, Montréal, Vancouver and Calgary", "Toronto Pearson (YYZ), Montréal-Trudeau (YUL), Vancouver (YVR) and Calgary (YYC)",
    "Cross-border trips need passports and enough time at customs: send each traveler’s flight and arrival terminal."),
  D("toronto-gta-car-limo-service", "Toronto", "Toronto & GTA Car & Limo Service", "Toronto and the GTA", "city", "canada",
    "Downtown, the Financial District, Yorkville and Mississauga", "Toronto Pearson (YYZ) and Billy Bishop (YTZ)"),
  D("montreal-car-limo-service", "Montréal", "Montréal Car & Limo Service", "Montréal", "city", "canada",
    "Downtown, Old Montréal and the Palais des congrès", "Montréal-Trudeau International (YUL)"),
  D("vancouver-car-limo-service", "Vancouver", "Vancouver Car & Limo Service", "Vancouver", "city", "canada",
    "Downtown, Coal Harbour, the cruise terminal and Whistler", "Vancouver International (YVR)"),
  D("calgary-car-limo-service", "Calgary", "Calgary Car & Limo Service", "Calgary", "city", "canada",
    "Downtown, the Beltline and the road to Banff", "Calgary International (YYC)"),
  D("yyz-airport-car-limo-service", "Toronto Pearson (YYZ)", "Toronto Pearson Airport Car & Limo Service", "Toronto Pearson", "airport", "canada",
    "Downtown Toronto, Mississauga and the GTA", "Toronto Pearson International Airport (YYZ)"),
  D("yul-airport-car-limo-service", "Montréal (YUL)", "Montréal-Trudeau Airport Car & Limo Service", "Montréal-Trudeau", "airport", "canada",
    "Downtown and Old Montréal", "Montréal-Trudeau International Airport (YUL)"),
  D("yvr-airport-car-limo-service", "Vancouver (YVR)", "Vancouver Airport Car & Limo Service", "Vancouver International", "airport", "canada",
    "Downtown Vancouver, the cruise terminal and Whistler", "Vancouver International Airport (YVR)"),
  D("yyc-airport-car-limo-service", "Calgary (YYC)", "Calgary Airport Car & Limo Service", "Calgary International", "airport", "canada",
    "Downtown Calgary, Banff and Canmore", "Calgary International Airport (YYC)"),

  // ─── Europe ───
  D("europe-private-driver-chauffeur-planning", "Europe", "Private Driver & Chauffeur Planning in Europe", "Europe", "hub", "europe",
    "the United Kingdom, France, Germany, Italy, Switzerland, Spain, the Netherlands and Türkiye", "London Heathrow, Paris CDG, Frankfurt, Geneva and Zurich, among others",
    "Multi-country trips can be sent as one request; each country and city is confirmed with its own local provider."),
  D("uk-chauffeur-car-service", "United Kingdom", "UK Chauffeur & Car Service", "the United Kingdom", "country", "europe",
    "London, Manchester, Oxford, Cambridge and the Southampton cruise terminals", "Heathrow, Gatwick, London City, Stansted, Luton and Manchester",
    "London and Manchester are planned as separate programs; intercity trips to Oxford, Cambridge or Southampton need the full address at both ends, and cruise transfers the ship and terminal."),
  D("germany-chauffeur-car-service", "Germany", "Germany Chauffeur & Car Service", "Germany", "country", "europe",
    "Frankfurt, Munich, Berlin, Düsseldorf and Hamburg, and trade fair venues", "Frankfurt (FRA), Munich (MUC) and Berlin (BER)",
    "Trade fair weeks fill local fleets early: send the fair, the hall and the dates as soon as they are set."),
  D("italy-private-driver-chauffeur-service", "Italy", "Italy Private Driver & Chauffeur Service", "Italy", "country", "europe",
    "Rome, Milan, Florence, Venice, Lake Como and the Amalfi Coast", "Rome Fiumicino (FCO), Milan Malpensa (MXP), Venice (VCE) and Naples (NAP)",
    "Historic centers restrict traffic: the chauffeur meets you at the nearest permitted point, confirmed in advance."),
  D("switzerland-chauffeur-car-service", "Switzerland", "Switzerland Chauffeur & Car Service", "Switzerland", "country", "europe",
    "Geneva, Zurich, Basel, Davos, St. Moritz and Gstaad", "Geneva (GVA), Zurich (ZRH) and Basel (BSL)"),
  D("paris-chauffeur-car-service", "Paris", "Paris Chauffeur & Car Service", "Paris", "city", "europe",
    "the 8th arrondissement, La Défense, Versailles and Disneyland Paris", "Charles de Gaulle (CDG), Orly (ORY), Le Bourget for private aviation and Gare du Nord"),
  D("nice-cannes-french-riviera-chauffeur-service", "Nice / Cannes", "Nice, Cannes & French Riviera Chauffeur Service", "the French Riviera", "city", "europe",
    "Nice, Cannes, Antibes, Saint-Tropez and Monaco", "Nice Côte d’Azur (NCE) and Cannes-Mandelieu for private aviation",
    "Festival and Grand Prix weeks change road access along the coast: send event dates early."),
  D("madrid-chauffeur-car-service", "Madrid", "Madrid Chauffeur & Car Service", "Madrid", "city", "europe",
    "Salamanca, the Paseo de la Castellana and IFEMA", "Madrid-Barajas (MAD) and Atocha station"),
  D("barcelona-chauffeur-car-service", "Barcelona", "Barcelona Chauffeur & Car Service", "Barcelona", "city", "europe",
    "the Eixample, the port and cruise terminals, and Fira Barcelona", "Barcelona-El Prat (BCN) and Sants station"),
  D("amsterdam-chauffeur-private-car-service", "Amsterdam", "Amsterdam Chauffeur & Private Car Service", "Amsterdam", "city", "europe",
    "the canal ring, Zuidas, the RAI and The Hague", "Amsterdam Schiphol (AMS)"),
  D("istanbul-chauffeur-private-car-service", "Istanbul", "Istanbul Chauffeur & Private Car Service", "Istanbul", "city", "europe",
    "the historic peninsula, Beyoğlu, Levent and the Bosphorus", "Istanbul Airport (IST) and Sabiha Gökçen (SAW)"),

  // ─── Middle East ───
  D("uae-chauffeur-car-service", "UAE", "UAE Chauffeur & Car Service", "the United Arab Emirates", "country", "middle-east",
    "Dubai, Abu Dhabi and Sharjah", "Dubai International (DXB), Al Maktoum (DWC) and Abu Dhabi (AUH)"),
  D("doha-chauffeur-car-service", "Doha / Qatar", "Doha & Qatar Chauffeur Service", "Doha", "city", "middle-east",
    "West Bay, the Pearl, Lusail and Msheireb", "Hamad International (DOH)"),

  // ─── Asia-Pacific ───
  D("japan-private-driver-chauffeur-service", "Japan", "Japan Private Driver & Chauffeur Service", "Japan", "country", "asia-pacific",
    "Tokyo, Kyoto, Osaka and Hakone", "Tokyo Haneda (HND), Narita (NRT) and Kansai (KIX)"),
  D("singapore-chauffeur-limousine-service", "Singapore", "Singapore Chauffeur & Limousine Service", "Singapore", "city", "asia-pacific",
    "the CBD, Marina Bay, Sentosa and the cruise centre", "Singapore Changi (SIN) and Seletar for private aviation"),
  D("australia-chauffeur-private-car-service", "Australia", "Australia Chauffeur & Private Car Service", "Australia", "country", "asia-pacific",
    "Sydney, Melbourne, Brisbane and Perth", "Sydney (SYD), Melbourne (MEL), Brisbane (BNE) and Perth (PER)"),
  D("seoul-private-car-chauffeur-service", "Seoul", "Seoul Private Car & Chauffeur Service", "Seoul", "city", "asia-pacific",
    "Gangnam, Jongno, Yeouido and COEX", "Incheon (ICN) and Gimpo (GMP)"),
  D("hong-kong-chauffeur-private-car-service", "Hong Kong", "Hong Kong Chauffeur & Private Car Service", "Hong Kong", "city", "asia-pacific",
    "Central, Admiralty, Kowloon and the cross-border routes to Shenzhen", "Hong Kong International (HKG)"),

  // ─── Worldwide airports ───
  D("lhr-airport-chauffeur-transfer", "London Heathrow (LHR)", "London Heathrow Chauffeur Transfers", "Heathrow", "airport", "europe",
    "Central London, the City, Canary Wharf and Windsor", "London Heathrow Airport (LHR)"),
  D("cdg-airport-private-transfer", "Paris CDG", "Paris CDG Airport Private Transfers", "Paris Charles de Gaulle", "airport", "europe",
    "Central Paris, La Défense and Disneyland Paris", "Paris Charles de Gaulle Airport (CDG)"),
  D("fra-airport-private-transfer", "Frankfurt (FRA)", "Frankfurt Airport Private Transfers", "Frankfurt Airport", "airport", "europe",
    "Frankfurt, the Messe, Wiesbaden and Mainz", "Frankfurt Airport (FRA)"),
  D("gva-airport-private-transfer", "Geneva (GVA)", "Geneva Airport Private Transfers", "Geneva Airport", "airport", "europe",
    "Geneva, Lausanne, Montreux and the French ski resorts", "Geneva Airport (GVA)"),
  D("zrh-airport-private-transfer", "Zurich (ZRH)", "Zurich Airport Private Transfers", "Zurich Airport", "airport", "europe",
    "Zurich, Zug, Lucerne and Davos", "Zurich Airport (ZRH)"),
  D("dxb-airport-private-transfer", "Dubai (DXB)", "Dubai Airport Private Transfers", "Dubai International", "airport", "middle-east",
    "Downtown Dubai, the Marina, DIFC and Abu Dhabi", "Dubai International Airport (DXB)"),
  D("hnd-airport-private-transfer", "Tokyo Haneda (HND)", "Tokyo Haneda Airport Private Transfers", "Haneda", "airport", "asia-pacific",
    "Central Tokyo, Shinagawa, Roppongi and Yokohama", "Tokyo Haneda Airport (HND)"),
  D("hkg-airport-private-transfer", "Hong Kong (HKG)", "Hong Kong Airport Private Transfers", "Hong Kong International", "airport", "asia-pacific",
    "Central, Kowloon and the cross-border routes to Shenzhen", "Hong Kong International Airport (HKG)"),
];

export const REGION_LABEL: Record<DestinationRegion, string> = {
  us: "United States",
  canada: "Canada",
  europe: "Europe",
  "middle-east": "Middle East",
  "asia-pacific": "Asia-Pacific",
};

/** Hub page of each region (the worldwide hub where there is none). */
export const REGION_HUB: Record<DestinationRegion, string> = {
  us: "/nationwide-worldwide-chauffeured-transportation",
  canada: "/canada-chauffeured-transportation",
  europe: "/europe-private-driver-chauffeur-planning",
  "middle-east": "/nationwide-worldwide-chauffeured-transportation",
  "asia-pacific": "/nationwide-worldwide-chauffeured-transportation",
};

export const destinationPath = (d: Destination) => `/${d.slug}`;
export const findDestination = (slug: string) => DESTINATIONS.find((d) => d.slug === slug);
