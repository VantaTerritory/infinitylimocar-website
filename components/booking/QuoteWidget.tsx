"use client";

import { useRouter } from "next/navigation";
import { useId, useState, type FormEvent } from "react";
import Button from "@/components/ui/Button";
import {
  QUOTE_FIELDS,
  QUOTE_SERVICES,
  prefillQuery,
  presetValues,
  widgetExtraFields,
  type PrefillField,
  type QuotePreset,
  type QuoteServiceType,
  type WidgetExtraField,
} from "@/lib/data/quote";
import { cn } from "@/lib/utils/cn";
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

/** Local "today" as YYYY-MM-DD, applied as the date input's minimum. */
function setMinToday(e: { currentTarget: HTMLInputElement }) {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  e.currentTarget.min = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

const EXTRA_INPUT: Record<WidgetExtraField, { type: "text" | "number"; placeholder?: string; min?: number }> = {
  fbo_name: { type: "text", placeholder: "e.g. Signature, Jet Aviation" },
  tail_number: { type: "text", placeholder: "e.g. N123AB" },
  hourly_duration: { type: "number", min: 1 },
  passengers: { type: "number", min: 1 },
};

/** Short labels for the compact widget (the full form keeps Fluent's). */
const EXTRA_LABEL: Partial<Record<WidgetExtraField, string>> = {
  fbo_name: "FBO / private terminal",
  tail_number: "Tail number (optional)",
};

export default function QuoteWidget({ variant = "home", preset = {}, tone = "dark", className }: QuoteWidgetProps) {
  const router = useRouter();
  const uid = useId();
  const locked = variant === "page" && Boolean(preset.service_type);
  const [service, setService] = useState<QuoteServiceType>(preset.service_type ?? QUOTE_SERVICES[0].value);
  const [pending, setPending] = useState(false);

  const extras = variant === "page" ? widgetExtraFields(presetValues({ ...preset, service_type: service })) : [];

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (pending) return;
    const data = new FormData(e.currentTarget);
    const typed = (key: PrefillField) => String(data.get(key) ?? "");
    const query = prefillQuery({
      ...preset,
      service_type: service,
      pickup: typed("pickup"),
      dropoff: typed("dropoff"),
      pickup_date: typed("pickup_date"),
      pickup_time: typed("pickup_time"),
      ...Object.fromEntries(extras.map((n) => [n, typed(n)])),
    });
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

      <form className={styles.card} onSubmit={onSubmit} aria-label="Request a quote, step 1 of 4">
        <div className={styles.fields}>
          <label className={cn(styles.field, styles.place)} htmlFor={`${uid}-pickup`}>
            <span className={styles.label}>Pickup location</span>
            <input
              id={`${uid}-pickup`}
              name="pickup"
              placeholder="Address, airport, hotel"
              autoComplete="off"
              defaultValue={preset.pickup}
              required
            />
          </label>
          <label className={cn(styles.field, styles.place)} htmlFor={`${uid}-dropoff`}>
            <span className={styles.label}>Drop-off location</span>
            <input
              id={`${uid}-dropoff`}
              name="dropoff"
              placeholder="Address, airport, hotel"
              autoComplete="off"
              defaultValue={preset.dropoff}
              required
            />
          </label>
          <label className={styles.field} htmlFor={`${uid}-date`}>
            <span className={styles.label}>Pickup date</span>
            <input
              id={`${uid}-date`}
              name="pickup_date"
              type="date"
              required
              // No past dates. Set on interaction (not at render) so server and
              // client markup match.
              onFocus={setMinToday}
              onPointerDown={setMinToday}
            />
          </label>
          <label className={styles.field} htmlFor={`${uid}-time`}>
            <span className={styles.label}>Pickup time</span>
            <input id={`${uid}-time`} name="pickup_time" type="time" required />
          </label>
          {extras.map((n) => (
            <label key={n} className={cn(styles.field, styles.extra)} htmlFor={`${uid}-${n}`}>
              <span className={styles.label}>{EXTRA_LABEL[n] ?? QUOTE_FIELDS[n].label}</span>
              <input
                id={`${uid}-${n}`}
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
