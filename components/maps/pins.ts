import type {
  GMap,
  GOverlayView,
  LatLngLiteral,
  MapsLib,
} from "@/lib/maps/loadGoogleMaps";
import styles from "./MapPins.module.css";

/**
 * HTML pin overlay for the classic map (no mapId, so no AdvancedMarker):
 *  - letter : gold disc with a letter ("A"/"B"), label always shown (trip map)
 *  - hub    : gold disc with an onyx centre, label always shown (airport)
 *  - dest   : small onyx numbered disc, label only while `active`
 * `side`: label to the right of the disc instead of below it.
 * The pin starts hidden; `show(delay)` pops it in, `hide()` takes it out.
 */
export type PinKind = "letter" | "hub" | "dest";

export interface Pin {
  overlay: GOverlayView;
  el: HTMLDivElement;
  set(point: LatLngLiteral & { label: string }): void;
  show(delayMs: number): void;
  hide(): void;
  setActive(on: boolean): void;
}

export function createPin(
  lib: MapsLib,
  map: GMap,
  kind: PinKind,
  text = "",
  side = false,
  /** Trip map: a small caption over the label ("Pickup", "Drop-off"); `start` draws the onyx origin pin. */
  opts: { kicker?: string; start?: boolean } = {},
): Pin {
  const el = document.createElement("div");
  el.className = [
    styles.anchor,
    kind === "hub" && styles.hub,
    kind === "dest" && styles.dest,
    side && styles.side,
    opts.start && styles.start,
  ]
    .filter(Boolean)
    .join(" ");
  const pin = document.createElement("span");
  pin.className = styles.pin;
  const disc = document.createElement("span");
  disc.className = styles.disc;
  disc.textContent = kind === "hub" ? "" : text;
  const chip = document.createElement("span");
  chip.className = styles.chip;
  const name = document.createElement("span");
  name.className = styles.name;
  if (opts.kicker) {
    const kicker = document.createElement("span");
    kicker.className = styles.kicker;
    kicker.textContent = opts.kicker;
    chip.append(kicker);
  }
  chip.append(name);
  pin.append(disc, chip);
  el.append(pin);

  let pos: LatLngLiteral = { lat: 0, lng: 0 };
  const overlay = new lib.OverlayView();
  overlay.onAdd = () => overlay.getPanes()?.floatPane.appendChild(el);
  overlay.draw = () => {
    const px = overlay.getProjection()?.fromLatLngToDivPixel(pos);
    if (px) el.style.transform = `translate(${px.x}px, ${px.y}px)`;
  };
  overlay.onRemove = () => el.remove();
  overlay.setMap(map);
  return {
    overlay,
    el,
    set(point) {
      pos = { lat: point.lat, lng: point.lng };
      name.textContent = point.label;
      overlay.draw?.();
    },
    show(delayMs) {
      el.style.setProperty("--pop-delay", `${delayMs}ms`);
      el.classList.add(styles.in);
    },
    hide() {
      el.classList.remove(styles.in);
    },
    setActive(on) {
      el.classList.toggle(styles.active, on);
    },
  };
}
