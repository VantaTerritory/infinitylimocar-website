# Redirects & URL continuity (WordPress → Next.js)

Source of the old URLs: the live WordPress `infinitylimocar.com` (`sitemaps.xml` → `page-sitemap1.xml` 49 pages, `post-sitemap1.xml` 9 posts, `category-sitemap1.xml` 9 categories) plus the WP REST API (`/wp-json/wp/v2/pages`, `/wp-json/wp/v2/search`), read-only, checked 4-dec-2026. Statuses below were measured with `curl` against the local build (`trailingSlash: true`). Redirects live in `next.config.mjs` (`LEGACY_REDIRECTS`, all `permanent: true` = 308, destinations with the trailing slash so it is one hop).

Rule: keep the live slug whenever the page exists in the new site (no redirect at all). DNS and the live site are not touched from this repo.

## Campaign landings (must stay live on launch day)

| Old URL (live WP) | New URL | Type | Status | Notes |
|---|---|---|---|---|
| `/airport-pick-and-drop-in-washington-dc/` | same | kept slug | 200 live / 200 new | Airport landing (Ads). |
| `/corporate-travel-services-in-washington-dc/` | same | kept slug | 200 / 200 | Corporate landing. |
| `/arlington-cemetery-professional-funeral-transportation-in-washington-dc/` | same | kept slug | 200 / 200 | Arlington / funeral landing. |
| `/event-transportation-washington-dc/` | same | kept slug | 200 / 200 | This IS the Sports landing: WP page 93182 "Event Transportation in Washington, DC" carries the Commanders / NFL / concerts sections. No separate sports slug exists in the page sitemap, the REST API or the search endpoint. |

## Other pages that keep their slug (200, no redirect)

`/`, `/services/`, `/group-transportation-in-washington-dc/`, `/shuttle-service-and-contract-services-in-washington-dc/`, `/wine-tour-services-in-washington-dc/`, `/washingtondc-city-tour-private/`, `/fleet/`, `/testimonials/`, `/wedding-transportation-in-washington-dc/`, `/prom-services-in-washington-dc/`, `/dca-airport-limousine-car-service/`, `/bwi-airport-limo-car-service/`, `/iad-airport-limo-car-service/`, `/about-us/`, `/contact/`, `/terms-and-conditions/`, `/privacy-and-policy/`, `/areas/`, `/thank-you/`, `/get-a-quote/`.

## Redirects in place (308)

| Old URL | New URL | Type | Status | Notes |
|---|---|---|---|---|
| `/book-now/` | `/get-a-quote/` | 308 | active | |
| `/booking/` | `/get-a-quote/` | 308 | active | |
| `/request-a-quote-test/` | `/get-a-quote/` | 308 | active | Test page on the live site. |
| `/fleet-2/` | `/fleet/` | 308 | active | Duplicate fleet page. |
| `/limo-and-black-car-service-in-{arlington, alexandria, mclean, reston, fairfax, centreville, ashburn, quantico, triangle}-virginia/` (9) | `/areas/limousine-and-car-service-in-virginia/` | 308 | active, **interim** | Until Tupac's redirect map arrives or the city template is rebuilt with these slugs. |
| `/limo-and-black-car-service-in-{bethesda, hyattsville, crofton, kensington, annapolis, rockville, bowie, gaithersburg, laurel, silver-spring, clinton, north-potomac}-maryland/` (12) | `/maryland-chauffeured-transportation/` | 308 | active, **interim** | Same. None of the 12 is in Baltimore, so the statewide hub. |

Local check of the 49 live pages: 24 return 200 with the same slug, 25 redirect once (308) to a 200.

## Pending

| Old URL | New URL | Type | Status | Notes |
|---|---|---|---|---|
| City pages (21, above) | Tupac's map | 308 or rebuilt slug | **pending: Tupac's redirect map** | Replace the interim state-hub redirects when the map arrives. |
| `/avoiding-limo-service-mistakes/` | to decide | 308 or migrate | **pending: blog** | 404 today. Suggested if the blog is not migrated: `/services/`. |
| `/best-practices-for-scheduling-airport-transportation-in-advance/` | to decide | 308 or migrate | **pending: blog** | Suggested: `/airport-pick-and-drop-in-washington-dc/`. |
| `/selecting-right-car-service-washington-dc/` | to decide | 308 or migrate | **pending: blog** | Suggested: `/services/`. |
| `/black-car-service-washington-dc-worth-splurge/` | to decide | 308 or migrate | **pending: blog** | Suggested: `/executive-car-service-washington-dc/`. |
| `/true-expenses-limo-service-washington-dc/` | to decide | 308 or migrate | **pending: blog** | Suggested: `/get-a-quote/`. |
| `/choosing-limo-service-washington-dc-special-events/` | to decide | 308 or migrate | **pending: blog** | Suggested: `/event-transportation-washington-dc/`. |
| `/why-infinity-limo-car-is-your-best-choice-for-corporate-travel-services-in-dc/` | to decide | 308 or migrate | **pending: blog** | Suggested: `/corporate-travel-services-in-washington-dc/`. |
| `/experience-luxury-the-ultimate-guide-to-wedding-transportation-with-infinity-limo-car/` | to decide | 308 or migrate | **pending: blog** | Suggested: `/wedding-transportation-in-washington-dc/`. |
| `/top-10-reasons-to-choose-infinity-limo-car-for-your-airport-transportation-in-washington-dc/` | to decide | 308 or migrate | **pending: blog** | Suggested: `/airport-pick-and-drop-in-washington-dc/`. |
| `/category/{airport-transportation, business-travel-tips, chauffeur-washington-dc, corporate-transfers, limo-service-tips, limousine-insights, transportation-insights, trends-and-technology, wedding-transportation}/` (9) | to decide | 308 | **pending: blog** | 404 today. If the blog is not migrated, one 308 per category to the closest service, or to `/`. |

Suggested destinations are a proposal, not implemented: the decision (migrate the posts or redirect) is with the client / Tupac's map.

## New URLs with no WordPress equivalent

The 53 nationwide & worldwide destination pages (`lib/data/destinations.ts`, e.g. `/uk-chauffeur-car-service/`, `/jfk-airport-car-limo-service/`) take the slugs of the unreleased redesign (kinsta). They never existed on the live site, so nothing redirects to them.
