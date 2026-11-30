import { AIRPORT_PLACES } from "@/lib/data/quote";
import { FACT_FLIGHT, FACT_OFFICE, photo } from "./shared";
import type { ServiceContent } from "./types";

const AIRPORT_VEHICLES = ["mercedes-benz-s-class", "suv-and-luxury-suv", "mercedes-sprinter"] as const;

/** Airports: hub + DCA, IAD, BWI, private aviation and Union Station. */
export const AIRPORTS_CONTENT: Record<string, ServiceContent> = {
  "/airport-pick-and-drop-in-washington-dc": {
    archetype: "arrival",
    eyebrow: "DCA · IAD · BWI · Private aviation · Union Station",
    hero: photo("infinity-limo-washington-dc-professional-chauffeur-service-0121.webp", "Infinity chauffeurs in dark suits beside a row of black Cadillac Escalades", { caption: "Infinity chauffeurs · Cadillac Escalade" }),
    quotePreset: { service_type: "Airport Transfer", airport_direction: "From Airport" },
    meetBoard: true,
    review: { author: "Jessica Teel", excerpt: "I have used Infinity Limo Car the past 3 years for airport transportation for my family of four. The service is phenomenal, from instant responses when you reach out via email or phone to all chauffeurs arriving early before their designated time." },
    lead:
      "Private airport car service to and from Reagan National, Dulles and BWI, with flight tracking, a chauffeur holding a name sign when you book meet & greet, and room for your luggage.",
    intro: {
      title: "One airport plan across the Washington region",
      body: [
        "Choose the airport, share the flight and destination, and we plan the pickup. Flights are tracked, so the chauffeur is there when you land, early or late.",
        "Every transfer is private, door to door, from one traveler to a coordinated group arrival.",
      ],
    },
    trips: {
      title: "From one traveler to an airport program",
      items: [
        { title: "Individual transfers", text: "Home, hotel or office to the terminal and back." },
        { title: "Corporate & executive", text: "Meet & greet and straight to the first meeting.", href: "/executive-car-service-washington-dc" },
        { title: "Families", text: "SUVs and Sprinters with room for luggage." },
        { title: "Group arrivals", text: "Coordinated pickups for teams and attendees.", href: "/group-transportation-in-washington-dc" },
        { title: "Airport to airport", text: "Transfers between DCA, IAD and BWI." },
        { title: "Meetings & events", text: "Arrival waves for conferences and weddings.", href: "/meetings-conferences-transportation" },
      ],
    },
    vehicles: { title: "Vehicles for airport transfers", slugs: AIRPORT_VEHICLES },
    related: ["/point-to-point-transportation", "/corporate-travel-services-in-washington-dc", "/fleet"],
    faqTitle: "Airport Transportation Questions",
    faq: [
      { question: "Which airports do you serve?", answer: "Reagan National (DCA), Washington Dulles (IAD) and Baltimore/Washington (BWI), plus private aviation FBOs and Washington Union Station." },
      { question: "Do you track my flight if it's delayed or early?", answer: "Yes. Flights are tracked in real time and the pickup adjusts to the actual arrival." },
      { question: "Can you handle both drop-off and pickup?", answer: "Yes. We get you to the terminal with time to spare and meet you when you land." },
      { question: "How far in advance should I book?", answer: "As soon as your travel dates are confirmed, especially for holidays and busy weekends. Same-day requests are accommodated when a vehicle is available." },
      { question: "What affects the price of an airport ride?", answer: "The vehicle, the airport, the distance to your pickup or drop-off, and any stops or wait time." },
    ],
  },

  "/dca-airport-limousine-car-service": {
    archetype: "arrival",
    eyebrow: "Ronald Reagan Washington National · DCA",
    hero: photo("infinity-limo-washington-dc-luxury-suv-car-service-0676.webp", "Black Cadillac Escalade parked on a plaza, the U.S. Capitol dome behind", { caption: "U.S. Capitol · Cadillac Escalade" }),
    quotePreset: { service_type: "Airport Transfer", airport_direction: "From Airport", aviation_type: "Commercial", pickup: AIRPORT_PLACES.DCA },
    meetPoint: {
      code: "DCA",
      where: "Baggage claim, with a name sign",
      facts: [
        FACT_FLIGHT,
        { title: "We track the flight", text: "The pickup follows the actual landing time, early or late." },
        FACT_OFFICE,
      ],
    },
    review: { author: "Larry Furrer", excerpt: "[Our chauffeur] was right on time to pick me up at Reagan. He was helpful with my bags. He quickly figured the fastest way to my destination." },
    lead:
      "Private car service to and from Ronald Reagan Washington National Airport, minutes from downtown, Capitol Hill, Arlington and Alexandria.",
    intro: {
      title: "DCA pickups that follow the flight",
      body: [
        "Reagan National is the closest airport to downtown Washington, which makes timing everything. We track the flight, confirm the meeting plan and match the vehicle to your passengers and bags.",
        "Common trips connect DCA with downtown hotels, Capitol Hill, Arlington, Alexandria, corporate offices and destinations across Northern Virginia and Maryland.",
      ],
    },
    trips: {
      title: "From one traveler to a coordinated arrival",
      items: [
        { title: "Individual transfers", text: "DCA to a hotel, residence, office or meeting." },
        { title: "Corporate & executive", text: "Executives, clients and roadshow days.", href: "/executive-car-service-washington-dc" },
        { title: "Meetings & conferences", text: "Arrivals coordinated with hotels and venues.", href: "/meetings-conferences-transportation" },
        { title: "Group arrivals", text: "Sprinters or several vehicles for teams and attendees.", href: "/group-transportation-in-washington-dc" },
        { title: "Families", text: "Room for luggage." },
        { title: "Hotels & events", text: "Straight to a wedding hotel, venue or reception." },
      ],
    },
    vehicles: { title: "Vehicles for DCA transfers", slugs: AIRPORT_VEHICLES },
    related: ["/iad-airport-limo-car-service", "/bwi-airport-limo-car-service", "/areas/limousine-and-car-services-in-washington-dc"],
    faqTitle: "DCA Airport Questions",
    faq: [
      { question: "What areas do you serve from DCA?", answer: "Washington DC, Northern Virginia and Maryland, including Arlington, Alexandria, Fairfax, McLean, Reston, Bethesda, Silver Spring and Annapolis." },
      { question: "Where does the chauffeur meet me at DCA?", answer: "With meet & greet, at baggage claim, holding a sign with your name. Otherwise curbside, following the pickup instructions in your confirmation." },
      { question: "Are early-morning and late-night DCA pickups available?", answer: "Yes. Service runs 24/7." },
      { question: "Do you track my flight?", answer: "Yes. The pickup time follows the actual arrival, early or delayed." },
      { question: "What vehicles are available at DCA?", answer: "Sedans, the Mercedes-Benz S-Class, luxury SUVs including the 2026 Cadillac Escalade IQL, Sprinters and larger group vehicles." },
      { question: "What affects the price of a DCA ride?", answer: "The vehicle, the distance to your pickup or drop-off, and any stops or wait time." },
    ],
  },

  "/iad-airport-limo-car-service": {
    archetype: "arrival",
    eyebrow: "Washington Dulles International · IAD",
    hero: photo("infinity-limo-washington-dc-luxury-suv-car-service-0299.webp", "Black Cadillac Escalade parked by a covered walkway"),
    quotePreset: { service_type: "Airport Transfer", airport_direction: "From Airport", aviation_type: "Commercial", pickup: AIRPORT_PLACES.IAD },
    meetPoint: {
      code: "IAD",
      where: "Arrivals hall, with a name sign",
      facts: [
        FACT_FLIGHT,
        { title: "We track the flight", text: "Domestic or international, the pickup follows the actual arrival and leaves time for customs and baggage." },
        FACT_OFFICE,
      ],
    },
    review: { author: "DANIEL PAULINO", excerpt: "Superb service. [Our chauffeur] arrived early and assisted with all of our family’s needs. The ride was smooth and transfer at Dulles was flawless." },
    lead:
      "Private car service at Washington Dulles International: domestic and international arrivals connected with Tysons, Reston, Loudoun County and Washington DC.",
    intro: {
      title: "Dulles pickups for domestic and international arrivals",
      body: [
        "Dulles itineraries range from a solo executive to a family with luggage or a group landing on different flights. Complete flight, passenger and destination details let us plan the right meeting point and vehicle.",
        "With meet & greet, the chauffeur waits in the arrivals hall with a name sign, so international travelers are met as they come out of customs.",
      ],
    },
    trips: {
      title: "Business travel, families, meetings and groups",
      items: [
        { title: "Corporate arrivals", text: "Executives, clients and visiting teams.", href: "/executive-car-service-washington-dc" },
        { title: "International travelers", text: "Arrival planning with a confirmed meeting approach." },
        { title: "Families & private parties", text: "SUVs or Sprinters when a sedan isn't enough." },
        { title: "Meetings & conferences", text: "Scheduled arrivals and departures for programs.", href: "/meetings-conferences-transportation" },
        { title: "Group transfers", text: "Sprinters, minibuses or several vehicles.", href: "/group-transportation-in-washington-dc" },
        { title: "IAD departures", text: "Pickup planned back from your airline schedule." },
      ],
    },
    vehicles: { title: "Vehicles for Dulles passengers", slugs: AIRPORT_VEHICLES },
    related: ["/dca-airport-limousine-car-service", "/private-aviation-fbo-transportation", "/areas/limousine-and-car-service-in-virginia"],
    faqTitle: "Dulles Airport Questions",
    faq: [
      { question: "Do you offer meet & greet at Dulles?", answer: "Yes. The chauffeur waits in the arrivals hall with a name sign, which helps international arrivals and visiting executives." },
      { question: "Do you track international flights?", answer: "Yes. Arrival timing is followed and the pickup accounts for customs and baggage." },
      { question: "Where do you take travelers from IAD?", answer: "Anywhere in the region: Tysons, Reston, Herndon, Ashburn, Loudoun County, Washington DC and Maryland." },
      { question: "Can a group arriving on different flights be coordinated?", answer: "Yes. Share each flight and we group pickups or assign separate vehicles." },
      { question: "How early should my IAD departure pickup be?", answer: "We plan backward from your flight time, origin and preferred airport arrival window, allowing for traffic." },
    ],
  },

  "/bwi-airport-limo-car-service": {
    archetype: "arrival",
    eyebrow: "Baltimore/Washington International · BWI",
    hero: photo("infinity-limo-washington-dc-luxury-suv-car-service-0012.webp", "Black Cadillac Escalade parked before a large sunburst mural"),
    quotePreset: { service_type: "Airport Transfer", airport_direction: "From Airport", aviation_type: "Commercial", pickup: AIRPORT_PLACES.BWI },
    meetPoint: {
      code: "BWI",
      where: "Baggage claim, with a name sign",
      facts: [
        FACT_FLIGHT,
        { title: "We track the flight", text: "The pickup follows the actual landing, which matters on the longer drives from BWI into DC and Virginia." },
        FACT_OFFICE,
      ],
    },
    review: { author: "jack anderson", excerpt: "My driver was great. He was at the Dulles airport on time, and was clear in the pickup location instructions. He also dropped me off right at my vehicle at the BWI airport parking garage. Excellent service." },
    lead:
      "Private car service at Baltimore/Washington International Thurgood Marshall Airport, connecting BWI with Baltimore, Annapolis, Maryland, Washington DC and Northern Virginia.",
    intro: {
      title: "BWI car service for the wider region",
      body: [
        "BWI trips often run longer across the region, so the plan accounts for the flight, the party and the timing at the other end: a downtown DC meeting, an Annapolis hotel or a Northern Virginia home.",
        "Curbside pickup or meet & greet, with flight tracking on every arrival.",
      ],
    },
    trips: {
      title: "Business trips, private travel and groups",
      items: [
        { title: "Washington DC connections", text: "Hotels, offices, venues and residences in the city." },
        { title: "Northern Virginia travel", text: "Arlington, Alexandria, Fairfax and beyond." },
        { title: "Maryland destinations", text: "Baltimore, Annapolis and Maryland hotels and offices.", href: "/maryland-chauffeured-transportation" },
        { title: "Corporate transportation", text: "Executives, employees and visiting teams.", href: "/corporate-travel-services-in-washington-dc" },
        { title: "Meeting & group arrivals", text: "Attendees, conventions and private groups.", href: "/meetings-conferences-transportation" },
        { title: "BWI departures", text: "Pickup planned back from the flight schedule." },
      ],
    },
    vehicles: { title: "Vehicles for BWI passengers", slugs: AIRPORT_VEHICLES },
    related: ["/areas/limousine-and-car-services-in-baltimore", "/dca-airport-limousine-car-service", "/iad-airport-limo-car-service"],
    faqTitle: "BWI Airport Questions",
    faq: [
      { question: "What areas do you serve from BWI?", answer: "Baltimore, Annapolis and Maryland, plus Washington DC and Northern Virginia." },
      { question: "Do you provide meet & greet at BWI?", answer: "Yes. The chauffeur meets you at baggage claim with a name sign, helps with luggage and walks you to the vehicle." },
      { question: "Do you track my flight?", answer: "Yes. Pickup time adjusts to early, delayed or on-time arrivals." },
      { question: "Can you handle both pickups and drop-offs?", answer: "Yes. Departures are timed from your flight; arrivals follow the flight." },
      { question: "What affects the price of a BWI ride?", answer: "The vehicle, the distance between BWI and your address, and any stops or wait time." },
    ],
  },

  "/private-aviation-fbo-transportation": {
    archetype: "arrival",
    hero: photo("infinity-limo-washington-dc-mercedes-s-class-car-service-0584.webp", "Black Mercedes-Benz S-Class parked beside a brick wall"),
    quotePreset: { service_type: "Airport Transfer", airport_direction: "From Airport", aviation_type: "Private / FBO" },
    meetPoint: {
      code: "FBO",
      where: "Inside the FBO lobby",
      facts: [
        { title: "Send the tail number and FBO name", text: "We track the aircraft, not the airline. Add the airport, the scheduled time, passengers and bags." },
        { title: "Landside, unless confirmed", text: "Ramp or planeside access is controlled by each airport and FBO. Without it, the chauffeur waits at the point the facility designates." },
        FACT_OFFICE,
      ],
    },
    lead:
      "Landside transportation for private aircraft passengers and crews at FBOs serving DCA, IAD, BWI and regional general aviation airports.",
    intro: {
      title: "Where the chauffeur waits at each FBO",
      body: [
        "Private aviation needs more than an airport code. Share the airport, the FBO or operator, the aircraft schedule (and tail number if available), passengers, luggage and destination, and we coordinate the vehicle with the facility's pickup instructions.",
        "With meet & greet, the chauffeur waits in the FBO lobby. From there to a hotel, office, meeting or another airport, and back for the departure.",
      ],
    },
    trips: {
      title: "Where private aviation pickups happen",
      lead: "Naming an FBO here does not imply a partnership.",
      items: [
        { title: "IAD", text: "Dulles-area FBOs such as Signature Aviation and Atlantic Aviation." },
        { title: "DCA", text: "Reagan National's general aviation terminal." },
        { title: "BWI", text: "BWI-area private aviation facilities." },
        { title: "Regional airports", text: "Manassas, Leesburg, Montgomery County Airpark, Frederick and others on request." },
        { title: "FBO to FBO", text: "Transfers between facilities or to a commercial terminal." },
        { title: "Crew movements", text: "FBO to hotel and back for pilots and crew." },
      ],
    },
    vehicles: {
      title: "Vehicles for private aviation",
      slugs: ["mercedes-benz-s-class", "cadillac-escalade-iql", "suv-and-luxury-suv"],
    },
    related: ["/executive-car-service-washington-dc", "/corporate-roadshow-transportation", "/nationwide-worldwide-chauffeured-transportation"],
    faqTitle: "Private Aviation Questions",
    faq: [
      { question: "What information do you need for an FBO pickup?", answer: "Airport, confirmed FBO, scheduled arrival date and time, tail number if available, passengers and luggage, destination and a reachable contact." },
      { question: "Do you guarantee ramp or tarmac pickup?", answer: "No. Access is governed by the airport and FBO; we follow the facility's designated meeting point unless planeside access is confirmed." },
      { question: "Can you coordinate separate arrivals or multiple aircraft?", answer: "Yes. Send each aircraft schedule, FBO, passenger group and destination." },
      { question: "Can you transport pilots and crew?", answer: "Yes. Crew movements between the FBO, hotel and other destinations can be scheduled, including returns." },
      { question: "Do you serve FBOs beyond DCA, IAD and BWI?", answer: "Yes. Share the regional airport and FBO along with the full route." },
    ],
  },

  "/washington-union-station-car-service": {
    archetype: "arrival",
    hero: photo("infinity-limo-washington-dc-sprinter-van-transportation-union-station-0425.webp", "Black Mercedes-Benz Sprinter vans lined up at a city curb"),
    quotePreset: { service_type: "Point-to-Point", pickup: AIRPORT_PLACES.WAS },
    meetPoint: {
      code: "WAS",
      where: "Meeting point sent with your confirmation",
      facts: [
        { title: "Send the train", text: "Train number, date and scheduled arrival, plus passengers, bags and the destination." },
        { title: "Platform to curb takes time", text: "The pickup allows for leaving the platform and collecting bags, not just the arrival time on the board." },
        FACT_OFFICE,
      ],
    },
    lead:
      "Chauffeured pickups and drop-offs at Washington Union Station, connected to hotels, offices, residences and the region's airports.",
    intro: {
      title: "Rail travel has its own timing",
      body: [
        "A train arrival isn't curbside readiness: passengers need time to leave the platform and collect bags. Share the train, party and destination, and we confirm a meeting point and timing that fit.",
        "For departures, the pickup is set from your boarding needs, not just the departure time.",
        "Infinity Limo Car is an independent provider, not affiliated with Union Station or Amtrak.",
      ],
    },
    vehicles: {
      title: "Vehicles for station transfers",
      slugs: ["sedan", "suv-and-luxury-suv", "mercedes-sprinter"],
    },
    related: ["/point-to-point-transportation", "/airport-pick-and-drop-in-washington-dc", "/areas/limousine-and-car-services-in-washington-dc"],
    faqTitle: "Union Station Questions",
    faq: [
      { question: "Can you guarantee pickup the moment the train arrives?", answer: "Arrival and readiness differ. Follow the confirmed meeting plan and contact the chauffeur once you've left the platform with your bags." },
      { question: "Can Union Station service connect to an airport?", answer: "Yes. Share the train and flight details so the transfer window is realistic." },
      { question: "Should I book point-to-point or hourly?", answer: "Point-to-point for a direct transfer; hourly if the day continues with meetings or several stops." },
      { question: "Can a larger party be accommodated?", answer: "Yes. Tell us passengers and bags so we can assign an SUV, Sprinter or several vehicles." },
    ],
  },
};
