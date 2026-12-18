/**
 * Company pages copy: about, safety, memberships, affiliate program, contact,
 * thank-you. Sources: the client's redesign (kinsta) for facts and structure,
 * the client's Strategic Intake (Part A) for Infinity's own voice, and the live
 * site for the thank-you message. Claims not found on the live site or in the
 * Intake (family-owned, Fleetio, background checks, drug testing) were removed
 * until the client confirms them.
 * NAP, phones, credentials and review links stay in lib/site-config.ts.
 */

export interface InfoItem {
  title: string;
  text: string;
  href?: string;
}

// ─── About ───────────────────────────────────────────────────

export const ABOUT = {
  lead: "A Springfield, Virginia company with a 24/7 office that answers in minutes, moving travelers, executives and groups across Washington DC, Northern Virginia and Maryland.",
  who: {
    title: "An office that answers, chauffeurs who stay",
    paragraphs: [
      "Infinity LLC, doing business as Infinity Limo Car, is a chauffeured transportation company based in Springfield, Virginia. For over a decade we have driven individual travelers, law firms, corporate teams and groups across the DC region, including to government buildings with their own security procedures.",
      "Many of our chauffeurs have been with Infinity for six to eight years, and several are bilingual. Our own sedans, SUVs, S-Class, Escalade IQL and Sprinters cover most trips; for a Maybach, stretch limousines, minibuses and motorcoaches we work with partner operators.",
    ],
  },
  /** Replaces the generic "Mission, vision and goals": facts from the Intake. */
  pillars: [
    {
      title: "Five minutes, then a call",
      text: "Our first law firm client chose us because we answered their email in five minutes and called within ten. The office is staffed 24/7 and still replies in minutes.",
    },
    {
      title: "One email from the assistant",
      text: "Executive assistants send the schedule and get the full day back handled: every pickup, vehicle and contact, with changes taken as they come.",
    },
    {
      title: "A name sign where you land",
      text: "Meet & greet means a chauffeur with your name at baggage claim at DCA and BWI, in the arrivals hall at IAD, or in the FBO lobby.",
    },
  ] satisfies InfoItem[],
  services: [
    {
      title: "Airport transportation",
      text: "Coordinated pickups and departures for individuals and groups through DCA, IAD and BWI.",
      href: "/airport-pick-and-drop-in-washington-dc",
    },
    {
      title: "Corporate & executive travel",
      text: "Chauffeured travel for business appointments, executive schedules and client visits.",
      href: "/corporate-travel-services-in-washington-dc",
    },
    {
      title: "Meetings & events",
      text: "Coordination between airports, hotels, venues and scheduled activities.",
      href: "/meetings-conferences-transportation",
    },
    {
      title: "Group transportation",
      text: "Sprinters, minibuses and coaches matched to the people traveling together.",
      href: "/group-transportation-in-washington-dc",
    },
    {
      title: "Wine tours",
      text: "Loudoun, Middleburg and Virginia wine country, with every stop and the ride home planned.",
      href: "/wine-tour-services-in-washington-dc",
    },
    {
      title: "Tours & special occasions",
      text: "Private sightseeing, weddings and celebrations on a personal itinerary.",
      href: "/washingtondc-city-tour-private",
    },
  ] satisfies InfoItem[],
  reach:
    "We serve Washington DC, Northern Virginia and Maryland directly, and coordinate nationwide and worldwide transportation through vetted affiliate operators.",
  trust: [
    {
      title: "Safety & chauffeurs",
      text: "Who drives for us, and the credentials behind the operation.",
      href: "/safety-professional-chauffeurs",
    },
    {
      title: "Memberships & credentials",
      text: "USDOT, FMCSA, WMATC, Virginia DMV, MWAA and our 18 memberships.",
      href: "/memberships-affiliations",
    },
    {
      title: "Client testimonials",
      text: "Real Google reviews from travelers, assistants and planners.",
      href: "/testimonials",
    },
  ] satisfies InfoItem[],
};

// ─── Safety & professional chauffeurs ────────────────────────

export const SAFETY = {
  lead: "Licensed, trained chauffeurs who have been with us for years, a fleet of recent models, and an office that answers 24/7 when plans change.",
  chauffeurIntro:
    "Our chauffeurs are licensed and trained before their first assignment. Many have driven for Infinity for six to eight years, so corporate clients and assistants often see the same people again.",
  // Only what the live site or the Intake states. Background checks and drug
  // testing are pending client confirmation; do not add them back without it.
  chauffeurChecks: [
    "Licensed and trained before the first assignment",
    "Many with six to eight years at Infinity",
    "Several bilingual chauffeurs",
    "Experienced with security procedures at government buildings",
  ],
  operations: [
    {
      title: "Late Model Fleet",
      text: "Our own executive sedans, S-Class, SUVs and Sprinters are late-model and kept to a high standard. Maybach, stretch limousines, minibuses and motorcoaches come from partner operators.",
    },
    {
      title: "Licensed & insured",
      text: "Infinity Limo Car is fully licensed and insured. Corporate, event and venue clients can request a Certificate of Insurance; special endorsements or additional-insured requests are reviewed case by case.",
      href: "/contact",
    },
    {
      title: "Vetted affiliate operators",
      text: "When a trip needs more vehicles or goes beyond our direct service area, we only work with providers that have the right vehicle, the required licensing and operating credentials, and current insurance.",
      href: "/affiliate-program",
    },
    {
      title: "The right vehicle for the job",
      text: "Passenger count, luggage, itinerary and service type are reviewed together before a vehicle is assigned. Multi-vehicle moves are planned for timing, routing and loading.",
      href: "/fleet",
    },
  ] satisfies InfoItem[],
  changes: {
    title: "When plans change",
    paragraphs: [
      "Weather, traffic, road closures, flight delays or diversions and schedule changes can affect any trip. When they do, our dispatch team assesses the options, adjusts pickup, timing, routing or vehicle assignments where possible, and keeps the client, chauffeur and partners informed.",
      "Alternatives depend on the situation and can't be guaranteed in every case. What we guarantee is a practical response and clear communication.",
    ],
  },
  groupChecklist: {
    title: "Corporate & group planning",
    intro: "For meetings, conferences and group movements we review, before service is confirmed:",
    items: [
      "Group size and how passengers are distributed",
      "Single- or multi-vehicle requirements",
      "Pickup, destination and itinerary timing",
      "Airport, hotel and venue logistics",
      "Luggage per passenger",
      "Planner and onsite contacts",
      "Documentation requests (COI)",
      "How changes are communicated on the day",
    ],
  },
};

// ─── Memberships & affiliations ──────────────────────────────

export interface Membership {
  short?: string;
  name: string;
  text: string;
  href?: string;
}

export interface MembershipGroup {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  items: Membership[];
}

/**
 * Hamid's list (mail of 15-nov): 18 organizations in his four groups.
 * Regulators (USDOT/FMCSA, WMATC, Virginia DMV, MWAA) are operating authority,
 * not memberships, so they sit apart in `credentials`.
 */
export const MEMBERSHIPS = {
  lead: "The associations, chambers and hospitality organizations we belong to, plus the operating authority behind every trip. Each has a public profile or number you can check.",
  credentials: [
    {
      short: "USDOT",
      name: "USDOT #3071239",
      text: "Federal carrier identifier for Infinity LLC / Infinity Limo Car. Check the FMCSA carrier snapshot.",
      href: "https://safer.fmcsa.dot.gov/query.asp?query_param=USDOT&query_string=3071239&query_type=queryCarrierSnapshot",
    },
    {
      short: "FMCSA",
      name: "FMCSA MC-61190-C",
      text: "Our interstate operating authority docket with the Federal Motor Carrier Safety Administration.",
      href: "https://www.fmcsa.dot.gov/",
    },
    {
      short: "WMATC",
      name: "WMATC #2932",
      text: "Our Washington Metropolitan Area Transit Commission number. WMATC is the regional regulator, not an association.",
      href: "https://www.wmatc.gov/",
    },
    {
      short: "VA DMV",
      name: "Virginia DMV Operating Authority #1101",
      text: "Operating authority for passenger carriers issued by the Virginia Department of Motor Vehicles.",
      href: "https://www.dmv.virginia.gov/",
    },
    {
      short: "MWAA",
      name: "MWAA permitted",
      text: "Permitted by the Metropolitan Washington Airports Authority, which runs Reagan National and Dulles.",
      href: "https://www.mwaa.com/",
    },
  ] satisfies Membership[],
  groups: [
    {
      id: "associations-title",
      eyebrow: "Professional associations",
      title: "Industry and business travel associations",
      lead: "Where we work alongside other chauffeured operators, travel managers and meeting planners.",
      items: [
        {
          short: "NLA",
          name: "National Limousine Association",
          text: "The national forum for chauffeured operators. Infinity has a public member profile.",
          href: "https://nlaride.com/company/42718498/infinity-limo-car",
        },
        {
          short: "VLA",
          name: "Virginia Limousine Association",
          text: "Operator community in Virginia, where we are based.",
          href: "https://virginialimousineassociation.org/members/",
        },
        {
          short: "MLA",
          name: "Maryland Livery Association",
          text: "Maryland livery operators, for trips that cross into Maryland.",
          href: "https://marylandliveryassociation.org/members-operators/",
        },
        {
          short: "CTANJ",
          name: "Chauffeured Transportation Association of New Jersey",
          text: "Regional association with a public Infinity member listing.",
          href: "https://chauffeuredtransportationassociationofnewjersey.growthzoneapp.com/member-directory/Details/ctanj-members-info-4742960",
        },
        {
          short: "GBTA",
          name: "Global Business Travel Association",
          text: "The business travel community where corporate travel managers meet their suppliers.",
          href: "https://www.gbta.org/",
        },
        {
          short: "MPI",
          name: "Meeting Professionals International",
          text: "Infinity holds an MPI Preferred Supplier Membership.",
          href: "https://www.mpi.org/membership/member-directory",
        },
        {
          short: "PCMA",
          name: "PCMA Capital Chapter",
          text: "The local business events community in the DC region.",
          href: "https://capital.pcma.org/",
        },
        {
          short: "SGMP",
          name: "SGMP National Capital Chapter",
          text: "Government meetings professionals; Infinity has a directory profile.",
          href: "https://sgmp.memberclicks.net/index.php?option=com_community&view=profile&userid=2019533605&module=view-all&uuid=bfa0be81-14fb-4937-bf5a-431e785505f7&current_page=0&directory_search_id=2005912#/profile",
        },
      ],
    },
    {
      id: "chambers-title",
      eyebrow: "Chambers of commerce",
      title: "Local business communities",
      items: [
        {
          short: "DC",
          name: "DC Chamber of Commerce",
          text: "The District's business community.",
          href: "https://members.dcchamber.org/Transportation/Infinity-Limo-Car-18407",
        },
        {
          short: "Arlington",
          name: "Arlington Chamber of Commerce",
          text: "Northern Virginia business network, listed under travel and tourism.",
          href: "https://web.arlingtonchamber.org/Transportation/Infinity-Limo-Car-14284",
        },
        {
          short: "Alexandria",
          name: "Alexandria Chamber of Commerce",
          text: "Alexandria's business and events community.",
          href: "https://web.alexchamber.com/Event-Services-Meeting-Planning/Infinity-Limo-Car-13865",
        },
      ],
    },
    {
      id: "hospitality-title",
      eyebrow: "Hospitality & tourism",
      title: "Hotels, concierges and visitor bureaus",
      lead: "Listings show participation, not a recommendation by these organizations.",
      items: [
        {
          short: "HAWDC",
          name: "Hotel Association of Washington, DC",
          text: "Listed as an Allied Member under Transportation.",
          href: "https://hawdc.com/about-us/allied-members/",
        },
        {
          short: "WACA",
          name: "Washington Area Concierge Association",
          text: "The hotel and corporate concierges who arrange guest transportation in the region.",
          href: "https://www.dcwaca.org/",
        },
        {
          short: "Virginia",
          name: "Virginia Tourism",
          text: "Business listing on Virginia.org.",
          href: "https://www.virginia.org/listing/infinity-limo-car/41638/",
        },
        {
          short: "Fairfax",
          name: "Visit Fairfax",
          text: "Listed in the Fairfax County destination directory.",
          href: "https://www.fxva.com/listing/infinity-limo-car/6227/",
        },
        {
          short: "Arlington",
          name: "StayArlington",
          text: "Listed in Arlington's visitor directory.",
          href: "https://www.stayarlington.com/directory/infinity-limo-car/",
        },
      ],
    },
    {
      id: "recognition-title",
      eyebrow: "Recognition & training",
      title: "Ratings and chauffeur training",
      items: [
        {
          short: "BBB A+",
          name: "BBB A+ rating",
          text: "Our public BBB profile shows an A+ rating. Infinity is not BBB Accredited: rating and accreditation are separate.",
          href: "https://www.bbb.org/us/va/springfield/profile/limo-service/infinity-limo-car-0241-236068934",
        },
        {
          short: "PAX",
          name: "PAX Chauffeur Training",
          text: "Industry chauffeur-training program that supports our onboarding and professional development.",
          href: "https://paxtraining.com/",
        },
      ],
    },
  ] satisfies MembershipGroup[],
  faq: [
    {
      question: "Which transportation associations is Infinity a member of?",
      answer: "The National Limousine Association (NLA), Virginia Limousine Association (VLA), Maryland Livery Association (MLA) and the Chauffeured Transportation Association of New Jersey (CTANJ). Public directory links are listed on this page.",
    },
    {
      question: "Does Infinity take part in business travel and meetings organizations?",
      answer: "Yes: GBTA, MPI (Preferred Supplier Membership), PCMA Capital Chapter and SGMP National Capital Chapter.",
    },
    {
      question: "What operating authority does Infinity hold?",
      answer: "USDOT #3071239 (FMCSA MC-61190-C), WMATC #2932 and Virginia DMV Operating Authority #1101, and we are permitted by the Metropolitan Washington Airports Authority (MWAA). WMATC is a regional transportation regulator, not a membership association.",
    },
    {
      question: "Is Infinity Limo Car BBB Accredited?",
      answer: "No. Our public BBB profile shows an A+ rating, but Infinity is not BBB Accredited. Rating and accreditation are separate BBB distinctions.",
    },
    {
      question: "Do memberships guarantee service quality?",
      answer: "No. Memberships and listings show where we participate and give you identifiers to verify independently; they are not endorsements. The best way to evaluate us is to talk through your itinerary.",
    },
  ],
};

// ─── Affiliate & partner program ─────────────────────────────

export const AFFILIATE = {
  lead: "An introduction path for established chauffeured transportation operators interested in coordinated service with Infinity Limo Car beyond the DMV.",
  intro: [
    "We serve Washington DC, Northern Virginia, Maryland and the surrounding DMV region directly. When a client itinerary goes further, we coordinate it through vetted partner operators. This program is how established companies introduce themselves for review.",
    "An introduction does not guarantee acceptance, trip assignments, exclusivity or volume. Every relationship and every request is reviewed for operational fit.",
  ],
  share: [
    {
      title: "Service area & operations",
      text: "The cities, airports and regions you routinely serve, dispatch coverage, operating hours and your best operational contact.",
    },
    {
      title: "Fleet & capabilities",
      text: "Current vehicle categories, approximate fleet size, group capabilities and any limitations, represented accurately.",
    },
    {
      title: "Business credentials",
      text: "Operating authority, licensing, insurance and company references. Requirements vary by market and service type.",
    },
  ] satisfies InfoItem[],
  steps: [
    {
      title: "Introduce your company",
      text: "Share your service area, fleet, credentials and contact details.",
    },
    {
      title: "We review the fit",
      text: "We may ask for additional documents or clarifications.",
    },
    {
      title: "Trip-specific confirmation",
      text: "When an opportunity arises, scope, vehicle, timing, pricing and communication are confirmed per trip. A review is not an assignment.",
    },
  ] satisfies InfoItem[],
  expectations: [
    "Communicate promptly with clear dispatch contacts",
    "Protect customer and itinerary information",
    "Represent vehicles and capabilities accurately",
    "Follow the confirmed service instructions for each trip",
    "Give timely notice when circumstances change",
  ],
  faq: [
    {
      question: "Who should submit an introduction?",
      answer: "Established chauffeured transportation companies with a defined service area, current operational contacts and verifiable business credentials.",
    },
    {
      question: "Does submitting guarantee acceptance or work?",
      answer: "No. It is an introduction only. It does not guarantee acceptance, assignments, revenue, exclusivity or a continuing relationship.",
    },
    {
      question: "What happens when a service opportunity comes up?",
      answer: "Both parties confirm the trip-specific scope, vehicle, timing, communication, pricing and service expectations before an assignment is accepted.",
    },
  ],
};

// ─── Contact ─────────────────────────────────────────────────

export const CONTACT = {
  lead: "Questions about airport transportation, corporate travel, a group movement or an existing trip? Call, email or send us a message. The office is staffed 24/7 and usually replies within minutes.",
  tips: [
    "New trip: travel date, pickup time, pickup and destination, passenger count and any stops. For airport or group travel, add flight details and luggage.",
    "Existing trip: include the trip date and reference details so we can find your itinerary.",
  ],
  mapQuery: "7830 Backlick Rd Suite B2B, Springfield, VA 22150",
};

// ─── Thank you ───────────────────────────────────────────────

export const THANK_YOU = {
  eyebrow: "Request received",
  lead: "Thank you for your quote request. Our team will review your trip details and reply shortly. This is not a confirmed reservation.",
  steps: [
    {
      title: "We review your trip",
      text: "Dispatch checks the route, timing, passengers and luggage you sent.",
    },
    {
      title: "We confirm the details",
      text: "We contact you to confirm vehicle availability, luggage fit, flight details and your quote.",
    },
    {
      title: "Your reservation is confirmed",
      text: "Your trip is reserved only once you approve the quote and we confirm it.",
    },
  ] satisfies InfoItem[],
};
