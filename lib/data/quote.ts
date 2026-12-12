/* ============================================================
   QUOTE FORM — data, conditional logic and validation.
   Mirrors the client's WordPress form (Fluent Forms #34, "ilc-quote-v2"):
   same field names, labels, options and conditionals, so a backend can map
   the payload 1:1 later. Hidden technical fields (place_id, time zones,
   UTC datetimes, tokens) are intentionally left out.
   ============================================================ */

// ─── Options ─────────────────────────────────────────────────

/** service_type. `tab` is the short label of the home hero tabs. */
export const QUOTE_SERVICES = [
  { value: "Airport Transfer", tab: "Airport" },
  { value: "Point-to-Point", tab: "Point-to-Point" },
  { value: "Hourly / As Directed", tab: "Hourly" },
  { value: "Meetings & Events", tab: "Events" },
  { value: "Tours / Custom", tab: "Tours" },
  { value: "Group Transportation", tab: "Group" },
] as const;

export const QUOTE_SERVICE_TYPES = QUOTE_SERVICES.map((s) => s.value);
export type QuoteServiceType = (typeof QUOTE_SERVICES)[number]["value"];

export const AIRPORT_DIRECTIONS = ["From Airport", "To Airport"] as const;
export const AVIATION_TYPES = ["Commercial", "Private / FBO"] as const;

/** airline: value = IATA code (Fluent stores the code), label = "Name (CODE)". */
export const AIRLINES = [
  { value: "AA", label: "American Airlines (AA)" },
  { value: "DL", label: "Delta Air Lines (DL)" },
  { value: "UA", label: "United Airlines (UA)" },
  { value: "WN", label: "Southwest Airlines (WN)" },
  { value: "AS", label: "Alaska Airlines (AS)" },
  { value: "B6", label: "JetBlue (B6)" },
  { value: "AC", label: "Air Canada (AC)" },
  { value: "BA", label: "British Airways (BA)" },
  { value: "LH", label: "Lufthansa (LH)" },
  { value: "AF", label: "Air France (AF)" },
  { value: "KL", label: "KLM (KL)" },
  { value: "EK", label: "Emirates (EK)" },
  { value: "QR", label: "Qatar Airways (QR)" },
  { value: "TK", label: "Turkish Airlines (TK)" },
  { value: "EY", label: "Etihad Airways (EY)" },
  { value: "SQ", label: "Singapore Airlines (SQ)" },
  { value: "NK", label: "Spirit Airlines (NK)" },
  { value: "F9", label: "Frontier Airlines (F9)" },
  { value: "OTHER", label: "Other airline" },
] as const;

export const MEETING_PREFERENCES = [
  "Curbside Pickup",
  "Baggage Claim Meet & Greet",
  "Customs Exit Meet & Greet",
] as const;
export const MEETING_PREFERENCE_HELP =
  "Inside-terminal meeting is subject to airport access rules. Customs-exit service requires confirmed international-arrival eligibility and airport permission.";

export const STOP_COUNTS = ["0", "1", "2", "3"] as const;
export const ROUND_TRIP = ["No", "Yes"] as const;
export const CHILD_SEATS = ["None", "1", "2", "3", "More (describe below)"] as const;

/**
 * vehicle_category with the capacity copy of the client's form script.
 * 12-dec-2026 (client fleet feedback): "Sedan" and "SUV" became "Executive
 * Sedan" and "Executive SUV" to match the fleet categories; map both values
 * when the payload is wired to Fluent Forms #34.
 */
const LEGACY_VEHICLE_VALUES: Record<string, string> = { Sedan: "Executive Sedan", SUV: "Executive SUV" };

export const QUOTE_VEHICLES = [
  { value: "Executive Sedan", models: "Continental · S90 · Nautilus", passengers: "Up to 2 passengers", bags: "1 checked + 1 carry-on" },
  { value: "Executive SUV", models: "Expedition · Suburban · Yukon", passengers: "5 passengers", bags: "3 checked + 3 carry-on" },
  { value: "Mercedes S-Class", models: "Mercedes-Benz S-Class", passengers: "2 passengers", bags: "1 checked + 1 carry-on" },
  { value: "Luxury SUV", models: "Navigator · Escalade · Escalade IQL", passengers: "5 passengers", bags: "3 checked + 3 carry-on" },
  { value: "Sprinter Van", models: "Mercedes-Benz Sprinter", passengers: "14 passengers", bags: "Up to 14 bags total" },
  { value: "Mercedes-Maybach", models: "Through a partner operator", passengers: "2 passengers", bags: "1 checked + 1 carry-on" },
  { value: "Stretch Limo", models: "Through partner operators", passengers: "8 to 14 passengers", bags: "Configuration dependent" },
  { value: "Minibus", models: "Through partner operators", passengers: "22 to 38 passengers", bags: "Luggage depends on configuration" },
  { value: "Motorcoach", models: "Through partner operators", passengers: "55 passengers", bags: "Up to 55 standard suitcases" },
] as const;

// ─── Steps ───────────────────────────────────────────────────

export const QUOTE_STEPS = [
  { title: "Trip Details", heading: "Trip details" },
  { title: "Select Vehicle", heading: "Select your vehicle", lead: "Your preferred category. Availability and luggage fit are confirmed by dispatch." },
  { title: "Passenger & Contact", heading: "Passenger & Contact" },
  { title: "Review", heading: "Review your request", lead: "A quote request is not a confirmed reservation. No payment is collected." },
] as const;

export const ADDRESS_PLACEHOLDER = "Search airport, hotel, address or landmark";
export const CONTACT_CONSENT_TEXT = "I agree that Infinity Limo Car may contact me about this request.";

// ─── Fields ──────────────────────────────────────────────────

/** Every user-facing field, by Fluent name, in form order, with its step. */
export const QUOTE_FIELDS = {
  // Step 1 · Trip Details
  service_type: { step: 0, label: "Service" },
  airport_direction: { step: 0, label: "Airport transfer" },
  pickup_date: { step: 0, label: "Pickup Date" },
  pickup_time: { step: 0, label: "Pickup Time" },
  pickup: { step: 0, label: "Pickup location", address: true },
  dropoff: { step: 0, label: "Drop-off location", address: true },
  aviation_type: { step: 0, label: "Aviation" },
  airline: { step: 0, label: "Airline" },
  other_airline: { step: 0, label: "Other airline name and IATA code" },
  flight_number: { step: 0, label: "Flight number" },
  fbo_name: { step: 0, label: "FBO / private terminal name" },
  tail_number: { step: 0, label: "Aircraft tail number (optional)" },
  meeting_preference: { step: 0, label: "Airport meeting preference" },
  airport_instructions: { step: 0, label: "Terminal / airport instructions" },
  passengers: { step: 0, label: "Passengers" },
  checked_bags: { step: 0, label: "Checked bags" },
  carry_on_bags: { step: 0, label: "Carry-on bags" },
  stop_count: { step: 0, label: "Additional stops" },
  stop_1: { step: 0, label: "Stop 1", address: true },
  stop_2: { step: 0, label: "Stop 2", address: true },
  stop_3: { step: 0, label: "Stop 3", address: true },
  round_trip: { step: 0, label: "Round trip" },
  return_date: { step: 0, label: "Return Date" },
  return_time: { step: 0, label: "Return Time" },
  return_pickup: { step: 0, label: "Return pickup", address: true },
  return_dropoff: { step: 0, label: "Return drop-off", address: true },
  hourly_duration: { step: 0, label: "Number of hours" },
  event_details: { step: 0, label: "Meeting / event details" },
  tour_itinerary: { step: 0, label: "Tour itinerary" },
  group_requirements: { step: 0, label: "Group / shuttle requirements" },
  // Step 2 · Select Vehicle
  vehicle_category: { step: 1, label: "Vehicle" },
  // Step 3 · Passenger & Contact
  first_name: { step: 2, label: "First name" },
  last_name: { step: 2, label: "Last name" },
  email: { step: 2, label: "Email" },
  phone: { step: 2, label: "International telephone" },
  different_passenger: { step: 2, label: "Passenger is different from booking contact" },
  passenger_name: { step: 2, label: "Passenger name" },
  passenger_mobile: { step: 2, label: "Passenger Mobile Number" },
  name_sign: { step: 2, label: "Name sign (optional)" },
  child_seats: { step: 2, label: "Child seats" },
  special_instructions: { step: 2, label: "Special instructions" },
  // Step 4 · Review
  contact_consent: { step: 3, label: "Contact consent" },
} as const satisfies Record<string, { step: number; label: string; address?: boolean }>;

export type QuoteField = keyof typeof QUOTE_FIELDS;
/** Form state: every value is a string; checkboxes are "Yes" or "". */
export type QuoteValues = Record<QuoteField, string>;
export type QuoteErrors = Partial<Record<QuoteField, string>>;

const FIELD_NAMES = Object.keys(QUOTE_FIELDS) as QuoteField[];

export function emptyQuote(): QuoteValues {
  const values = Object.fromEntries(FIELD_NAMES.map((n) => [n, ""])) as QuoteValues;
  // Fluent defaults
  values.passengers = "1";
  values.checked_bags = "0";
  values.carry_on_bags = "0";
  values.stop_count = "0";
  values.round_trip = "No";
  return values;
}

// ─── Conditional logic (Fluent "conditionals") ───────────────

const DETAIL_BY_SERVICE: Partial<Record<QuoteServiceType, QuoteField>> = {
  "Hourly / As Directed": "hourly_duration",
  "Meetings & Events": "event_details",
  "Tours / Custom": "tour_itinerary",
  "Group Transportation": "group_requirements",
};

export function isVisible(name: QuoteField, v: QuoteValues): boolean {
  const airport = v.service_type === "Airport Transfer";
  const commercial = airport && v.aviation_type === "Commercial";
  const fbo = airport && v.aviation_type === "Private / FBO";
  const stops = Number(v.stop_count) || 0;
  const roundTripAllowed = airport || v.service_type === "Point-to-Point";
  switch (name) {
    case "airport_direction":
    case "aviation_type":
    case "airport_instructions":
      return airport;
    case "airline":
    case "flight_number":
      return commercial;
    case "other_airline":
      return commercial && v.airline === "OTHER";
    case "fbo_name":
    case "tail_number":
      return fbo;
    case "meeting_preference":
      return airport && v.airport_direction === "From Airport";
    case "stop_1":
      return stops >= 1;
    case "stop_2":
      return stops >= 2;
    case "stop_3":
      return stops >= 3;
    case "round_trip":
      return roundTripAllowed;
    case "return_date":
    case "return_time":
    case "return_pickup":
    case "return_dropoff":
      return roundTripAllowed && v.round_trip === "Yes";
    case "hourly_duration":
    case "event_details":
    case "tour_itinerary":
    case "group_requirements":
      return DETAIL_BY_SERVICE[v.service_type as QuoteServiceType] === name;
    case "passenger_name":
    case "passenger_mobile":
      return v.different_passenger === "Yes";
    default:
      return true;
  }
}

/** Fluent "required" rules; conditionals apply on top (hidden = not required). */
const REQUIRED = new Set<QuoteField>([
  "service_type",
  "airport_direction",
  "pickup_date",
  "pickup_time",
  "pickup",
  "dropoff",
  "aviation_type",
  "airline",
  "other_airline",
  "flight_number",
  "fbo_name",
  "meeting_preference",
  "passengers",
  "checked_bags",
  "carry_on_bags",
  "stop_1",
  "stop_2",
  "stop_3",
  "return_date",
  "return_time",
  "return_pickup",
  "return_dropoff",
  "hourly_duration",
  "event_details",
  "tour_itinerary",
  "group_requirements",
  "vehicle_category",
  "first_name",
  "last_name",
  "email",
  "phone",
  "passenger_name",
  "contact_consent",
]);

export const isRequired = (name: QuoteField, v: QuoteValues) => REQUIRED.has(name) && isVisible(name, v);

// ─── Validation ──────────────────────────────────────────────

/** Messages reuse the client's copy where it had one. */
const REQUIRED_MESSAGE: Partial<Record<QuoteField, string>> = {
  pickup_date: "Enter the pickup date (MM/DD/YYYY).",
  pickup_time: "Choose the pickup time.",
  pickup: "Enter the pickup location.",
  dropoff: "Enter the drop-off location.",
  stop_1: "Enter stop 1.",
  stop_2: "Enter stop 2.",
  stop_3: "Enter stop 3.",
  return_pickup: "Enter the return pickup location.",
  return_dropoff: "Enter the return drop-off location.",
  airport_direction: "Select the airport transfer direction.",
  aviation_type: "Select commercial or private aviation.",
  meeting_preference: "Select an available arrival meeting preference.",
  airline: "Select an airline.",
  flight_number: "Enter the flight number.",
  other_airline: "Enter the airline name and IATA code.",
  fbo_name: "Enter the FBO or private terminal name.",
  return_date: "Enter the return date (MM/DD/YYYY).",
  return_time: "Choose the return time.",
  hourly_duration: "Please complete the service details.",
  event_details: "Please complete the service details.",
  tour_itinerary: "Please complete the service details.",
  group_requirements: "Please complete the service details.",
  vehicle_category: "Select a vehicle category.",
  passenger_name: "Enter the passenger name.",
  contact_consent: "Please agree so we can contact you about this request.",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const digits = (s: string) => s.replace(/\D/g, "").length;
const validPhone = (s: string) => /^\+?[\d\s().-]+$/.test(s) && digits(s) >= 7 && digits(s) <= 15;

/** Same check as the client's form: "AA123" or "123", prefix must match the airline. */
function flightError(v: QuoteValues): string | undefined {
  const flight = v.flight_number.toUpperCase().replace(/\s+/g, "");
  if (!flight || /^[0-9]{1,4}[A-Z]?$/.test(flight)) return undefined;
  const m = flight.match(/^([A-Z0-9]{2})([0-9]{1,4}[A-Z]?)$/);
  if (!m) return "Enter a flight number such as AA123 or 123.";
  if (v.airline && v.airline !== "OTHER" && m[1] !== v.airline) return "The flight prefix must match the selected airline.";
  return undefined;
}

// ─── Dates & times (US format, Washington DC wall clock) ─────
//
// State and payload keep ISO values ("2026-12-05", "15:30") so the query
// string, the backend and the email stay unambiguous. Every place a person
// reads or types them uses US month/day/year and a 12-hour clock.

/** Trips happen in the DC region: "now" and "today" are DC wall-clock. */
export const SERVICE_TIME_ZONE = "America/New_York";
/** Furthest pickup date accepted, in days from today. */
const MAX_DAYS_AHEAD = 730;

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const HHMM = /^([01]\d|2[0-3]):([0-5]\d)$/;
const pad2 = (n: number) => String(n).padStart(2, "0");

/** True for a real calendar day ("2027-02-30" is not). */
export function isRealIsoDate(iso: string): boolean {
  if (!ISO_DATE.test(iso)) return false;
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
}

/** "2026-12-05" → "12/05/2026". Anything else is returned untouched. */
export function isoToUsDate(iso: string): string {
  if (!ISO_DATE.test(iso)) return iso;
  const [y, m, d] = iso.split("-");
  return `${m}/${d}/${y}`;
}

/** "12/05/2026" → "2026-12-05" when complete and real, else null. */
export function usDateToIso(us: string): string | null {
  const m = us.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!m) return null;
  const iso = `${m[3]}-${pad2(Number(m[1]))}-${pad2(Number(m[2]))}`;
  return isRealIsoDate(iso) ? iso : null;
}

/** "15:30" → "3:30 PM". Anything else is returned untouched. */
export function displayTime(hhmm: string): string {
  const m = hhmm.match(HHMM);
  if (!m) return hhmm;
  const h = Number(m[1]);
  return `${((h + 11) % 12) + 1}:${m[2]} ${h < 12 ? "AM" : "PM"}`;
}

/** "2026-12-05" → "Sat, 12/05/2026". */
export function displayDate(iso: string): string {
  if (!isRealIsoDate(iso)) return iso;
  const [y, m, d] = iso.split("-").map(Number);
  const weekday = new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "UTC" }).format(new Date(Date.UTC(y, m - 1, d)));
  return `${weekday}, ${isoToUsDate(iso)}`;
}

export const displayWhen = (date: string, time: string) =>
  [date && displayDate(date), time && displayTime(time)].filter(Boolean).join(" · ");

/** Time picker options: every 15 minutes, value "HH:MM", label "3:30 PM". */
export const TIME_OPTIONS: readonly { value: string; label: string }[] = Array.from({ length: 96 }, (_, i) => {
  const value = `${pad2(Math.floor(i / 4))}:${pad2((i % 4) * 15)}`;
  return { value, label: displayTime(value) };
});

/** DC wall clock for an instant: ISO date, "HH:MM" and a comparable stamp. */
export function serviceClock(now = Date.now()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: SERVICE_TIME_ZONE,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(new Date(now))
      .map((p) => [p.type, p.value])
  );
  const date = `${parts.year}-${parts.month}-${parts.day}`;
  const time = `${parts.hour}:${parts.minute}`;
  return { date, time, stamp: stamp(date, time) };
}

/** ISO date `days` after `iso`. */
function addDays(iso: string, days: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

/**
 * Wall-clock stamp of a date + time pair. Both sides of every comparison go
 * through this (pickup and `serviceClock`), so the runtime's own time zone
 * cancels out: DC wall time is compared with DC wall time.
 */
const stamp = (date: string, time: string) => (ISO_DATE.test(date) && HHMM.test(time) ? Date.parse(`${date}T${time}:00`) : NaN);

function dateError(raw: string, today: string): string | undefined {
  if (!raw) return undefined;
  // Complete MM/DD/YYYY that did not convert = not a real day (02/30).
  if (/^\d{1,2}\/\d{1,2}\/\d{4}$/.test(raw)) return "That date does not exist. Check the month and day (MM/DD/YYYY).";
  if (!ISO_DATE.test(raw)) return "Enter the date as MM/DD/YYYY (month/day/year).";
  if (!isRealIsoDate(raw)) return "That date does not exist. Check the month and day (MM/DD/YYYY).";
  if (raw < today) return "Choose today or a later date.";
  if (raw > addDays(today, MAX_DAYS_AHEAD)) return "Choose a date within the next two years.";
  return undefined;
}

const timeError = (raw: string) => (raw && !HHMM.test(raw) ? "Choose a time from the list." : undefined);

// ─── Validation ──────────────────────────────────────────────

/**
 * Errors for the visible fields of one step, in form order. Runs in the
 * browser (per step) and again on the server (all steps, `validateQuote`).
 * `now` is the instant to compare against (the server passes a few minutes
 * earlier as grace for slow submits).
 */
export function validateStep(step: number, v: QuoteValues, now = Date.now()): QuoteErrors {
  const errors: QuoteErrors = {};
  for (const name of FIELD_NAMES) {
    if (QUOTE_FIELDS[name].step !== step || !isVisible(name, v)) continue;
    const value = v[name].trim();
    if (isRequired(name, v) && !value) {
      errors[name] = REQUIRED_MESSAGE[name] ?? `${QUOTE_FIELDS[name].label}: please complete this field.`;
    }
  }
  if (step === 0) {
    const clock = serviceClock(now);
    for (const [d, t] of [
      ["pickup_date", "pickup_time"],
      ["return_date", "return_time"],
    ] as const) {
      if (!isVisible(d, v)) continue;
      const dErr = errors[d] ? undefined : dateError(v[d].trim(), clock.date);
      if (dErr) errors[d] = dErr;
      const tErr = errors[t] ? undefined : timeError(v[t].trim());
      if (tErr) errors[t] = tErr;
    }
    const pickupAt = stamp(v.pickup_date, v.pickup_time);
    if (!errors.pickup_date && !errors.pickup_time && Number.isFinite(pickupAt) && pickupAt <= clock.stamp) {
      errors.pickup_time = "Choose a pickup time later than now (Washington, DC time).";
    }
    const returnAt = stamp(v.return_date, v.return_time);
    if (
      isVisible("return_time", v) &&
      !errors.return_date &&
      !errors.return_time &&
      Number.isFinite(returnAt) &&
      Number.isFinite(pickupAt) &&
      returnAt <= pickupAt
    ) {
      errors.return_time = "Return must be after pickup.";
    }
    if (isVisible("flight_number", v) && !errors.flight_number) {
      const msg = flightError(v);
      if (msg) errors.flight_number = msg;
    }
    if (isVisible("passengers", v) && v.passengers && !(Number(v.passengers) >= 1)) errors.passengers = "Enter at least 1 passenger.";
    for (const n of ["checked_bags", "carry_on_bags"] as const) {
      if (v[n] && !(Number(v[n]) >= 0)) errors[n] = "Enter 0 or more.";
    }
    if (isVisible("hourly_duration", v) && v.hourly_duration && !(Number(v.hourly_duration) > 0)) {
      errors.hourly_duration = "Enter the number of hours.";
    }
  }
  if (step === 2) {
    if (v.email && !errors.email && !EMAIL_RE.test(v.email.trim())) errors.email = "Enter a valid email address.";
    if (v.phone && !errors.phone && !validPhone(v.phone.trim())) errors.phone = "Enter a valid phone number, e.g. +1 703 310 6160.";
    if (isVisible("passenger_mobile", v) && v.passenger_mobile && !validPhone(v.passenger_mobile.trim())) {
      errors.passenger_mobile = "Enter a valid phone number or leave it empty.";
    }
  }
  return errors;
}

// ─── Prefill (widget → /get-a-quote/) ────────────────────────

/**
 * Step-1 fields any widget (home or a service page preset) carries in the
 * query string. /get-a-quote/ reads exactly these keys (parsePrefill), so a
 * link such as
 *   /get-a-quote/?service_type=Airport+Transfer&aviation_type=Private+%2F+FBO&tail_number=N123AB
 * opens step 1 with the FBO fields shown and filled.
 */
export const PREFILL_FIELDS = [
  "service_type",
  "airport_direction",
  "aviation_type",
  "pickup",
  "dropoff",
  "pickup_date",
  "pickup_time",
  "fbo_name",
  "tail_number",
  "event_details",
  "hourly_duration",
  "passengers",
  "vehicle_category",
] as const;
export type PrefillField = (typeof PREFILL_FIELDS)[number];
/** Older/short keys still accepted (first version of the widget). */
const PREFILL_ALIASES: Partial<Record<QuoteField, string>> = { service_type: "service", pickup_date: "date", pickup_time: "time" };

/**
 * A widget preset (spec §6.3): what a page already knows about the trip.
 * Every key is optional and uses the Fluent field name and option values.
 *   Airport page : { service_type: "Airport Transfer", airport_direction: "From Airport", pickup: AIRPORT_PLACES.IAD }
 *   FBO page     : { service_type: "Airport Transfer", aviation_type: "Private / FBO" }
 *   Wedding page : { service_type: "Meetings & Events", event_details: "Wedding" }
 *   Charter page : { service_type: "Group Transportation" }
 */
export type QuotePreset = Partial<Record<PrefillField, string>> & {
  service_type?: QuoteServiceType;
  airport_direction?: (typeof AIRPORT_DIRECTIONS)[number];
  aviation_type?: (typeof AVIATION_TYPES)[number];
};

/** Pickup/drop-off labels for airport presets and the "Common trips" chips. */
export const AIRPORT_PLACES = {
  DCA: "Reagan National (DCA)",
  IAD: "Washington Dulles (IAD)",
  BWI: "BWI Marshall",
  WAS: "Washington Union Station",
} as const;

/**
 * Extra step-1 fields the page variant of the widget shows next to pickup,
 * drop-off, date and time, when the preset's service calls for them
 * (FBO: FBO name + tail number; Hourly: hours; Group: passengers).
 */
export const WIDGET_EXTRA_FIELDS = ["fbo_name", "tail_number", "hourly_duration", "passengers"] as const;
export type WidgetExtraField = (typeof WIDGET_EXTRA_FIELDS)[number];

export function widgetExtraFields(v: QuoteValues): WidgetExtraField[] {
  return WIDGET_EXTRA_FIELDS.filter((n) => (n === "passengers" ? v.service_type === "Group Transportation" : isVisible(n, v)));
}

/** Preset → full form values (defaults for everything else). */
export function presetValues(preset: QuotePreset = {}): QuoteValues {
  const values = emptyQuote();
  for (const key of PREFILL_FIELDS) {
    const value = preset[key];
    if (value) values[key] = value;
  }
  return values;
}

export function prefillQuery(values: Partial<Record<PrefillField, string>>): string {
  const params = new URLSearchParams();
  for (const key of PREFILL_FIELDS) {
    const value = values[key]?.trim();
    if (value) params.set(key, value);
  }
  return params.toString();
}

const oneOf = <T extends string>(list: readonly T[], raw: string) => (list as readonly string[]).includes(raw);

export function parsePrefill(params: { get(key: string): string | null } | null): QuoteValues {
  const values = emptyQuote();
  if (!params) return values;
  const read = (key: QuoteField) => {
    const alias = PREFILL_ALIASES[key];
    return params.get(key) ?? (alias ? params.get(alias) : null);
  };
  for (const key of PREFILL_FIELDS) {
    const raw = read(key)?.trim().slice(0, 200);
    if (!raw) continue;
    switch (key) {
      case "service_type":
        if (oneOf(QUOTE_SERVICE_TYPES, raw)) values.service_type = raw;
        else if (raw === "Group") values.service_type = "Group Transportation";
        break;
      case "airport_direction":
        if (oneOf(AIRPORT_DIRECTIONS, raw)) values.airport_direction = raw;
        break;
      case "aviation_type":
        if (oneOf(AVIATION_TYPES, raw)) values.aviation_type = raw;
        break;
      case "pickup_date":
        if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) values.pickup_date = raw;
        break;
      case "pickup_time":
        if (/^\d{2}:\d{2}$/.test(raw)) values.pickup_time = raw;
        break;
      case "vehicle_category":
        {
          // Pre-12-dec links (ads, emails) still carry the old values.
          const value = LEGACY_VEHICLE_VALUES[raw] ?? raw;
          if (QUOTE_VEHICLES.some((v) => v.value === value)) values.vehicle_category = value;
        }
        break;
      case "hourly_duration":
        if (/^\d{1,2}$/.test(raw) && Number(raw) > 0) values.hourly_duration = raw;
        break;
      case "passengers":
        if (/^\d{1,3}$/.test(raw) && Number(raw) >= 1) values.passengers = raw;
        break;
      default:
        values[key] = raw;
    }
  }
  return values;
}

// ─── Payload ─────────────────────────────────────────────────

export type QuoteAddress = { address_line_1: string };
/** Submitted shape: Fluent names, only visible fields. Addresses keep Fluent's
 *  `pickup[address_line_1]` structure; checkboxes are "Yes" when ticked. */
export type QuotePayload = Partial<Record<QuoteField, string | QuoteAddress>>;

export function toPayload(v: QuoteValues): QuotePayload {
  const payload: QuotePayload = {};
  for (const name of FIELD_NAMES) {
    if (!isVisible(name, v)) continue;
    let value = v[name].trim();
    if (!value) continue;
    // Same normalization the validator applies ("ua 456" → "UA456").
    if (name === "flight_number") value = value.toUpperCase().replace(/\s+/g, "");
    payload[name] = "address" in QUOTE_FIELDS[name] ? { address_line_1: value } : value;
  }
  return payload;
}

// ─── Server-side checks (route handler) ──────────────────────

const LONG_TEXT = new Set<QuoteField>(["airport_instructions", "event_details", "tour_itinerary", "group_requirements", "special_instructions"]);
/** Character limits: generous for real trips, small enough to stop abuse. */
export const maxLength = (name: QuoteField) => (LONG_TEXT.has(name) ? 2000 : 200);

const OPTIONS: Partial<Record<QuoteField, readonly string[]>> = {
  service_type: QUOTE_SERVICE_TYPES,
  airport_direction: AIRPORT_DIRECTIONS,
  aviation_type: AVIATION_TYPES,
  airline: AIRLINES.map((a) => a.value),
  meeting_preference: MEETING_PREFERENCES,
  stop_count: STOP_COUNTS,
  round_trip: ROUND_TRIP,
  child_seats: CHILD_SEATS,
  vehicle_category: QUOTE_VEHICLES.map((v) => v.value),
  different_passenger: ["Yes"],
  contact_consent: ["Yes"],
};
const COUNTS: Partial<Record<QuoteField, [min: number, max: number]>> = {
  passengers: [1, 999],
  checked_bags: [0, 999],
  carry_on_bags: [0, 999],
  hourly_duration: [1, 99],
};

/**
 * Reads an untrusted JSON body into form values. Only known field names,
 * only strings (addresses as `{ address_line_1 }`), trimmed. Shape problems
 * come back as field errors, never as exceptions.
 */
export function parseUntrustedPayload(input: unknown): { values: QuoteValues; errors: QuoteErrors } {
  const values = emptyQuote();
  const errors: QuoteErrors = {};
  const body = input && typeof input === "object" && !Array.isArray(input) ? (input as Record<string, unknown>) : {};
  for (const name of FIELD_NAMES) {
    const raw = body[name];
    let text = "";
    if (typeof raw === "string") text = raw;
    else if (raw && typeof raw === "object" && "address_line_1" in raw && typeof (raw as QuoteAddress).address_line_1 === "string") {
      text = (raw as QuoteAddress).address_line_1;
    } else if (raw !== undefined && raw !== null) {
      errors[name] = `${QUOTE_FIELDS[name].label}: invalid value.`;
    }
    text = text.trim();
    if (text.length > maxLength(name)) errors[name] = `${QUOTE_FIELDS[name].label}: please shorten this text.`;
    values[name] = text;
  }
  return { values, errors };
}

/** Every step plus option lists and number ranges. Used by the API route. */
export function validateQuote(v: QuoteValues, now = Date.now()): QuoteErrors {
  const errors: QuoteErrors = {};
  for (let step = 0; step < QUOTE_STEPS.length; step++) Object.assign(errors, validateStep(step, v, now));
  for (const name of FIELD_NAMES) {
    if (errors[name] || !isVisible(name, v) || !v[name]) continue;
    const list = OPTIONS[name];
    if (list && !list.includes(v[name])) errors[name] = `${QUOTE_FIELDS[name].label}: choose one of the listed options.`;
    const range = COUNTS[name];
    if (range) {
      const n = Number(v[name]);
      if (!Number.isInteger(n) || n < range[0] || n > range[1]) errors[name] = `${QUOTE_FIELDS[name].label}: enter a whole number.`;
    }
  }
  return errors;
}

// ─── Review sections (review step, emails, confirmation) ─────

export type ReviewRow = [label: string, value: string];
export interface ReviewSection {
  title: string;
  /** Step that edits this section. */
  step: number;
  rows: ReviewRow[];
}

/** Same grouping as the client's review step (Trip · Airport / Aviation · Passengers & Vehicle · Contact). */
export function reviewSections(v: QuoteValues): ReviewSection[] {
  const vis = (name: QuoteField) => (isVisible(name, v) ? v[name].trim() : "");
  const airline = AIRLINES.find((a) => a.value === v.airline);
  const airlineName = v.airline === "OTHER" ? vis("other_airline") : airline ? airline.label : "";

  const trip: ReviewRow[] = [
    ["Service", v.service_type],
    ["Pickup", v.pickup],
    ["Drop-off", v.dropoff],
    ["Pickup date & time", displayWhen(v.pickup_date, v.pickup_time)],
    ["Stop 1", vis("stop_1")],
    ["Stop 2", vis("stop_2")],
    ["Stop 3", vis("stop_3")],
    ["Round trip", vis("round_trip")],
    ["Return date & time", isVisible("return_date", v) ? displayWhen(v.return_date, v.return_time) : ""],
    ["Return pickup", vis("return_pickup")],
    ["Return drop-off", vis("return_dropoff")],
    ["Hours", vis("hourly_duration")],
    ["Event details", vis("event_details")],
    ["Tour itinerary", vis("tour_itinerary")],
    ["Group requirements", vis("group_requirements")],
  ];

  const airport: ReviewRow[] = isVisible("aviation_type", v)
    ? [
        ["Direction", vis("airport_direction")],
        ["Aviation", vis("aviation_type")],
        [
          "Airline / flight",
          isVisible("airline", v) ? [airlineName, v.flight_number.toUpperCase().replace(/\s+/g, "")].filter(Boolean).join(" · ") : "",
        ],
        ["Flight status", isVisible("flight_number", v) ? "Provisional, pending dispatch verification" : ""],
        ["FBO", vis("fbo_name")],
        ["Tail number", vis("tail_number")],
        ["Meeting preference", vis("meeting_preference")],
        ["Airport instructions", vis("airport_instructions")],
      ]
    : [];

  const passengers: ReviewRow[] = [
    ["Passengers", v.passengers],
    ["Checked bags", v.checked_bags],
    ["Carry-on bags", v.carry_on_bags],
  ];
  const vehicle: ReviewRow[] = [["Vehicle", v.vehicle_category]];

  const contact: ReviewRow[] = [
    ["Contact", [v.first_name, v.last_name].map((s) => s.trim()).filter(Boolean).join(" ")],
    ["Email", v.email],
    ["Telephone", v.phone],
    ["Passenger name", vis("passenger_name")],
    ["Passenger mobile", vis("passenger_mobile")],
    ["Name sign", v.name_sign],
    ["Child seats", v.child_seats],
    ["Special instructions", v.special_instructions],
  ];

  return [
    { title: "Trip", step: 0, rows: trip },
    { title: "Airport / Aviation", step: 0, rows: airport },
    { title: "Passengers & Luggage", step: 0, rows: passengers },
    { title: "Vehicle", step: 1, rows: vehicle },
    { title: "Contact", step: 2, rows: contact },
  ]
    .map((s) => ({ ...s, rows: s.rows.filter(([, value]) => value.trim()) }))
    .filter((s) => s.rows.length);
}

// ─── Analytics (dataLayer) ───────────────────────────────────

/**
 * Trip facts for GTM. Never contact data (name, email, phone) nor addresses.
 * Contract documented in docs/quote-backend.md.
 */
export interface QuoteAnalytics {
  form_id: "quote";
  service_type: string;
  vehicle_category: string;
  passengers: number;
  round_trip: boolean;
  aviation_type: string;
  stop_count: number;
  /** Whole days from today (DC) to the pickup date; -1 when unknown. */
  days_until_pickup: number;
}

export function quoteAnalytics(v: QuoteValues, now = Date.now()): QuoteAnalytics {
  const today = serviceClock(now).date;
  const days = isRealIsoDate(v.pickup_date) ? Math.round((Date.parse(v.pickup_date) - Date.parse(today)) / 86_400_000) : -1;
  return {
    form_id: "quote",
    service_type: v.service_type,
    vehicle_category: v.vehicle_category,
    passengers: Number(v.passengers) || 0,
    round_trip: isVisible("round_trip", v) && v.round_trip === "Yes",
    aviation_type: isVisible("aviation_type", v) ? v.aviation_type : "",
    stop_count: Number(v.stop_count) || 0,
    days_until_pickup: days,
  };
}
