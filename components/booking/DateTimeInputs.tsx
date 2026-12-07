import type { MouseEvent, PointerEvent, FocusEvent } from "react";
import LineIcon from "@/components/ui/LineIcon";
import { TIME_OPTIONS, displayTime, isRealIsoDate, isoToUsDate, serviceClock, usDateToIso } from "@/lib/data/quote";
import { cn } from "@/lib/utils/cn";
import styles from "./DateTimeInputs.module.css";

/**
 * Date and time controls that always read in US format, whatever the
 * browser or phone language: native <input type="date|time"> renders in the
 * device locale (DD/MM/YYYY, 24 h), so the visible value is ours.
 *
 * DateInput: a text field typed as MM/DD/YYYY (slashes added while typing,
 * numeric keypad on phones) plus a calendar button. The button is a real
 * native date input made transparent, so tapping it opens the phone's own
 * picker; the chosen day is shown back as MM/DD/YYYY. The value handed to
 * `onValue` is ISO ("2026-12-05") once complete and real, otherwise the raw
 * text, so validation can explain what is wrong.
 *
 * TimeSelect: one native select, 15-minute steps, labels "3:30 PM".
 * Value "HH:MM" (24 h) or "".
 */

interface ControlA11y {
  id: string;
  name?: string;
  required?: boolean;
  invalid?: boolean;
  describedBy?: string;
  className?: string;
}

/** Keeps digits and up to two slashes, adds slashes as the person types. */
export function maskUsDate(input: string): string {
  if (!input.includes("/")) {
    const d = input.replace(/\D/g, "").slice(0, 8);
    if (d.length > 4) return `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`;
    if (d.length > 2) return `${d.slice(0, 2)}/${d.slice(2)}`;
    return d;
  }
  const parts = input
    .split("/")
    .slice(0, 3)
    .map((p) => p.replace(/\D/g, ""));
  // Overflow of month/day moves on to the next part ("12/051" → "12/05/1").
  for (let i = 0; i < 2 && i < parts.length; i++) {
    if (parts[i].length > 2) {
      const extra = parts[i].slice(2);
      parts[i] = parts[i].slice(0, 2);
      parts[i + 1] = extra + (parts[i + 1] ?? "");
    }
  }
  if (parts[2] !== undefined) parts[2] = parts[2].slice(0, 4);
  return parts.slice(0, 3).join("/");
}

/** Today's date in DC as the picker minimum. Set on interaction, not at
 *  render, so server and client markup match. */
function setMin(e: PointerEvent<HTMLInputElement> | FocusEvent<HTMLInputElement>) {
  e.currentTarget.min = serviceClock().date;
}

function openPicker(e: MouseEvent<HTMLInputElement>) {
  try {
    e.currentTarget.showPicker();
  } catch {
    // Older browsers: the native input still opens its picker on its own.
  }
}

export function DateInput({
  id,
  name,
  required,
  invalid,
  describedBy,
  className,
  value,
  onValue,
  pickerLabel = "Open calendar",
}: ControlA11y & { value: string; onValue: (value: string) => void; pickerLabel?: string }) {
  const iso = isRealIsoDate(value) ? value : "";
  return (
    <span className={styles.dateWrap}>
      <input
        id={id}
        className={cn(className, styles.dateText)}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        placeholder="mm/dd/yyyy"
        maxLength={10}
        required={required}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        value={iso ? isoToUsDate(iso) : value}
        onChange={(e) => {
          const text = maskUsDate(e.target.value);
          onValue(usDateToIso(text) ?? text);
        }}
      />
      {/* Hidden ISO copy for forms read with FormData. */}
      {name ? <input type="hidden" name={name} value={iso || value} /> : null}
      <span className={styles.dateIcon} aria-hidden="true">
        <LineIcon name="calendar" size={20} />
      </span>
      {/* Not in the tab order: keyboard users type the date; touch and mouse
          users get the native calendar. */}
      <input
        type="date"
        className={styles.picker}
        tabIndex={-1}
        aria-hidden="true"
        title={pickerLabel}
        value={iso}
        onPointerDown={setMin}
        onFocus={setMin}
        onClick={openPicker}
        onChange={(e) => {
          if (e.target.value) onValue(e.target.value);
        }}
      />
    </span>
  );
}

export function TimeSelect({
  id,
  name,
  required,
  invalid,
  describedBy,
  className,
  value,
  onValue,
}: ControlA11y & { value: string; onValue: (value: string) => void }) {
  // A prefilled time off the 15-minute grid (e.g. from a link) stays selectable.
  const extra = value && !TIME_OPTIONS.some((o) => o.value === value) ? [{ value, label: displayTime(value) }] : [];
  return (
    <select
      id={id}
      name={name}
      className={className}
      required={required}
      aria-invalid={invalid || undefined}
      aria-describedby={describedBy}
      value={value}
      onChange={(e) => onValue(e.target.value)}
    >
      <option value="">Select time</option>
      {[...extra, ...TIME_OPTIONS].map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}
