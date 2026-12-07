import { MEMBERSHIPS } from "@/lib/content/company";
import { siteConfig } from "@/lib/site-config";

/**
 * Home "Operating authority & memberships" section: groups of linked marks.
 * Built from site-config (authorities + logo set) so adding a group or an item
 * is a data change: `TRUST_GROUPS` renders in order, each item either a logo
 * (`logo`) or a typographic tile (`value`). Nothing here invents a logo: a
 * regulator or a membership without an official file renders as type.
 *
 * Pending (client): official logos for the 12 memberships that only exist as
 * text today (MPI, PCMA, SGMP, DC / Arlington / Alexandria chambers, HAWDC,
 * WACA, Virginia Tourism, Visit Fairfax, StayArlington, BBB) and the SWaM
 * certified logo. When a file arrives: add it to siteConfig.memberships (and
 * to a new group here if Hamid wants his four groups on the home).
 */
export interface TrustItem {
  short: string;
  name: string;
  href: string;
  /** Typographic tile: the identifier under the short name. */
  value?: string;
  logo?: { src: string; width: number; height: number };
}

export interface TrustGroup {
  id: string;
  title: string;
  lead: string;
  kind: "type" | "logo";
  items: readonly TrustItem[];
}

export const TRUST_GROUPS: readonly TrustGroup[] = [
  {
    id: "authority",
    title: "Operating authority",
    lead: "Federal, regional and state identifiers you can check with each agency.",
    kind: "type",
    items: siteConfig.credentials.authorities.map((a) => ({ short: a.short, name: a.name, href: a.href, value: a.value })),
  },
  {
    id: "members",
    title: "Members",
    lead: "Chauffeured transportation, business travel and training associations.",
    kind: "logo",
    items: siteConfig.memberships.map((m) => ({
      short: m.short,
      name: m.label,
      href: m.href,
      logo: { src: m.logo, width: m.width, height: m.height },
    })),
  },
];

/** All memberships on /memberships-affiliations (Hamid's 18, four groups). */
export const MEMBERSHIP_TOTAL = MEMBERSHIPS.groups.reduce((n, g) => n + g.items.length, 0);
/** Memberships not shown as a logo on the home. */
export const MEMBERSHIPS_WITHOUT_LOGO = MEMBERSHIP_TOTAL - siteConfig.memberships.length;
