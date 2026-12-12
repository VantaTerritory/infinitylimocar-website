"use client";

import { useCallback, useMemo, useState, type ReactNode } from "react";
import TripMap from "@/components/booking/TripMap";
import { useTripPoints } from "@/components/booking/TripPoints";

/**
 * The booking collage slot. Its photos and phone card come from the server
 * (children); this only adds the trip map behind them and swaps the two:
 * when pickup and drop-off are both picked from Google and resolved, the
 * collage leaves (CSS, keyed on data-trip) and the map takes its footprint.
 * Editing either address back to free text brings the collage back. If the
 * map cannot load, the collage simply stays.
 *
 * TripMap mounts (empty, no script) only after the first resolved pair, so
 * Maps JS is never requested on page load.
 */
export default function HomeCollage({ className, children }: { className?: string; children: ReactNode }) {
  const trip = useTripPoints();
  const pickup = trip?.pickup ?? null;
  const dropoff = trip?.dropoff ?? null;
  const pair = useMemo(() => (pickup && dropoff ? { a: pickup, b: dropoff } : null), [pickup, dropoff]);
  const [wanted, setWanted] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  // First resolved pair: mount the map from then on (render-time state update).
  if (pair && !wanted) setWanted(true);

  const shown = Boolean(pair) && ready && !failed;
  const onReady = useCallback(() => setReady(true), []);
  const onFail = useCallback(() => setFailed(true), []);

  return (
    <div className={className} data-reveal="" data-trip={shown ? "map" : "photos"}>
      <div inert={shown} style={{ display: "contents" }}>
        {children}
      </div>
      {wanted && !failed ? <TripMap pair={pair} shown={shown} onReady={onReady} onFail={onFail} /> : null}
    </div>
  );
}
