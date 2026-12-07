import Script from "next/script";
import { GTM_IDS, gtmEnabled, hostGuard } from "./config";

/**
 * Standard GTM snippet (the `gtm.start` push included) with next/script
 * afterInteractive, once per container, behind the host guard
 * (components/tracking/config.ts). Mounted once in app/layout.tsx.
 */
export function GoogleTagManager() {
  if (!gtmEnabled) return null;
  const loads = GTM_IDS.map(
    (id) =>
      `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${id}');`,
  ).join("");
  return (
    <Script id="gtm" strategy="afterInteractive">
      {`if(${hostGuard()}){${loads}}`}
    </Script>
  );
}

/** No-JS fallback. First child of <body>. */
export function GoogleTagManagerNoScript() {
  if (!gtmEnabled) return null;
  return (
    <noscript>
      {GTM_IDS.map((id) => (
        <iframe
          key={id}
          src={`https://www.googletagmanager.com/ns.html?id=${id}`}
          height="0"
          width="0"
          // `hidden` instead of GTM's inline style (no inline styles here).
          hidden
          title="Google Tag Manager"
        />
      ))}
    </noscript>
  );
}
