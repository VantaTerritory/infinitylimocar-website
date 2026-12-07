/**
 * Tracking switches, all from public env vars (inlined at build time:
 * change them in Hostinger and rebuild).
 *
 *   NEXT_PUBLIC_GTM_ID             GTM container (e.g. GTM-XXXXXXX). Empty = no GTM.
 *   NEXT_PUBLIC_CLARITY_ID         Microsoft Clarity project id. Empty = no Clarity.
 *   NEXT_PUBLIC_CLARITY_VIA_GTM    "true" when the GTM container already loads
 *                                  Clarity (the live site's GTM-MBB3MMHL does):
 *                                  the direct tag is then skipped so Clarity
 *                                  never runs twice.
 */
const clean = (v: string | undefined) => (v ?? "").trim();

export const GTM_ID = clean(process.env.NEXT_PUBLIC_GTM_ID);
export const CLARITY_ID = clean(process.env.NEXT_PUBLIC_CLARITY_ID);
const CLARITY_VIA_GTM = clean(process.env.NEXT_PUBLIC_CLARITY_VIA_GTM) === "true";

/** Only ids that look like ids reach a script string. */
export const gtmEnabled = /^GTM-[A-Z0-9]{4,12}$/.test(GTM_ID);
export const clarityEnabled = /^[a-z0-9]{6,16}$/i.test(CLARITY_ID) && !(gtmEnabled && CLARITY_VIA_GTM);
