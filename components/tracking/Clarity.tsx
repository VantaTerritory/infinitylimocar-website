import Script from "next/script";
import { CLARITY_ID, clarityEnabled } from "./config";

/**
 * Microsoft Clarity, direct tag. Not rendered when NEXT_PUBLIC_CLARITY_ID is
 * empty, or when GTM is on and NEXT_PUBLIC_CLARITY_VIA_GTM=true (the
 * container loads Clarity itself; both would record every session twice).
 * Mounted once in app/layout.tsx; the root layout does not remount on
 * client navigation, so the tag loads once per visit.
 */
export function Clarity() {
  if (!clarityEnabled) return null;
  return (
    <Script id="ms-clarity" strategy="afterInteractive">
      {`(function(c,l,a,r,i,t,y){if(c[a])return;c[a]=function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");`}
    </Script>
  );
}
