/**
 * window.dataLayer pushes for GTM. Safe without GTM: the array is created
 * and the push is a no-op for analytics until a container reads it.
 * Event names and payloads are a contract with the performance team:
 * docs/quote-backend.md. Never push contact data (name, email, phone).
 */

type DataLayerEvent = { event: string } & Record<string, string | number | boolean>;

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export function pushDataLayer(entry: DataLayerEvent): void {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(entry);
}
