"use client";

import { useRouter } from "next/navigation";
import { useId, useState, type FormEvent, type ReactNode } from "react";
import Button from "@/components/ui/Button";
import {
  QUOTE_FIELDS,
  QUOTE_SERVICES,
  prefillQuery,
  presetValues,
  validateStep,
  widgetExtraFields,
  type PrefillField,
  type QuotePreset,
  type QuoteServiceType,
  type WidgetExtraField,
} from "@/lib/data/quote";
import { cn } from "@/lib/utils/cn";
import { DateInput, TimeSelect } from "./DateTimeInputs";
import PlacesInput from "./PlacesInput";
import { useTripPoints } from "./TripPoints";
import styles from "./QuoteWidget.module.css";

/**
 * Step 1 of the quote flow. "Continue" carries what was typed plus the page
 * preset (Fluent field names) to /get-a-quote/, where QuoteForm resumes at
 * step 1 prefilled (parsePrefill) and adds the conditional fields and steps 2–4.
 *
 * variant
 *  - "home": lives inside the home booking card (HomeBooking): service tabs
 *    as pills, labels above pill fields, full-width gold submit.
 *  - "page": service pages (spec §6.1/§6.3). With `preset.service_type` the
 *    service is a fixed chip (not a select); fields stack, and the extra
 *    fields the preset calls for appear (FBO name + tail number, hours,
 *    passengers). Without a service in the preset it behaves like "home"
 *    (tabs) in the stacked layout.
 * tone: the surface the widget sits on ("dark" = onyx/oxblood/photo, "light" = ivory/quiet).
 */
export interface QuoteWidgetProps {
  variant?: "home" | "page";
  preset?: QuotePreset;
  tone?: "dark" | "light";
  className?: string;
}

/** Fields the widget checks before handing over (same rules as the form). */
const CHECKED = ["pickup", "dropoff", "pickup_date", "pickup_time"] as const;
type Checked = (typeof CHECKED)[number];

/** True when the numeric extra at `i` has no numeric partner on its row (odd one out). */
function isLoneNumeric(extras: readonly WidgetExtraField[], i: number) {
  const numeric = extras.filter((n) => EXTRA_INPUT[n].type === "number");
  return numeric.length % 2 === 1 && numeric[numeric.length - 1] === extras[i];
}

const EXTRA_INPUT: Record<WidgetExtraField, { type: "text" | "number"; placeholder?: string; min?: number }> = {
  fbo_name: { type: "text", placeholder: "e.g. Signature, Jet Aviation" },
  tail_number: { type: "text", placeholder: "e.g. N123AB" },
  hourly_duration: { type: "number", placeholder: "e.g. 3", min: 1 },
  passengers: { type: "number", placeholder: "e.g. 4", min: 1 },
};

/** Short labels for the compact widget (the full form keeps Fluent's). */
const EXTRA_LABEL: Partial<Record<WidgetExtraField, string>> = {
  fbo_name: "FBO / private terminal",
  tail_number: "Tail number (optional)",
};

export default function QuoteWidget({ variant = "home", preset = {}, tone = "dark", className }: QuoteWidgetProps) {
  const router = useRouter();
  const uid = useId();
  const tripPoints = useTripPoints();
  const locked = variant === "page" && Boolean(preset.service_type);
  const [service, setService] = useState<QuoteServiceType>(preset.service_type ?? QUOTE_SERVICES[0].value);
  const [pending, setPending] = useState(false);
  const [date, setDate] = useState(preset.pickup_date ?? "");
  const [time, setTime] = useState(preset.pickup_time ?? "");
  const [errors, setErrors] = useState<Partial<Record<Checked, string>>>({});
  const idOf = (n: string) => `${uid}-${n}`;
  const clearError = (n: Checked) =>
    setErrors((prev) => {
      if (!prev[n]) return prev;
      const next = { ...prev };
      delete next[n];
      return next;
    });

  const extras = variant === "page" ? widgetExtraFields(presetValues({ ...preset, service_type: service })) : [];

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (pending) return;
    const data = new FormData(e.currentTarget);
    const typed = (key: PrefillField) => String(data.get(key) ?? "").trim();
    const trip = {
      ...preset,
      service_type: service,
      pickup: typed("pickup"),
      dropoff: typed("dropoff"),
      pickup_date: date.trim(),
      pickup_time: time,
      ...Object.fromEntries(extras.map((n) => [n, typed(n)])),
    };
    const found = validateStep(0, { ...presetValues(trip), pickup_date: trip.pickup_date, pickup_time: trip.pickup_time });
    const invalid = CHECKED.filter((n) => found[n]);
    if (invalid.length) {
      setErrors(Object.fromEntries(invalid.map((n) => [n, found[n]])));
      document.getElementById(idOf(invalid[0]))?.focus();
      return;
    }
    setErrors({});
    const query = prefillQuery(trip);
    setPending(true);
    router.push(`/get-a-quote/?${query}`);
  };

  return (
    <div
      className={cn(
        styles.widget,
        variant === "home" ? styles.home : styles.page,
        tone === "light" ? styles.light : styles.dark,
        className
      )}
    >
      {locked ? (
        <p className={styles.fixed}>
          <span className="srOnly">Service: </span>
          <span className={styles.fixedChip}>{service}</span>
          {preset.event_details ? <span className={styles.fixedChip}>{preset.event_details}</span> : null}
          {preset.aviation_type === "Private / FBO" ? <span className={styles.fixedChip}>Private aviation</span> : null}
        </p>
      ) : (
        <div className={styles.tabs} role="group" aria-label="Service type">
          {QUOTE_SERVICES.map(({ value, tab }) => (
            <button
              key={value}
              type="button"
              aria-label={value}
              aria-pressed={service === value}
              className={cn(styles.tab, service === value && styles.tabActive)}
              onClick={() => setService(value)}
            >
              {tab}
            </button>
          ))}
        </div>
      )}

      <form className={styles.card} onSubmit={onSubmit} noValidate aria-label="Request a quote, step 1 of 4">
        <div className={styles.fields}>
          <Cell error={errors.pickup} errorId={idOf("pickup-error")} className={styles.place}>
            <label className={styles.field} htmlFor={idOf("pickup")}>
              <span className={styles.label}>Pickup location</span>
              <PlacesInput
                id={idOf("pickup")}
                name="pickup"
                placeholder="Address, airport, hotel"
                defaultValue={preset.pickup}
                required
                aria-invalid={errors.pickup ? true : undefined}
                aria-describedby={errors.pickup ? idOf("pickup-error") : undefined}
                onValue={() => clearError("pickup")}
                onPlace={tripPoints ? (p) => tripPoints.setPlace("pickup", p) : undefined}
                listClassName={styles.placesList}
              />
            </label>
          </Cell>
          <Cell error={errors.dropoff} errorId={idOf("dropoff-error")} className={styles.place}>
            <label className={styles.field} htmlFor={idOf("dropoff")}>
              <span className={styles.label}>Drop-off location</span>
              <PlacesInput
                id={idOf("dropoff")}
                name="dropoff"
                placeholder="Address, airport, hotel"
                defaultValue={preset.dropoff}
                required
                aria-invalid={errors.dropoff ? true : undefined}
                aria-describedby={errors.dropoff ? idOf("dropoff-error") : undefined}
                onValue={() => clearError("dropoff")}
                onPlace={tripPoints ? (p) => tripPoints.setPlace("dropoff", p) : undefined}
                listClassName={styles.placesList}
              />
            </label>
          </Cell>
          <Cell error={errors.pickup_date} errorId={idOf("pickup_date-error")}>
            <label className={styles.field} htmlFor={idOf("pickup_date")}>
              <span className={styles.label}>
                Pickup date <span className={styles.hint}>(MM/DD/YYYY)</span>
              </span>
              <DateInput
                id={idOf("pickup_date")}
                required
                invalid={Boolean(errors.pickup_date)}
                describedBy={errors.pickup_date ? idOf("pickup_date-error") : undefined}
                value={date}
                onValue={(v) => {
                  setDate(v);
                  clearError("pickup_date");
                }}
                pickerLabel="Choose pickup date from a calendar"
              />
            </label>
          </Cell>
          <Cell error={errors.pickup_time} errorId={idOf("pickup_time-error")}>
            <label className={styles.field} htmlFor={idOf("pickup_time")}>
              <span className={styles.label}>
                Pickup time <span className={styles.hint}>(DC time)</span>
              </span>
              <TimeSelect
                id={idOf("pickup_time")}
                required
                invalid={Boolean(errors.pickup_time)}
                describedBy={errors.pickup_time ? idOf("pickup_time-error") : undefined}
                value={time}
                onValue={(v) => {
                  setTime(v);
                  clearError("pickup_time");
                }}
              />
            </label>
          </Cell>
          {extras.map((n, i) => (
            <label
              key={n}
              className={cn(
                styles.field,
                styles.extra,
                // A numeric extra left alone on its row takes the full width (no empty half).
                EXTRA_INPUT[n].type === "number" && isLoneNumeric(extras, i) && styles.extraWide,
              )}
              htmlFor={idOf(n)}
            >
              <span className={styles.label}>{EXTRA_LABEL[n] ?? QUOTE_FIELDS[n].label}</span>
              <input
                id={idOf(n)}
                name={n}
                type={EXTRA_INPUT[n].type}
                inputMode={EXTRA_INPUT[n].type === "number" ? "numeric" : undefined}
                min={EXTRA_INPUT[n].min}
                placeholder={EXTRA_INPUT[n].placeholder}
                defaultValue={preset[n]}
                autoComplete="off"
              />
            </label>
          ))}
          <Button
            type="submit"
            variant="primary"
            size="lg"
            className={styles.submit}
            disabled={pending}
            aria-busy={pending || undefined}
          >
            Continue<span className={styles.stepInline}> · 1 of 4</span>
          </Button>
        </div>
      </form>

      <p className={styles.meta}>
        Step 1 of 4: trip details, then vehicle, contact and review. A quote request is not a confirmed reservation.
      </p>
    </div>
  );
}

/** Grid cell: the labelled control plus its inline error (outside the label,
 *  so the error is announced through aria-describedby, not the name). */
function Cell({ error, errorId, className, children }: { error?: string; errorId: string; className?: string; children: ReactNode }) {
  return (
    <div className={cn(styles.cell, error && styles.invalid, className)}>
      {children}
      {error ? (
        <p id={errorId} className={styles.fieldError}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
