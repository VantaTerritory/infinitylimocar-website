/**
 * Tracking switches. Launch-ready defaults, overridable with public env vars
 * (inlined at build time: change them in Hostinger and rebuild).
 *
 * Default = what the live WordPress loads today, minus its duplicates
 * (audit 7 Dec 2026, docs/launch-checklist.md):
 *   - GTM-MBB3MMHL: the official container (Ads AW-875579440, GA4
 *     G-S0NWSS01L6, Meta pixel, Clarity zdph2zwmzd). Loaded.
 *   - Site Kit gtag GT-NGW683L3: sends a second page_view to the same GA4
 *     property. Not ported.
 *   - GTM-TJTQ5H9S: older container, same Ads account; its call conversion
 *     still has to move into MBB3MMHL. Not loaded by default; add it to
 *     NEXT_PUBLIC_GTM_ID ("GTM-MBB3MMHL,GTM-TJTQ5H9S") only if launch happens
 *     before that migration.
 *
 *   NEXT_PUBLIC_GTM_ID              Container id(s), comma-separated.
 *                                   Unset = GTM-MBB3MMHL. "off" = no GTM.
 *   NEXT_PUBLIC_TRACKING_ALL_HOSTS  "true" to also load GTM outside the
 *                                   production domain (Tag Assistant tests on
 *                                   the temporary domain). Default: tags run
 *                                   only on infinitylimocar.com, so staging
 *                                   traffic never reaches the live GA4/Ads.
 *   NEXT_PUBLIC_CLARITY_ID          Direct Clarity tag. Unset = none (Clarity
 *                                   already comes inside GTM-MBB3MMHL).
 *   NEXT_PUBLIC_CLARITY_VIA_GTM     "false" to load the direct Clarity tag
 *                                   even while GTM is on. Default "true".
 */
import { siteConfig } from "@/lib/site-config";

const clean = (v: string | undefined) => (v ?? "").trim();

export const OFFICIAL_GTM_ID = "GTM-MBB3MMHL";

const rawGtm = clean(process.env.NEXT_PUBLIC_GTM_ID);

/** Only ids that look like ids reach a script string. */
export const GTM_IDS: string[] =
  rawGtm.toLowerCase() === "off"
    ? []
    : (rawGtm || OFFICIAL_GTM_ID)
        .split(",")
        .map((id) => id.trim())
        .filter((id, i, all) => /^GTM-[A-Z0-9]{4,12}$/.test(id) && all.indexOf(id) === i);

export const gtmEnabled = GTM_IDS.length > 0;

const productionHost = new URL(siteConfig.url).hostname;
/** Hosts where tags run. Empty list = every host. */
export const TRACKING_HOSTS: string[] =
  clean(process.env.NEXT_PUBLIC_TRACKING_ALL_HOSTS) === "true" ? [] : [productionHost, `www.${productionHost}`];

export const CLARITY_ID = clean(process.env.NEXT_PUBLIC_CLARITY_ID);
const CLARITY_VIA_GTM = clean(process.env.NEXT_PUBLIC_CLARITY_VIA_GTM) !== "false";
export const clarityEnabled = /^[a-z0-9]{6,16}$/i.test(CLARITY_ID) && !(gtmEnabled && CLARITY_VIA_GTM);

/** Inline JS guard: true when the current host may run tags. */
export const hostGuard = (): string =>
  TRACKING_HOSTS.length === 0 ? "true" : `${JSON.stringify(TRACKING_HOSTS)}.indexOf(location.hostname)>-1`;
