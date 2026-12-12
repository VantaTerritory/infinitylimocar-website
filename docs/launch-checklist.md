# Launch checklist: tracking, SEO and URLs

Audit of the live WordPress (infinitylimocar.com) on 7 Dec 2026 and what the
new site carries over. Companion docs: `docs/redirects.md` (URL map) and
`docs/quote-backend.md` (form, events, env vars).

## Tracking

What the live WordPress loads today, and what the new site does with it.

| Tag on the live site | Where it loads | New site | Why |
|---|---|---|---|
| `GTM-MBB3MMHL` v13 (Ads `AW-875579440`, GA4 `G-S0NWSS01L6`, Meta pixel `1854450569037005`, Clarity `zdph2zwmzd`) | WPCode header + body noscript | **Loaded by default** (`components/tracking/config.ts`) | Official container (performance team) |
| Site Kit gtag `GT-NGW683L3` | Site Kit plugin | **Not ported** | Sends a 2nd `page_view` to the same GA4 property (2 per load, measured) |
| `GTM-TJTQ5H9S` v6 (Ads conversion on `/thank-you` page view and on `tel:` clicks) | Theme/plugin | **Not loaded by default** | Same Ads account; its call conversion has to move into MBB3MMHL first. Stopgap: `NEXT_PUBLIC_GTM_ID=GTM-MBB3MMHL,GTM-TJTQ5H9S` |
| Clarity `zdph2zwmzd` | Inside MBB3MMHL | Comes with GTM | A direct tag would record every session twice |

Measured on that build: one `gtm.js` (MBB3MMHL), one Clarity tag (`?ref=gtm`),
one GA4 `page_view` per load (the WordPress sends two), Meta pixel config
loads.

Host guard: tags only run on `infinitylimocar.com` / `www.`. The temporary
domain sends nothing to the live GA4/Ads/Meta unless
`NEXT_PUBLIC_TRACKING_ALL_HOSTS=true` is set for a Tag Assistant session.

### Performance team: before or at launch (GTM-MBB3MMHL)

The container's quote triggers are tied to the WordPress form and stop firing
on the new site.

1. **Quote conversion.** Today: Ads `BsUPCM-zy7gdELCQwaED` + Meta Lead on
   Element Visibility of `#fluentform_4_success`. New site: Custom Event trigger
   `quote_form_submitted` (fires once, only after the backend accepted the
   request; `quote_reference` can be the transaction id). `quote_review_viewed`
   (step 4 Review) is a funnel event, never a conversion.
2. **`/thank-you/` page-view conversion `EvNUCLbUveYcELCQwaED`** (Google tag
   rule in Ads). The new site reaches `/thank-you/` by client navigation, which
   today sends no page_view (see 5), so this rule will not fire on quotes. If
   history page views get turned on, it fires on every successful quote **in
   addition to** step 1: keep one of the two as primary.
3. **Click trigger on `.elementor-button.elementor-size-sm`** (Ads
   `pK5hCKyCzLgdELCQwaED`): no such class on the new site. Remove it.
4. **Calls:** Meta triggers use Click URL contains `3106160` / `admin@infinitylimocar.com`:
   they keep working (`tel:+17033106160`, `mailto:admin@infinitylimocar.com`).
   Move the Ads call conversion `C0BNCPb81b8cELCQwaED` from TJTQ5H9S to a
   "Just Links" trigger, Click URL **starts with** `tel:`.
5. **GA4 page views on client navigation (blocking).** Tested 7 Dec 2026 on a
   production build served as infinitylimocar.com (hits blocked): the first
   load sends one `page_view`, but moving to another page inside the site
   sends none (GTM sees `gtm.historyChange-v2`, GA4 sends nothing). Turn on
   GA4 → Data stream → Enhanced measurement → Page views → "Page changes
   based on browser history events", or add a GA4 event tag on the History
   Change trigger. Without it, GA4 only counts landing pages.
6. Publish, then test on the temporary domain with Tag Assistant
   (`NEXT_PUBLIC_TRACKING_ALL_HOSTS=true`, rebuild, remove after).

### On the live WordPress, only at launch

- Stop the Site Kit gtag (duplicate GA4 page_view) or disconnect Site Kit.
- Done 8 Dec 2026: `GTM-TJTQ5H9S` removed from the WordPress (Elementor Custom Code "ads"/"ads2", trashed). It was blocking most `BsUPCM` quote conversions. Its call conversion `C0BNCP…` must be recreated in MBB3MMHL.
- Known WordPress issue fixed by the move: a direct visit to `/thank-you/`
  fires two Ads conversions (`xjy2…` and `EvNUCL…`).

## SEO carried over

| Item | Live WordPress | New site |
|---|---|---|
| URLs | 49 pages, 9 posts, 9 categories, 1 author | Same slugs; legacy and city URLs 308 (see `docs/redirects.md`); posts migrated at the same URLs; categories → `/blog/`, author → `/about-us/` |
| Sitemap | `/sitemaps.xml` (+ `post-`, `page-`, `category-sitemap1.xml`, `author.xml`) | `/sitemap.xml`; every WordPress sitemap URL 308s to it. In Search Console, submit `/sitemap.xml` and remove `/sitemaps.xml` |
| robots.txt | Disallow `/wp-admin/` | Allow all, Disallow `/api/` |
| Titles / descriptions | Rank Math; most descriptions auto-filled with page text (up to 384 chars); a few written by performance (airport, corporate, Arlington, events) | Every page has its own title and a 130–160 char description; the four written ones are kept in substance |
| Meta robots | `index, follow, max-image-preview:large` | Indexable by default; `/thank-you/` noindex |
| Canonical | Self | Self, absolute, trailing slash |
| Open Graph / Twitter | og:image on 10 of 68 URLs, card `summary` | og:image on every page (real fleet photo, 1200×630), card `summary_large_image` |
| Schema | WebSite + Organization (home), FAQPage on 9 pages. Organization lists `admin@limo.show` as contact email (wrong) | LimousineService (address, 24/7 hours, founded 2013, contact points, main areas, sameAs incl. Tripadvisor) + WebSite on every page; FAQPage where there is an FAQ; BlogPosting on posts |
| Ownership verification | No meta tags in the HTML (properties verified by DNS or Site Kit) | Optional env: `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_BING_SITE_VERIFICATION`, `NEXT_PUBLIC_FACEBOOK_DOMAIN_VERIFICATION` |
| `lang` | `en-US` | `en-US` |

### Search Console / Bing at launch

1. Confirm the Search Console property type. **Domain property (DNS):**
   nothing to do. **URL-prefix verified through Site Kit:** verification
   disappears with WordPress: add the HTML-tag token to
   `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` before switching DNS.
2. Submit `https://infinitylimocar.com/sitemap.xml`; remove `/sitemaps.xml`.
3. Inspect the home, the four ad landings (airport, corporate, Arlington,
   events) and one post with URL Inspection; request indexing.
4. Watch Coverage/Pages for 404s during the first two weeks and add redirects
   for anything with traffic.
5. Google Business Profile: website link stays `https://infinitylimocar.com/`.

## Not carried over on purpose

- WordPress media URLs (`/wp-content/uploads/...`): no redirects; Google
  Images re-crawls the new image URLs.
- Elementor share-button config, Fluent Forms scripts, Site Kit.
