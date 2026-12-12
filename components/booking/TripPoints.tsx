"use client";

import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import type { PickedPlace } from "./PlacesInput";

/**
 * Coordinates of the trip's pickup and drop-off, for the home booking map.
 * QuoteWidget reports picks from its PlacesInputs (`setPlace`); the provider
 * resolves each picked place to lat/lng with one Place Details (New) call,
 * sent with the autocomplete session token so the typing session is billed
 * as one session. Results are cached per place id; a stale response (the
 * field changed while it was in flight) is ignored. Any failure (no key, 403,
 * offline) just leaves the point unresolved: no map, no error UI.
 */
const API_KEY = (process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "").trim();

export type TripSlot = "pickup" | "dropoff";

export interface TripPoint {
  id: string;
  lat: number;
  lng: number;
  /** Short name for the pin label. */
  label: string;
}

interface TripPointsValue {
  pickup: TripPoint | null;
  dropoff: TripPoint | null;
  setPlace: (slot: TripSlot, place: PickedPlace | null) => void;
}

const TripPointsContext = createContext<TripPointsValue | null>(null);

/** Null outside a TripPointsProvider (service pages): nothing is resolved there. */
export const useTripPoints = () => useContext(TripPointsContext);

export function TripPointsProvider({ children }: { children: ReactNode }) {
  const [points, setPoints] = useState<Record<TripSlot, TripPoint | null>>({ pickup: null, dropoff: null });
  const cache = useRef(new Map<string, { lat: number; lng: number }>());
  const seq = useRef<Record<TripSlot, number>>({ pickup: 0, dropoff: 0 });

  const setPlace = useCallback((slot: TripSlot, place: PickedPlace | null) => {
    const run = ++seq.current[slot];
    const put = (p: TripPoint | null) => {
      if (seq.current[slot] !== run) return; // a newer pick or edit won
      setPoints((prev) => (prev[slot] === p ? prev : { ...prev, [slot]: p }));
    };
    if (!place) return put(null);
    if (!API_KEY) return;
    const hit = cache.current.get(place.id);
    if (hit) return put({ id: place.id, label: place.main, ...hit });
    const url =
      `https://places.googleapis.com/v1/places/${encodeURIComponent(place.id)}` +
      `?sessionToken=${encodeURIComponent(place.sessionToken)}`;
    fetch(url, { headers: { "X-Goog-Api-Key": API_KEY, "X-Goog-FieldMask": "location" } })
      .then((res) => (res.ok ? (res.json() as Promise<{ location?: { latitude?: number; longitude?: number } }>) : null))
      .then((data) => {
        const lat = data?.location?.latitude;
        const lng = data?.location?.longitude;
        if (typeof lat !== "number" || typeof lng !== "number") return;
        cache.current.set(place.id, { lat, lng });
        put({ id: place.id, label: place.main, lat, lng });
      })
      .catch(() => {
        /* offline or refused: the collage stays */
      });
  }, []);

  const value = useMemo(() => ({ ...points, setPlace }), [points, setPlace]);
  return <TripPointsContext.Provider value={value}>{children}</TripPointsContext.Provider>;
}
