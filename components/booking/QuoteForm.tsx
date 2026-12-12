"use client";

import { useRouter } from "next/navigation";
import Script from "next/script";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import Button from "@/components/ui/Button";
import Heading from "@/components/ui/Heading";
import {
  ADDRESS_PLACEHOLDER,
  AIRLINES,
  AIRPORT_DIRECTIONS,
  AVIATION_TYPES,
  CHILD_SEATS,
  CONTACT_CONSENT_TEXT,
  MEETING_PREFERENCES,
  MEETING_PREFERENCE_HELP,
  QUOTE_FIELDS,
  QUOTE_SERVICE_TYPES,
  QUOTE_STEPS,
  QUOTE_VEHICLES,
  ROUND_TRIP,
  STOP_COUNTS,
  emptyQuote,
  isRequired,
  isVisible,
  quoteAnalytics,
  toPayload,
  validateStep,
  type QuoteErrors,
  type QuoteField,
  type QuoteValues,
} from "@/lib/data/quote";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils/cn";
import { pushDataLayer } from "@/components/tracking/dataLayer";
import {
  AddressField,
  CheckboxField,
  CounterField,
  DateField,
  SegmentedField,
  SelectField,
  TextAreaField,
  TextField,
  TimeField,
  VehicleField,
  type FieldBinding,
} from "./QuoteFields";
import QuoteReview from "./QuoteReview";
import { COMMON_TRIPS } from "./commonTrips";
import { markTracked, saveConfirmation } from "./confirmation";
import { RECAPTCHA_SITE_KEY, recaptchaScriptSrc } from "./recaptcha";
import { submitQuote } from "./submitQuote";
import styles from "./QuoteForm.module.css";

const FIELD_ORDER = Object.keys(QUOTE_FIELDS) as QuoteField[];
const LAST = QUOTE_STEPS.length - 1;

type Status = "idle" | "submitting" | "error" | "sent";

const newSubmissionId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;

/**
 * The quote flow (4 steps), same fields/options/conditionals as the client's
 * Fluent form #34. Values for hidden fields stay in state (so toggling a
 * condition back restores them) but are never validated or submitted.
 */
export default function QuoteForm({
  initialValues,
  showTrips = false,
}: {
  initialValues?: QuoteValues;
  /** "Common trips" chips above step 1 (the /get-a-quote page). */
  showTrips?: boolean;
}) {
  const router = useRouter();
  const uid = useId();
  const [values, setValues] = useState<QuoteValues>(() => initialValues ?? emptyQuote());
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<QuoteErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submitError, setSubmitError] = useState("");
  /** Same request = same id (retries are deduplicated server side and by
   *  Resend). Editing any answer starts a new request. */
  const submission = useRef<{ id: string; signature: string } | null>(null);
  const inFlight = useRef(false);
  const tracked = useRef(new Set<string>());
  const reviewTracked = useRef(false);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const [trip, setTrip] = useState<number | null>(null);

  /** A chip sets its service (and airport). Typed addresses are kept. */
  const applyTrip = (i: number) => {
    const { preset } = COMMON_TRIPS[i];
    setTrip(i);
    setErrors({});
    setValues((prev) => {
      const next = { ...prev };
      for (const [key, value] of Object.entries(preset) as [QuoteField, string][]) {
        if ((key === "pickup" || key === "dropoff") && prev[key].trim()) continue;
        next[key] = value;
      }
      return next;
    });
  };
  const stepHeadRef = useRef<HTMLDivElement>(null);
  const stepChanged = useRef(false);

  // Move focus to the new step's heading (not on first render).
  useEffect(() => {
    if (!stepChanged.current) return;
    stepChanged.current = false;
    stepHeadRef.current?.focus();
    stepHeadRef.current?.scrollIntoView({ block: "start" });
  }, [step]);

  // GTM: reaching the Review step (not a conversion). Once per form visit.
  useEffect(() => {
    if (step !== LAST || reviewTracked.current) return;
    reviewTracked.current = true;
    pushDataLayer({ event: "quote_review_viewed", ...quoteAnalytics(values) });
  }, [step, values]);

  const idOf = (name: QuoteField) => `${uid}-${name}`;

  const bind = (name: QuoteField): FieldBinding => ({
    id: idOf(name),
    name,
    label: QUOTE_FIELDS[name].label,
    value: values[name],
    required: isRequired(name, values),
    error: errors[name],
    onValue: (value) => {
      setValues((prev) => ({ ...prev, [name]: value }));
      setErrors((prev) => {
        if (!(name in prev)) return prev;
        const next = { ...prev };
        delete next[name];
        return next;
      });
    },
  });
  const show = (name: QuoteField) => isVisible(name, values);

  const goTo = (target: number) => {
    setErrors({});
    stepChanged.current = true;
    setStep(target);
  };

  /** Shows errors and focuses the first invalid field. Returns true if valid. */
  const check = (target: number): boolean => {
    const found = validateStep(target, values);
    const names = FIELD_ORDER.filter((n) => found[n]);
    if (!names.length) return true;
    if (target !== step) {
      stepChanged.current = false;
      setStep(target);
    }
    setErrors(found);
    // Fields are already mounted (errors only add text); focus after paint.
    requestAnimationFrame(() => document.getElementById(idOf(names[0]))?.focus());
    return false;
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;
    if (step < LAST) {
      if (check(step)) goTo(step + 1);
      return;
    }
    if (inFlight.current) return;
    for (let s = 0; s <= LAST; s++) if (!check(s)) return;

    const payload = toPayload(values);
    const signature = JSON.stringify(payload);
    if (!submission.current || submission.current.signature !== signature) {
      submission.current = { id: newSubmissionId(), signature };
    }
    const { id } = submission.current;

    inFlight.current = true;
    setStatus("submitting");
    setSubmitError("");
    const result = await submitQuote(payload, id, honeypotRef.current?.value ?? "");
    inFlight.current = false;

    if (!result.ok) {
      setStatus("error");
      setSubmitError(result.message);
      // The server found something the browser did not (e.g. the pickup
      // time passed while on this page): show it on its step.
      const fields = result.fields ?? {};
      const names = FIELD_ORDER.filter((n) => fields[n]);
      if (names.length) {
        stepChanged.current = false;
        setStep(QUOTE_FIELDS[names[0]].step);
        setErrors(fields);
        requestAnimationFrame(() => document.getElementById(idOf(names[0]))?.focus());
      }
      return;
    }

    // Conversion: only after a 2xx from the backend, once per submission.
    if (!tracked.current.has(id) && markTracked(id)) {
      tracked.current.add(id);
      pushDataLayer({ event: "quote_form_submitted", quote_reference: result.reference, ...quoteAnalytics(values) });
    }
    setStatus("sent");
    saveConfirmation(values, result.reference, result.confirmationSent);
    router.push("/thank-you/");
  };

  const errorCount = Object.keys(errors).length;
  const current = QUOTE_STEPS[step];

  return (
    <form className={styles.form} onSubmit={onSubmit} noValidate aria-labelledby={`${uid}-title`}>
      <ol className={styles.progress} aria-label="Form steps">
        {QUOTE_STEPS.map((s, i) => (
          <li
            key={s.title}
            className={cn(styles.progressItem, i === step && styles.progressCurrent, i < step && styles.progressDone)}
            aria-current={i === step ? "step" : undefined}
          >
            {i < step ? (
              <button type="button" className={styles.progressBtn} onClick={() => goTo(i)}>
                <span className={styles.progressNum} aria-hidden="true">
                  {i + 1}
                </span>
                <span>
                  {s.title}
                  <span className="srOnly"> (completed, edit)</span>
                </span>
              </button>
            ) : (
              <span className={styles.progressBtn}>
                <span className={styles.progressNum} aria-hidden="true">
                  {i + 1}
                </span>
                <span>{s.title}</span>
              </span>
            )}
          </li>
        ))}
      </ol>

      <div ref={stepHeadRef} className={styles.stepHead} tabIndex={-1} aria-labelledby={`${uid}-count ${uid}-title`}>
        <p id={`${uid}-count`} className={styles.stepCount}>
          Step {step + 1} of {QUOTE_STEPS.length} · {current.title}
        </p>
        <Heading level="h3" as="h2" id={`${uid}-title`} className={styles.stepTitle}>
          {current.heading}
        </Heading>
        {"lead" in current ? <p className={styles.lead}>{current.lead}</p> : null}
      </div>

      <div className={styles.summarySlot} aria-live="assertive">
        {errorCount ? (
          <div className={styles.summary} role="alert">
            <p>
              Please correct {errorCount} highlighted {errorCount === 1 ? "field" : "fields"} before continuing.
            </p>
            <ul>
              {FIELD_ORDER.filter((n) => errors[n]).map((n) => (
                <li key={n}>
                  <a
                    href={`#${idOf(n)}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(idOf(n))?.focus();
                    }}
                  >
                    {errors[n]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>

      {step === 0 && showTrips ? (
        <div className={styles.trips} role="group" aria-labelledby={`${uid}-trips`}>
          <p id={`${uid}-trips`} className={styles.tripsTitle}>
            Common trips
          </p>
          <div className={styles.tripsList}>
            {COMMON_TRIPS.map((t, i) => (
              <button
                key={t.label}
                type="button"
                className={cn(styles.trip, trip === i && styles.tripActive)}
                aria-pressed={trip === i}
                onClick={() => applyTrip(i)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {step === 0 ? (
        <div className={styles.grid}>
          <SelectField f={bind("service_type")} options={QUOTE_SERVICE_TYPES} wide />
          {show("airport_direction") ? <SegmentedField f={bind("airport_direction")} options={AIRPORT_DIRECTIONS} wide /> : null}
          <DateField f={bind("pickup_date")} />
          <TimeField f={bind("pickup_time")} />
          <AddressField f={bind("pickup")} placeholder={ADDRESS_PLACEHOLDER} />
          <AddressField f={bind("dropoff")} placeholder={ADDRESS_PLACEHOLDER} />

          {show("aviation_type") ? (
            <Group title="Airport details">
              <SegmentedField f={bind("aviation_type")} options={AVIATION_TYPES} wide />
              {show("airline") ? <SelectField f={bind("airline")} options={AIRLINES} /> : null}
              {show("flight_number") ? (
                <TextField f={bind("flight_number")} placeholder="e.g. AA123" autoComplete="off" />
              ) : null}
              {show("other_airline") ? <TextField f={bind("other_airline")} placeholder="Airline name" wide /> : null}
              {show("fbo_name") ? <TextField f={bind("fbo_name")} placeholder="e.g. Signature, Jet Aviation" /> : null}
              {show("tail_number") ? <TextField f={bind("tail_number")} placeholder="e.g. N123AB" autoComplete="off" /> : null}
              {show("meeting_preference") ? (
                <SelectField f={bind("meeting_preference")} options={MEETING_PREFERENCES} help={MEETING_PREFERENCE_HELP} wide />
              ) : null}
              <TextAreaField f={bind("airport_instructions")} rows={2} placeholder="Terminal, door or anything the chauffeur should know" />
            </Group>
          ) : null}

          <Group title="Passengers & luggage" cols={3}>
            <CounterField f={bind("passengers")} min={1} />
            <CounterField f={bind("checked_bags")} min={0} />
            <CounterField f={bind("carry_on_bags")} min={0} />
          </Group>

          <SelectField f={bind("stop_count")} options={STOP_COUNTS} />
          {show("round_trip") ? <SegmentedField f={bind("round_trip")} options={ROUND_TRIP} /> : null}
          {(["stop_1", "stop_2", "stop_3"] as const).map((n) =>
            show(n) ? <AddressField key={n} f={bind(n)} placeholder={ADDRESS_PLACEHOLDER} /> : null
          )}

          {show("return_date") ? (
            <Group title="Return trip">
              <DateField f={bind("return_date")} />
              <TimeField f={bind("return_time")} />
              <AddressField f={bind("return_pickup")} placeholder={ADDRESS_PLACEHOLDER} />
              <AddressField f={bind("return_dropoff")} placeholder={ADDRESS_PLACEHOLDER} />
            </Group>
          ) : null}

          {show("hourly_duration") ? (
            <TextField f={bind("hourly_duration")} type="number" inputMode="numeric" min={1} placeholder="e.g. 3" />
          ) : null}
          {show("event_details") ? <TextAreaField f={bind("event_details")} placeholder="Venue, start and end time, and the return pickup" /> : null}
          {show("tour_itinerary") ? <TextAreaField f={bind("tour_itinerary")} placeholder="Places you want to see, in any order, and how long you have" /> : null}
          {show("group_requirements") ? <TextAreaField f={bind("group_requirements")} placeholder="Group size, pickup points and the schedule" /> : null}
        </div>
      ) : null}

      {step === 1 ? (
        <div className={styles.grid}>
          <VehicleField f={bind("vehicle_category")} vehicles={QUOTE_VEHICLES} />
        </div>
      ) : null}

      {step === 2 ? (
        <div className={styles.grid}>
          <TextField f={bind("first_name")} placeholder="e.g. Jane" autoComplete="given-name" />
          <TextField f={bind("last_name")} placeholder="e.g. Smith" autoComplete="family-name" />
          <TextField f={bind("email")} type="email" placeholder="you@company.com" autoComplete="email" inputMode="email" />
          <TextField f={bind("phone")} type="tel" placeholder="(202) 555-0123" autoComplete="tel" inputMode="tel" />
          <CheckboxField f={bind("different_passenger")} legend="Passenger" text={QUOTE_FIELDS.different_passenger.label} />
          {show("passenger_name") ? <TextField f={bind("passenger_name")} placeholder="Full name of the passenger" autoComplete="off" /> : null}
          {show("passenger_mobile") ? (
            <TextField f={bind("passenger_mobile")} type="tel" placeholder="(202) 555-0123" inputMode="tel" autoComplete="off" />
          ) : null}
          <TextField f={bind("name_sign")} placeholder="Name on the sign at arrivals" autoComplete="off" />
          <SelectField f={bind("child_seats")} options={CHILD_SEATS} />
          <TextAreaField f={bind("special_instructions")} placeholder="Accessibility, extra luggage, a preferred route or anything else" />
        </div>
      ) : null}

      {step === LAST ? (
        <div className={styles.grid}>
          <QuoteReview values={values} onEdit={goTo} />
          <CheckboxField f={bind("contact_consent")} legend="Contact consent" text={CONTACT_CONSENT_TEXT} />
        </div>
      ) : null}

      {/* Honeypot: invisible to people, left empty by them. */}
      <div className={styles.hp} aria-hidden="true">
        <label htmlFor={`${uid}-referral`}>Leave this field empty</label>
        <input ref={honeypotRef} id={`${uid}-referral`} name="referral" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>

      <div className={styles.submitSlot} aria-live="polite">
        {status === "error" ? (
          <p className={styles.submitError} role="alert">
            <strong>Your request was not sent.</strong> {submitError} You can try again, or call{" "}
            <a href={`tel:${siteConfig.phone.tel}`}>{siteConfig.phone.display}</a> and we will take it by phone.
          </p>
        ) : null}
        {status === "submitting" ? <p className="srOnly">Sending your request…</p> : null}
      </div>

      {step === LAST && RECAPTCHA_SITE_KEY ? (
        <p className={styles.legal}>
          This form is protected by reCAPTCHA. Google&apos;s{" "}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
            Privacy Policy
          </a>{" "}
          and{" "}
          <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">
            Terms of Service
          </a>{" "}
          apply.
        </p>
      ) : null}
      {RECAPTCHA_SITE_KEY ? <Script id="recaptcha-v3" src={recaptchaScriptSrc(RECAPTCHA_SITE_KEY)} strategy="afterInteractive" /> : null}

      <div className={styles.actions}>
        {step > 0 ? (
          <Button variant="outline" size="lg" onClick={() => goTo(step - 1)} disabled={status === "submitting" || status === "sent"}>
            Back
          </Button>
        ) : null}
        <Button
          type="submit"
          variant="primary"
          size="lg"
          className={styles.next}
          disabled={status === "submitting" || status === "sent"}
          aria-busy={status === "submitting" || undefined}
        >
          {step < LAST ? "Continue" : status === "submitting" || status === "sent" ? "Sending…" : "Submit Quote Request"}
        </Button>
      </div>
    </form>
  );
}

function Group({ title, cols = 2, children }: { title: string; cols?: 2 | 3; children: ReactNode }) {
  return (
    <div className={cn(styles.group, cols === 3 && styles.group3)} role="group" aria-label={title}>
      <p className={styles.groupTitle} aria-hidden="true">
        {title}
      </p>
      {children}
    </div>
  );
}
