"use client";

import { useEffect, useId, useRef, useState, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";
import styles from "./PlacesInput.module.css";

/**
 * Address input with Google Places Autocomplete (Places API (New), REST).
 * No Maps JS loader: the browser calls places:autocomplete directly with the
 * public browser key, and the suggestions render as our own listbox (ARIA
 * combobox: arrows, Enter, Escape). Without NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
 * or when Google refuses the call (the key is restricted by HTTP referrer to
 * the production domain), it stays a plain text input.
 *
 * Controlled (`value` + `onValue`) or uncontrolled (`defaultValue`); `name`
 * passes through, so FormData keeps working. One session token per typing
 * session, renewed after a pick (Places billing). Results are biased to the
 * DC area and limited to the US.
 *
 * `onPlace` reports the picked suggestion (with the session token it closed,
 * so a Place Details call can end the same billing session) and `null` on the
 * first edit after a pick: it fires only on the picked/unpicked edge.
 */
const API_KEY = (process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "").trim();
const ENDPOINT = "https://places.googleapis.com/v1/places:autocomplete";
const MIN_CHARS = 3;
const DEBOUNCE_MS = 220;
/** Washington DC, ~80 km: airports, VA and MD suburbs. */
const BIAS = { circle: { center: { latitude: 38.9072, longitude: -77.0369 }, radius: 50000 } };

export interface PickedPlace {
  id: string;
  /** First line of the suggestion (place or street name). */
  main: string;
  text: string;
  /** The session token used for this pick (already renewed in the input). */
  sessionToken: string;
}

interface Suggestion {
  id: string;
  main: string;
  secondary: string;
  text: string;
}

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "value" | "defaultValue" | "onChange"> & {
  value?: string;
  defaultValue?: string;
  onValue?: (value: string) => void;
  /** Picked suggestion, or null when the text is edited after a pick. */
  onPlace?: (place: PickedPlace | null) => void;
  /** Extra class for the suggestions panel (position it in its context). */
  listClassName?: string;
};

const newToken = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(Date.now());

export default function PlacesInput({ value, defaultValue, onValue, onPlace, listClassName, className, id, ...rest }: Props) {
  const controlled = value !== undefined;
  const [inner, setInner] = useState(defaultValue ?? "");
  const text = controlled ? value : inner;
  const [items, setItems] = useState<Suggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const [disabled, setDisabled] = useState(!API_KEY);
  const token = useRef(newToken());
  const typed = useRef(false);
  const picked = useRef(false);
  const uid = useId();
  const listId = `${id ?? uid}-places`;

  useEffect(() => {
    if (disabled || !typed.current) return;
    const q = text.trim();
    if (q.length < MIN_CHARS) return; // the list hides itself below MIN_CHARS
    const ctrl = new AbortController();
    const t = window.setTimeout(async () => {
      try {
        const res = await fetch(ENDPOINT, {
          method: "POST",
          signal: ctrl.signal,
          headers: { "Content-Type": "application/json", "X-Goog-Api-Key": API_KEY },
          body: JSON.stringify({
            input: q,
            sessionToken: token.current,
            includedRegionCodes: ["us"],
            locationBias: BIAS,
          }),
        });
        if (res.status === 403 || res.status === 400) {
          setDisabled(true); // key not valid for this host: plain input from now on
          setItems([]);
          return;
        }
        if (!res.ok) return;
        const data = (await res.json()) as {
          suggestions?: {
            placePrediction?: {
              placeId: string;
              text?: { text: string };
              structuredFormat?: { mainText?: { text: string }; secondaryText?: { text: string } };
            };
          }[];
        };
        const next = (data.suggestions ?? [])
          .map((s) => s.placePrediction)
          .filter((p): p is NonNullable<typeof p> => Boolean(p?.placeId && p.text?.text))
          .map((p) => ({
            id: p.placeId,
            text: p.text!.text,
            main: p.structuredFormat?.mainText?.text ?? p.text!.text,
            secondary: p.structuredFormat?.secondaryText?.text ?? "",
          }));
        setItems(next);
        setActive(-1);
        setOpen(next.length > 0);
      } catch {
        /* aborted or offline: keep the plain input */
      }
    }, DEBOUNCE_MS);
    return () => {
      ctrl.abort();
      window.clearTimeout(t);
    };
  }, [text, disabled]);

  const setText = (v: string) => {
    if (!controlled) setInner(v);
    onValue?.(v);
  };

  const pick = (s: Suggestion) => {
    typed.current = false;
    setText(s.text);
    setItems([]);
    setOpen(false);
    const used = token.current;
    token.current = newToken();
    picked.current = true;
    onPlace?.({ id: s.id, main: s.main, text: s.text, sessionToken: used });
  };

  const showList = open && items.length > 0 && !disabled && text.trim().length >= MIN_CHARS;

  return (
    <span className={styles.wrap}>
      <input
        {...rest}
        id={id}
        className={className}
        value={text}
        autoComplete="off"
        role={disabled ? undefined : "combobox"}
        aria-autocomplete={disabled ? undefined : "list"}
        aria-expanded={disabled ? undefined : showList}
        aria-controls={disabled ? undefined : listId}
        aria-activedescendant={showList && active >= 0 ? `${listId}-${active}` : undefined}
        onChange={(e) => {
          typed.current = true;
          setText(e.target.value);
          if (picked.current) {
            picked.current = false;
            onPlace?.(null);
          }
        }}
        onKeyDown={(e) => {
          if (!showList) return;
          if (e.key === "ArrowDown") {
            e.preventDefault();
            setActive((i) => (i + 1) % items.length);
          } else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActive((i) => (i <= 0 ? items.length - 1 : i - 1));
          } else if (e.key === "Enter" && active >= 0) {
            e.preventDefault();
            pick(items[active]);
          } else if (e.key === "Escape") {
            setOpen(false);
          }
        }}
        onFocus={() => items.length && setOpen(true)}
        onBlur={() => setOpen(false)}
      />
      {disabled ? null : (
        <div className={cn(styles.panel, listClassName)} hidden={!showList}>
          <ul id={listId} role="listbox" aria-label="Suggested addresses" className={styles.list}>
            {items.map((s, i) => (
              <li
                key={s.id}
                id={`${listId}-${i}`}
                role="option"
                aria-selected={i === active}
                className={cn(styles.option, i === active && styles.active)}
                // mousedown, not click: keeps focus in the input (no blur first)
                onMouseDown={(e) => {
                  e.preventDefault();
                  pick(s);
                }}
                onMouseEnter={() => setActive(i)}
              >
                <span className={styles.main}>{s.main}</span>
                {s.secondary ? <span className={styles.secondary}>{s.secondary}</span> : null}
              </li>
            ))}
          </ul>
          <p className={styles.attribution}>Powered by Google</p>
        </div>
      )}
    </span>
  );
}
