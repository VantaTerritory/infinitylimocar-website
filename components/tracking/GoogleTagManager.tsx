import Script from "next/script";
import { GTM_ID, gtmEnabled } from "./config";

/**
 * Standard GTM snippet (the `gtm.start` push included) with next/script
 * afterInteractive. Renders nothing without NEXT_PUBLIC_GTM_ID. Mounted once
 * in app/layout.tsx.
 */
export function GoogleTagManager() {
  if (!gtmEnabled) return null;
  return (
    <Script id="gtm" strategy="afterInteractive">
      {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
    </Script>
  );
}

/** No-JS fallback. First child of <body>. */
export function GoogleTagManagerNoScript() {
  if (!gtmEnabled) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        // `hidden` instead of GTM's inline style (no inline styles here).
        hidden
        title="Google Tag Manager"
      />
    </noscript>
  );
}
