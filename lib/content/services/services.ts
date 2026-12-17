import { STEPS_GROUP, STEPS_TRIP, photo } from "./shared";
import type { ServiceContent } from "./types";

/** Services group: hub, private, occasions and tours. */
export const SERVICES_CONTENT: Record<string, ServiceContent> = {
  "/services": {
    archetype: "index",
    hero: photo("infinity-limo-washington-dc-luxury-vehicle-fleet-0186.webp", "Infinity fleet lined up: Mercedes-Benz S-Class, Cadillac, Mercedes EQ and Sprinter vans", { caption: "Infinity fleet · S-Class, Cadillac and Sprinters" }),
    quotePreset: {},
    lead:
      "Airport transfers, business travel, private journeys and group transportation across Washington DC, Northern Virginia and Maryland, with nationwide and worldwide coordination when the trip goes further.",
    intro: {
      title: "The right service depends on the itinerary",
      body: [
        "A single airport transfer and a three-day conference do not need the same plan. Start with the kind of trip you are arranging, or send us the whole itinerary when it crosses several categories.",
        "Send it by email or call. The office is staffed 24/7 and usually replies within minutes.",
      ],
    },
    // Order: Strategic Intake 1.3 / 2.2 (same criterion as lib/data/services.ts).
    children: {
      title: "Choose your service",
      links: [
        { href: "/airport-pick-and-drop-in-washington-dc", text: "Between DCA, IAD or BWI and homes, hotels, offices and venues, timed to the actual landing." },
        { href: "/corporate-travel-services-in-washington-dc", text: "Executive car service, corporate accounts, roadshows, meetings and conventions." },
        { href: "/point-to-point-transportation", text: "A direct, prearranged transfer between two addresses at a set time." },
        { href: "/hourly-as-directed-chauffeur-service", text: "A chauffeur and vehicle by the hour for meetings, errands and multi-stop days." },
        { href: "/wine-tour-services-in-washington-dc", text: "Loudoun and Virginia wine country with a planned, comfortable return.", featured: true },
        { href: "/group-transportation-in-washington-dc", text: "One plan for every passenger, vehicle and stop, from a single Sprinter to a coach program." },
        { href: "/charter-bus-service-washington-dc", text: "Minibuses and motor coaches for groups, events and corporate programs." },
        { href: "/event-transportation-washington-dc", text: "Commanders and Ravens games, concerts, galas and holiday parties, with the ride home arranged in advance." },
        { href: "/arlington-cemetery-professional-funeral-transportation-in-washington-dc", text: "Family and guest transportation handled with care, including Arlington National Cemetery." },
        { href: "/washingtondc-city-tour-private", text: "Monuments, museums and neighborhoods on your own schedule." },
        { href: "/wedding-transportation-in-washington-dc", text: "The couple, the wedding party and guests, timed to the ceremony and reception." },
        { href: "/prom-services-in-washington-dc", text: "A clear pickup, photo-stop and return plan for prom night." },
        { href: "/nationwide-worldwide-chauffeured-transportation", text: "Beyond the DC region through vetted affiliates, with one point of contact." },
      ],
    },
    vehicles: {
      title: "The vehicle should fit the journey",
      lead: "Passenger count, luggage and the purpose of the trip shape the recommendation.",
      slugs: ["mercedes-benz-s-class", "mercedes-sprinter", "coach"],
    },
    related: ["/fleet", "/areas", "/get-a-quote"],
    faqTitle: "Service Questions",
    faq: [
      { question: "What transportation services does Infinity Limo Car provide?", answer: "Airport transfers, corporate and executive travel, point-to-point and hourly service, meetings and conferences, group transportation, weddings, prom, private tours, wine tours and funeral transportation across Washington DC, Northern Virginia and Maryland." },
      { question: "Do I need point-to-point or hourly service?", answer: "Point-to-point suits a defined pickup and destination. Hourly (as-directed) service is better when the day includes several stops, waiting time or a schedule that may change." },
      { question: "Can you coordinate transportation for a large group?", answer: "Yes. Groups are planned from the headcount, luggage, pickup points and schedule, and may combine Sprinters, minibuses, motor coaches or several vehicles under one plan." },
      { question: "Can I travel outside Washington DC?", answer: "Yes. We serve Northern Virginia and Maryland directly, and coordinate nationwide and worldwide service through vetted affiliate providers." },
      { question: "What should I include in a quote request?", answer: "Date, pickup time, pickup and destination addresses, passenger count, luggage and any stops. For events or complex itineraries, add flight, hotel, venue and schedule details." },
    ],
  },

  "/point-to-point-transportation": {
    archetype: "business",
    hero: photo("infinity-limo-washington-dc-luxury-suv-car-service-dc-landmark-0136.webp", "Black Cadillac Escalade ESV in profile on a plaza, the U.S. Capitol dome in the distance", { caption: "U.S. Capitol · Cadillac Escalade ESV" }),
    quotePreset: { service_type: "Point-to-Point" },
    review: { author: "Larry B", excerpt: "[Our chauffeur] and the entire Infinity team were fabulous! They smoothly picked us up at a crowded venue and were extremely punctual and professional!" },
    lead:
      "Door-to-door private car service between a set pickup and destination: residences, offices, hotels, restaurants and venues across the DC region.",
    intro: {
      title: "One route, one schedule, no detours",
      body: [
        "Point-to-point service starts from a defined origin, destination and pickup time. Tell us where the trip starts, where it ends, when you need to travel and how many people and bags are moving, and we match the vehicle and confirm the plan.",
        "When an airport is the main origin or destination, use our airport service, which adds flight tracking and terminal pickup planning.",
      ],
    },
    trips: {
      title: "Everyday and planned travel",
      items: [
        { title: "Home and office", text: "Scheduled rides between home and the workplace or a business destination." },
        { title: "Hotel and meeting venue", text: "Direct movement between lodging and a conference, appointment or event." },
        { title: "Office and restaurant", text: "Business meals, hosted guests and executive evenings." },
        { title: "Home and event venue", text: "Weddings, dinners, performances and special events." },
        { title: "Union Station and hotel", text: "A rail arrival taken straight to the hotel or office.", href: "/washington-union-station-car-service" },
        { title: "Shared route for a party", text: "One suitable group vehicle, or several, for passengers traveling together." },
      ],
    },
    process: { title: "Plan the route in four steps", items: STEPS_TRIP },
    vehicles: {
      title: "Pick the vehicle for the trip",
      slugs: ["sedan", "mercedes-benz-s-class", "luxury-suv", "mercedes-sprinter"],
    },
    related: ["/hourly-as-directed-chauffeur-service", "/airport-pick-and-drop-in-washington-dc", "/group-transportation-in-washington-dc"],
    faqTitle: "Point-to-Point Questions",
    faq: [
      { question: "What is point-to-point transportation?", answer: "Prearranged chauffeured service between a defined pickup location and destination at a scheduled time." },
      { question: "When should I choose hourly service instead?", answer: "When you need multiple stops, standby time between appointments, or the flexibility to change the itinerary during service." },
      { question: "Can a point-to-point trip include a stop?", answer: "Mention it in your request. A short stop can often be added; several stops or long waits usually fit hourly service better." },
      { question: "Can I book the return trip too?", answer: "Yes. The return is planned as its own journey, with its own pickup time and location." },
      { question: "Can point-to-point service work for groups?", answer: "Yes. The vehicle is chosen from the confirmed passenger count, luggage and route. Larger or multi-vehicle movements are handled as group transportation." },
    ],
  },

  "/hourly-as-directed-chauffeur-service": {
    archetype: "business",
    hero: photo("infinity-limo-washington-dc-luxury-suv-car-service-waldorf-astoria-0115.webp", "Black Cadillac Escalade IQ parked at a building entrance, front three-quarter view"),
    quotePreset: { service_type: "Hourly / As Directed" },
    review: { author: "LAllegro Smith", excerpt: "[Our chauffeur] was a professional and was a centerpiece to my proposal in driving around my fiancée and her best friend on an engagement scavenger hunt that included 8 stops." },
    lead:
      "A chauffeur and vehicle reserved by the hour, available between meetings, meals and stops while your schedule takes shape.",
    intro: {
      title: "A vehicle and chauffeur on your schedule",
      body: [
        "Hourly, or as-directed, service is for days that cannot be reduced to one pickup and one destination. The vehicle stays with you through the reserved window: it waits between appointments, takes extra stops and adjusts as plans change.",
        "Share the service window, starting point, known stops and expected finish so we can recommend the right vehicle.",
      ],
    },
    trips: {
      title: "Business days, events and multi-stop plans",
      items: [
        { title: "Executive day use", text: "Offices, hotels, meetings, restaurants and appointments in one day." },
        { title: "Roadshows", text: "Back-to-back meetings with a schedule that can shift.", href: "/corporate-roadshow-transportation" },
        { title: "Evenings out", text: "Dinner followed by a show, a reception or several stops." },
        { title: "Private sightseeing", text: "Monuments, museums and neighborhoods at your own pace.", href: "/washingtondc-city-tour-private" },
        { title: "Shopping and errands", text: "Several stops with the vehicle waiting at each." },
        { title: "Golf and club days", text: "Equipment, tee time, post-round stops and the ride home." },
      ],
    },
    process: {
      title: "Define hours, stops and finish",
      items: [
        { title: "Set the service window", kind: "window", text: "Start time, expected duration and finish location." },
        { title: "Share known stops", kind: "route", text: "Addresses and approximate times, even if they may change." },
        { title: "Confirm passengers and vehicle", kind: "party", text: "Headcount, luggage and preferred vehicle class." },
        { title: "Name a trip contact", kind: "review", text: "One reachable person to direct changes during service." },
      ],
      note: "Parking, tolls and extended time beyond the reserved window are confirmed in your quote.",
    },
    vehicles: {
      title: "Vehicles for hourly service",
      slugs: ["mercedes-benz-s-class", "luxury-suv", "cadillac-escalade-iql", "mercedes-sprinter"],
    },
    related: ["/point-to-point-transportation", "/executive-car-service-washington-dc", "/washingtondc-city-tour-private"],
    faqTitle: "Hourly Service Questions",
    faq: [
      { question: "What does as-directed service mean?", answer: "The chauffeur and vehicle are reserved for a period of time and follow your directions within that window, instead of one fixed transfer." },
      { question: "Is there a minimum booking?", answer: "Yes. Hourly service has a 3-hour minimum." },
      { question: "Can I change the itinerary during service?", answer: "Yes. Your designated trip contact can add or change stops within the reserved window." },
      { question: "Can hourly service start at an airport?", answer: "Yes. Share the flight details and the stops that follow, and the window starts from the scheduled pickup." },
      { question: "Is hourly service worth it for one direct trip?", answer: "Usually not. A single pickup and destination is better handled as point-to-point service." },
    ],
  },

  "/charter-bus-service-washington-dc": {
    archetype: "business",
    hero: photo("motorcoach.webp", "Black full-size motorcoach parked on a road beside a lawn", { bw: true }),
    quotePreset: { service_type: "Group Transportation" },
    lead:
      "Minibuses and full-size motor coaches with professional drivers for corporate groups, conventions, weddings, tours and regional group travel.",
    intro: {
      title: "Size the coach to the group and the itinerary",
      body: [
        "A charter is chauffeured group transportation, never self-drive. We plan the vehicle mix from the headcount, luggage, pickup points and schedule, from a single minibus to several coaches running in waves.",
        "Share each movement and its timing so we can match the right vehicles and confirm one plan for the whole group.",
      ],
    },
    trips: {
      title: "Where charter buses fit",
      items: [
        { title: "Corporate groups", text: "Offsites, team outings, site visits and client events." },
        { title: "Meetings & conventions", text: "Hotel-to-venue loops, arrival waves and off-site dinners.", href: "/convention-transportation-washington-dc" },
        { title: "Airport groups", text: "Coordinated DCA, IAD and BWI arrivals and departures." },
        { title: "Weddings & private events", text: "Guest shuttles between hotel blocks, ceremony and reception.", href: "/wedding-transportation-in-washington-dc" },
        { title: "Tours & custom itineraries", text: "Sightseeing, wine country and multi-stop days." },
        { title: "Regional group travel", text: "Multi-day and out-of-town trips planned as one program." },
      ],
    },
    process: { title: "From headcount to departure", items: STEPS_GROUP },
    vehicles: {
      title: "Group vehicles",
      slugs: ["mercedes-sprinter", "mini-bus", "coach"],
    },
    related: ["/group-transportation-in-washington-dc", "/hotel-event-shuttle-service", "/convention-transportation-washington-dc"],
    faqTitle: "Charter Bus Questions",
    faq: [
      { question: "Is this a self-drive bus rental?", answer: "No. Every charter includes a professional driver." },
      { question: "Should we choose a minibus or a motor coach?", answer: "It depends on the confirmed headcount, luggage and route. Minibuses suit mid-size groups; motor coaches carry up to 55 passengers." },
      { question: "Can several vehicles be coordinated?", answer: "Yes. Multiple vehicles can run together or in waves, with one plan covering every pickup and destination." },
      { question: "Can a charter include sightseeing or several stops?", answer: "Yes. List each stop and its timing so the route and service window can be planned." },
      { question: "What do you need for a charter quote?", answer: "Dates, headcount, luggage, every pickup and destination with times, and an on-site contact." },
    ],
  },

  "/washingtondc-city-tour-private": {
    archetype: "occasion",
    hero: photo("infinity-limo-washington-dc-luxury-suv-car-service-dc-landmark-0040.webp", "Black SUV in profile on a plaza, the U.S. Capitol dome in the distance", { caption: "U.S. Capitol · Luxury SUV" }),
    quotePreset: { service_type: "Tours / Custom" },
    gallery: [
      photo("infinity-limo-mercedes-s-class-tall-0018.webp", "Black Mercedes-Benz S-Class parked before an arched stone entrance", { caption: "Waldorf Astoria · Mercedes-Benz S-Class" }),
      photo("infinity-limo-washington-dc-luxury-vehicle-fleet-0254.webp", "Two black Cadillac Escalades parked below the Marine Corps War Memorial", { caption: "Marine Corps War Memorial · Cadillac Escalade" }),
      photo("infinity-limo-washington-dc-luxury-suv-car-service-0611.webp", "Black SUV in profile with the U.S. Capitol behind", { caption: "U.S. Capitol · SUV" }),
    ],
    review: { author: "Jose Martinez", excerpt: "The private setting made it personal and flexible: we got to spend more time at the places that interested us most, without feeling rushed. The vehicle was clean and comfortable, and everything was very well organized." },
    lead:
      "Private, chauffeured sightseeing through Washington's monuments, museums and neighborhoods, on your schedule and at your pace.",
    intro: {
      title: "Your route, your stops, your vehicle",
      body: [
        "Choose the monuments, museums, neighborhoods and restaurants you want to see, and we plan an efficient route with pickup at your hotel, residence or the airport.",
        "Daytime highlights or the monuments lit up after dark. Couples, families, corporate guests and groups all travel privately.",
      ],
    },
    trips: {
      title: "Popular stops",
      items: [
        { title: "The National Mall", text: "Lincoln, Jefferson, WWII, Vietnam Veterans and MLK Jr. memorials and the Washington Monument." },
        { title: "Capitol Hill", text: "The U.S. Capitol, Library of Congress and Supreme Court." },
        { title: "Smithsonian museums", text: "Drop-off and pickup timed around the museums you choose." },
        { title: "Georgetown", text: "Historic streets, the waterfront and dining." },
        { title: "Embassy Row & the Cathedral", text: "Massachusetts Avenue and Washington National Cathedral." },
        { title: "The Wharf", text: "Waterfront dining to close the day." },
      ],
    },
    day: {
      title: "A tour day, in order",
      items: [
        { title: "Pickup", text: "Your hotel, residence or the airport, at the time you set." },
        { title: "The National Mall", text: "Lincoln, Jefferson, WWII, Vietnam Veterans and MLK Jr. memorials, with stops for photos." },
        { title: "Capitol Hill", text: "The U.S. Capitol, the Library of Congress and the Supreme Court." },
        { title: "Lunch or a museum", text: "Drop-off and pickup timed around the Smithsonian museums you choose." },
        { title: "After dark", text: "The memorials and the Capitol lit up, then the ride back." },
      ],
      note: "We provide transportation; attraction admission and timed-entry tickets are booked separately. A dedicated guide can be requested when you reserve.",
    },
    vehicles: {
      title: "Vehicles for private tours",
      slugs: ["mercedes-benz-s-class", "luxury-suv", "mercedes-sprinter", "stretch-limo"],
    },
    related: ["/hourly-as-directed-chauffeur-service", "/wine-tour-services-in-washington-dc", "/group-transportation-in-washington-dc"],
    faqTitle: "Private Tour Questions",
    faq: [
      { question: "Which landmarks can we visit?", answer: "The White House area, U.S. Capitol, Lincoln Memorial, Washington Monument, Jefferson Memorial, MLK Jr. Memorial, WWII and Vietnam Veterans memorials, the Smithsonian museums, Georgetown, Capitol Hill, The Wharf and more." },
      { question: "Can we customize the itinerary?", answer: "Yes. Every tour follows your interests, schedule, group size and pickup location." },
      { question: "How long should we book?", answer: "A shorter tour covers the major monuments; a longer booking leaves time for museums, meals and neighborhoods. Tell us what you want to see and we'll suggest a duration." },
      { question: "Do you offer evening monument tours?", answer: "Yes. Many guests prefer seeing the memorials and the Capitol illuminated at night." },
      { question: "Does the chauffeur narrate the tour?", answer: "Chauffeurs handle timing and routing. If you want a dedicated guide or historical narration, ask when you reserve." },
      { question: "Are attraction tickets included?", answer: "No. Admission and timed-entry tickets are booked separately; share the times so transportation fits around them." },
    ],
  },

  "/wedding-transportation-in-washington-dc": {
    archetype: "occasion",
    hero: photo("infinity-limo-washington-dc-professional-chauffeur-service-0798.webp", "Bride and groom walking toward a black Lincoln Navigator"),
    quotePreset: { service_type: "Meetings & Events", event_details: "Wedding" },
    gallery: [
      photo("infinity-limo-washington-dc-professional-chauffeur-service-0246.webp", "Infinity chauffeur in a dark suit beside black Cadillac Escalades", { crop: "center" }),
      photo("infinity-limo-washington-dc-professional-chauffeur-service-0217.webp", "A couple kissing at the open rear door of a black SUV"),
      photo("infinity-limo-washington-dc-luxury-suv-car-service-waldorf-astoria-0612.webp", "Black Cadillac Escalade IQ parked at a hotel entrance"),
    ],
    review: { author: "Symone Koduah", excerpt: "We had the pleasure of riding with [our chauffeur] in the luxury sprinter van to our wedding. He was an excellent driver. Very professional and courteous. The sprinter van was clean well maintained and it came with Bluetooth capabilities." },
    lead:
      "Transportation for the couple, the wedding party, family and guests, timed to the ceremony, the reception and the ride home.",
    intro: {
      title: "Every pickup set against the wedding timeline",
      body: [
        "A wedding day moves several groups through several places on a tight schedule. We map each location, separate the passenger groups and build in buffers so the couple arrives on time and guests get home safely.",
        "From a single limousine for the couple to guest shuttles between hotel blocks and the venue, one plan covers the whole day.",
      ],
    },
    trips: {
      title: "Every part of the wedding party",
      items: [
        { title: "The couple", text: "Arrival, photo stops and a getaway car at the end of the night." },
        { title: "Wedding party", text: "Bridesmaids and groomsmen moved together, on time." },
        { title: "Family", text: "Parents and grandparents with door-to-door care." },
        { title: "Guest shuttles", text: "Loops between hotel blocks, ceremony and reception.", href: "/hotel-event-shuttle-service" },
        { title: "Out-of-town arrivals", text: "DCA, IAD and BWI pickups for guests flying in.", href: "/airport-pick-and-drop-in-washington-dc" },
        { title: "Rehearsal & after-party", text: "The evenings around the wedding day." },
      ],
    },
    day: {
      title: "The wedding day, in order",
      items: [
        { title: "Getting ready", text: "Pickups at the hotel or home where the couple and the wedding party dress." },
        { title: "To the ceremony", text: "Each group arrives on its own schedule: family, wedding party, then the couple." },
        { title: "Photos", text: "Stops between the ceremony and the reception, with time built in for traffic." },
        { title: "Reception", text: "Guest loops between hotel blocks and the venue while the party runs." },
        { title: "The last ride", text: "The getaway car and guest returns, set before the night begins." },
      ],
    },
    vehicles: {
      title: "Wedding vehicles",
      slugs: ["stretch-limo", "mercedes-sprinter", "luxury-suv", "mini-bus"],
    },
    related: ["/hotel-event-shuttle-service", "/group-transportation-in-washington-dc", "/charter-bus-service-washington-dc"],
    faqTitle: "Wedding Transportation Questions",
    faq: [
      { question: "What wedding transportation do you provide?", answer: "Transportation for the couple, wedding party, family and guests, from the hotel to the ceremony, reception and home, plus guest shuttles and airport arrivals." },
      { question: "Can we use different vehicles for different groups?", answer: "Yes. A limousine for the couple, an SUV for family and a Sprinter or minibus for guests can run under one plan." },
      { question: "Can you handle separate ceremony and reception venues?", answer: "Yes. We plan routing and timing across every venue and build in buffers for photos and traffic." },
      { question: "How early should we book?", answer: "As soon as your date and venues are set, especially for peak wedding season, so your preferred vehicles are available." },
      { question: "What affects the price?", answer: "The vehicles, the number of stops, the hours of service and the distances between venues." },
    ],
  },

  "/prom-services-in-washington-dc": {
    archetype: "occasion",
    // Not the white jet-door stretch exterior: it shows another operator's sign (Skyhawk Limousine).
    hero: photo("stretch-limo-mkt-exterior-infinity-limo-car.webp", "Black Lincoln stretch limousine in profile", { bw: true, caption: "Stretch limousine · through a partner operator" }),
    quotePreset: { service_type: "Meetings & Events", event_details: "Prom" },
    gallery: [
      photo("infinity-limo-luxury-suv-tall-0696.webp", "Black Lincoln Navigator, front view, on a tree-lined road"),
      photo("stretch-limo-escalade-jet-door-interior-bar.webp", "Stretch SUV limousine cabin with a lit bar", { bw: true, caption: "Stretch SUV limousine · through a partner operator" }),
      photo("stretch-limo-mkt-interior-infinity-limo-car.webp", "Stretch limousine interior with long side bench seating", { bw: true }),
    ],
    lead:
      "A clear plan for prom night: pickups at home, photo stops, the dance and a safe ride back, with parents kept in the loop.",
    intro: {
      title: "A clear transportation plan for prom night",
      body: [
        "Families and organizers share the pickup addresses, photo stops, venue and return plan in advance. The chauffeur follows that confirmed itinerary, and a responsible adult is the contact for any change.",
        "Couples, groups of friends and several households traveling together are all planned door to door.",
      ],
    },
    trips: {
      title: "Practical prom journeys",
      items: [
        { title: "A couple with dinner", text: "Home pickup, dinner reservation, the dance and home." },
        { title: "Friends from several homes", text: "Sequential pickups planned in order, with realistic timing." },
        { title: "Pre-prom photos", text: "A scenic stop, such as the Lincoln Memorial, before the venue." },
        { title: "After-prom", text: "A safe ride from the dance to the after-party and home again." },
        { title: "Several couples together", text: "One larger vehicle instead of many cars." },
        { title: "Homecoming & other dances", text: "The same planning for any school event." },
      ],
    },
    day: {
      title: "Prom night, in order",
      items: [
        { title: "Home pickups", text: "Every address in order, with realistic time between them." },
        { title: "Photos", text: "A scenic stop, such as the Lincoln Memorial, before the venue." },
        { title: "Dinner", text: "The reservation, if there is one, built into the route." },
        { title: "The dance", text: "Drop-off at the venue entrance and a pickup time agreed with a parent." },
        { title: "Home", text: "Straight home, or to an after-prom the parents approved, then home." },
      ],
      note: "Chauffeurs provide transportation only; supervision stays with parents, schools and chaperones.",
    },
    vehicles: {
      title: "Prom vehicles",
      slugs: ["stretch-limo", "luxury-suv", "mercedes-sprinter"],
    },
    related: ["/wedding-transportation-in-washington-dc", "/group-transportation-in-washington-dc", "/hourly-as-directed-chauffeur-service"],
    faqTitle: "Prom Transportation Questions",
    faq: [
      { question: "What does prom transportation include?", answer: "Door-to-door pickup at home, stops for pre-prom photos, transportation to and from the venue and, if you add it, after-party transportation." },
      { question: "Can dinner and photo stops be included?", answer: "Yes. Add each stop and its timing to the itinerary when you book." },
      { question: "Can there be several pickup and return addresses?", answer: "Yes. List every address in order so timing can be planned realistically." },
      { question: "Is Infinity Limo Car a registered carrier?", answer: "Yes. Infinity operates under USDOT 3071239 (FMCSA MC-61190-C), WMATC No. 2932 and Virginia DMV Operating Authority #1101, and has served DC-area families for more than a decade." },
      { question: "How far ahead should we book?", answer: "As early as possible. Prom season books quickly, especially for limousines and Sprinters." },
      { question: "What should parents or organizers send?", answer: "Prom date, school and venue, every pickup and return address, headcount, photo or dinner stops, and a responsible adult's phone number." },
    ],
  },

  "/wine-tour-services-in-washington-dc": {
    archetype: "occasion",
    hero: photo("infinity-limo-washington-dc-sprinter-van-transportation-exterior-0079.webp", "Black Mercedes-Benz Sprinter van in profile in a parking lot"),
    quotePreset: { service_type: "Tours / Custom" },
    gallery: [
      photo("infinity-limo-washington-dc-luxury-suv-car-service-0720.webp", "Black Cadillac Escalade, front view, before a sunburst mural"),
      photo("fleet-luxury-sprinter-interior.webp", "Luxury Sprinter interior with leather lounge seating and a bar", { bw: true }),
      photo("fleet-sprinter-interior-rear.webp", "Sprinter van interior with rows of forward-facing leather seats", { bw: true }),
    ],
    review: { author: "Jeremy Smith", excerpt: "Driver was on time and professional, company worked with us for our unique pickup schedule, and the visit to a winery for 20+ people went off without an issue." },
    lead:
      "A chauffeured day in Virginia and Maryland wine country (Loudoun, Middleburg and beyond) with every stop planned and a comfortable ride home.",
    intro: {
      title: "A wine-country day you plan, we drive",
      body: [
        "Pick the wineries, breweries or distilleries, make your tasting reservations, and we set the route and timing to match, starting from a DC hotel or a Northern Virginia home.",
        "Couples, friends, celebrations and corporate outings travel together in one vehicle and come back without anyone needing to drive.",
      ],
    },
    trips: {
      title: "Where wine days go",
      items: [
        { title: "Loudoun County", text: "Leesburg, Purcellville, Bluemont and Aldie wineries." },
        { title: "Middleburg & Hunt Country", text: "Wineries, estates, dining and the village." },
        { title: "Fauquier County", text: "Farther-west vineyards for a full-day itinerary." },
        { title: "Breweries & distilleries", text: "The same planning for craft beer and spirits." },
        { title: "Corporate outings", text: "Team days and client hospitality with one vehicle plan." },
        { title: "Celebrations", text: "Birthdays, anniversaries and days out with friends." },
      ],
    },
    day: {
      title: "A wine-country day, in order",
      items: [
        { title: "Pickup", text: "A DC hotel, a residence or anywhere in Northern Virginia or Maryland." },
        { title: "First winery", text: "Loudoun, Middleburg or Fauquier, at the reservation time you booked." },
        { title: "Lunch", text: "A meal stop built into the route." },
        { title: "One or two more", text: "Wineries, breweries or distilleries, the vehicle waiting at each." },
        { title: "The ride home", text: "Everyone back without anyone needing to drive." },
      ],
      note: "Tastings and winery reservations are booked separately; no winery partnership is implied.",
    },
    vehicles: {
      title: "Vehicles for wine tours",
      slugs: ["luxury-suv", "mercedes-sprinter", "stretch-limo", "mini-bus"],
    },
    related: ["/hourly-as-directed-chauffeur-service", "/washingtondc-city-tour-private", "/group-transportation-in-washington-dc"],
    faqTitle: "Wine Tour Questions",
    faq: [
      { question: "Can we travel from Washington DC to Virginia wine country?", answer: "Yes. Pickup can be at a DC hotel, a residence or anywhere in Northern Virginia or Maryland." },
      { question: "Can the itinerary include more than one winery?", answer: "Yes. Most days include two or three stops plus a meal; list them in order with reservation times." },
      { question: "Are tastings included?", answer: "No. Tastings and reservations are booked directly with each venue." },
      { question: "Is hourly service the right format?", answer: "Usually yes. A wine day is a multi-stop itinerary, so the vehicle is reserved for a service window and waits at each stop." },
      { question: "Can you handle a larger group?", answer: "Yes. A Sprinter suits most groups; larger parties can use a minibus or several vehicles." },
    ],
  },

  "/event-transportation-washington-dc": {
    archetype: "occasion",
    hero: photo("fleet-hub-chauffeurs-suv-fleet.webp", "Infinity chauffeurs standing by a row of black Cadillac Escalades", { bw: true }),
    quotePreset: { service_type: "Meetings & Events" },
    gallery: [
      photo("infinity-limo-washington-dc-professional-chauffeur-service-0724.webp", "Two Infinity chauffeurs in dark suits beside black Cadillac Escalades"),
      photo("infinity-limo-washington-dc-luxury-vehicle-fleet-0429.webp", "Row of black Cadillac Escalades and a Mercedes-Benz Sprinter"),
      photo("infinity-limo-washington-dc-mercedes-s-class-car-service-0005.webp", "Black Mercedes-Benz S-Class beside a brick wall"),
    ],
    review: { author: "Dan Rieu", excerpt: "[Our chauffeur] was super prompt, even arriving a couple if minutes early. Went to a concert at Fed EX. Navigated us through the traffic smoothly and got us dropped off almost directly in front of our gate. [...] He met us right back where we dropped off the second we walked out and got us back w ease." },
    lead:
      "Rides to games, concerts, galas and holiday parties across Washington DC, Northern Virginia and Maryland, with the return pickup arranged before the event starts.",
    intro: {
      title: "The ride home is the hard part, so we set it first",
      body: [
        "Getting to a stadium or arena is easy. Leaving is not: road closures, traffic control and crowds decide where a car can wait. Send the venue, the start time, the estimated end time and the passenger count, and we agree the return pickup point with you before the event.",
        "Hotel pickups, a dinner stop on the way and several drop-offs afterward all fit in one reservation, for families, friends, corporate groups and event planners.",
      ],
    },
    trips: {
      title: "Game days, shows and year-end celebrations",
      items: [
        { title: "Commanders home games", text: "Hotel or home to Northwest Stadium in Landover, Maryland, for the game, a tailgate or a corporate outing, and back." },
        { title: "Ravens games", text: "Washington-area pickups to M&T Bank Stadium in Baltimore, with the return arranged ahead." },
        { title: "Wizards, Capitals and concerts", text: "Capital One Arena and The Anthem, with dinner before the show or several hotel drop-offs after." },
        { title: "Office holiday parties", text: "Hotel or home pickups, the party and a return ride for each group, through December." },
        { title: "Galas & awards dinners", text: "Guests staying at different hotels, with staggered departures at the end of the night." },
        { title: "Holiday lights & New Year's Eve", text: "An evening of stops, including the National Christmas Tree at President's Park." },
      ],
    },
    day: {
      title: "An event night, in order",
      items: [
        { title: "Pickups", text: "Every hotel or home address, with the passenger count at each." },
        { title: "Dinner or a tailgate", text: "Stops before the event, if you want them." },
        { title: "Drop-off", text: "As close to your gate or entrance as venue traffic control allows." },
        { title: "The return point", text: "Agreed with you before the event starts, since closures decide where a car can wait." },
        { title: "Home", text: "Every drop-off address, in order." },
      ],
      note: "Pickup locations at stadiums and arenas depend on venue procedures and road closures on the day. Check the team's or venue's official schedule before you book.",
    },
    vehicles: {
      title: "Vehicles for events",
      slugs: ["luxury-suv", "mercedes-sprinter", "stretch-limo", "mini-bus"],
    },
    related: ["/group-transportation-in-washington-dc", "/hotel-event-shuttle-service", "/corporate-travel-services-in-washington-dc"],
    faqTitle: "Event Transportation Questions",
    faq: [
      { question: "Can you coordinate pickups from several hotels?", answer: "Yes. Share the addresses, passenger counts and venue arrival time so we can review routing and vehicle options for each pickup." },
      { question: "Can I schedule a return ride after the event?", answer: "Yes. Include your preferred return time when you request a quote. For games and concerts, the pickup point depends on venue access and street closures." },
      { question: "Do you drive to Commanders and Ravens games?", answer: "Yes. Northwest Stadium in Landover and M&T Bank Stadium in Baltimore are both in our service area. Confirm the postgame meeting point with your chauffeur, since stadium traffic controls can move it." },
      { question: "Do you handle company holiday parties?", answer: "Yes. Send the venue, guest count, arrival window, expected finish and the pickup list if guests are at different hotels." },
      { question: "What information do you need for a quote?", answer: "The date, passenger count, pickup and drop-off addresses, event times, any stops and the return plan." },
    ],
  },

  "/arlington-cemetery-professional-funeral-transportation-in-washington-dc": {
    archetype: "quiet",
    hero: photo("infinity-limo-washington-dc-luxury-vehicle-fleet-0254.webp", "Black Cadillac Escalade parked on a road near the Marine Corps War Memorial", { caption: "Marine Corps War Memorial, Arlington" }),
    quotePreset: { service_type: "Point-to-Point", dropoff: "Arlington National Cemetery" },
    lead:
      "Punctual, quiet transportation for families and guests attending funerals and memorial services, including Arlington National Cemetery.",
    intro: {
      title: "Transportation handled with care and restraint",
      body: [
        "On a difficult day, the family should not have to think about logistics. We coordinate timing and routes so everyone arrives together, with chauffeurs who understand the discretion these services call for.",
        "Immediate family, relatives and out-of-town guests can be moved between homes, hotels, the service, the cemetery and a reception.",
      ],
    },
    trips: {
      title: "Family, relatives and guests",
      items: [
        { title: "Immediate family", text: "From home or hotel to the service and back, together." },
        { title: "Relatives & guests", text: "Larger vehicles or several cars coordinated as one group." },
        { title: "Multi-location services", text: "Church or funeral home, cemetery and reception in sequence." },
        { title: "Out-of-town family", text: "Airport and hotel pickups so everyone reaches the service.", href: "/airport-pick-and-drop-in-washington-dc" },
      ],
    },
    day: {
      title: "What to expect on the day",
      items: [
        { title: "One contact", text: "A single family representative for any change, and no unnecessary calls." },
        { title: "Times as the family provides them", text: "Service, committal and reception times, coordinated with the funeral home." },
        { title: "Arrival together", text: "Vehicles timed to the cemetery's schedule and access guidance, so the family arrives as one group." },
        { title: "Each location in sequence", text: "Home or hotel, church or funeral home, the cemetery and a reception." },
      ],
      note: "Infinity Limo Car is an independent provider and does not represent Arlington National Cemetery. Follow the cemetery's official guidance for access and arrival times.",
    },
    vehicles: {
      title: "Vehicles for family and guests",
      slugs: ["luxury-suv", "mercedes-sprinter"],
    },
    related: ["/airport-pick-and-drop-in-washington-dc", "/group-transportation-in-washington-dc", "/hourly-as-directed-chauffeur-service"],
    faqTitle: "Funeral Transportation Questions",
    faq: [
      { question: "What transportation do you provide for Arlington National Cemetery services?", answer: "Transportation for families and guests attending services at Arlington National Cemetery, with coordinated timing and routes so everyone arrives together." },
      { question: "Can you accommodate small families and larger gatherings?", answer: "Yes. From one limousine for immediate family to Sprinters and several vehicles for relatives and guests." },
      { question: "Can several service locations be included?", answer: "Yes. Church or funeral home, cemetery and reception can be planned in sequence." },
      { question: "How far in advance should we book?", answer: "Arrangements often come together quickly; contact us as soon as service times are confirmed and we will do our best to accommodate your timeline." },
      { question: "Does Infinity represent Arlington National Cemetery?", answer: "No. We are an independent transportation provider. Access and arrival requirements come from the cemetery's official guidance." },
    ],
  },
};

