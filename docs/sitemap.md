# Sitemap & URL decisions

Two sources: the live site (`infinitylimocar.com`, WordPress + Elementor; `page-sitemap.xml` lists 49 pages) and the unreleased redesign (`infinitylimocarnewwebsite.kinsta.cloud`, 314 URLs, noindex). The Figma wireframe follows the redesign's navigation.

## Rule

Keep the live slug whenever the page already exists there (no redirect, no ranking loss). New pages take the redesign's slug. `trailingSlash: true`.

## Built now

See `lib/seo/pages.ts`: core, 10 services (incl. `/event-transportation-washington-dc/`, live slug), 6 corporate, 3 group, 6 airports, areas + DC/VA/MD/Baltimore hubs, nationwide/worldwide hub, fleet, about set, legal.

Nationwide & worldwide destinations (4-dec-2026): the 53 pages the mega menu links (10 U.S. cities, 8 U.S. airports, Canada hub + 4 cities + 4 airports, Europe hub, UK and 8 more European countries/cities, UAE, Doha, 5 Asia-Pacific, 8 worldwide airports). One list in `lib/data/destinations.ts`, one dynamic route `app/[destination]/page.tsx` (`dynamicParams = false`), content generated in `lib/content/services/destinations.ts` (index archetype). The worldwide hub lists them in three groups whose heading ids match the menu anchors (`#us-locations`, `#canada-locations`, `#worldwide-locations`). Slugs from the redesign; none existed on the live site.

Campaign landings that must stay live on launch day: Airport (`/airport-pick-and-drop-in-washington-dc/`), Corporate Travel (`/corporate-travel-services-in-washington-dc/`), Arlington Cemetery (`/arlington-cemetery-professional-funeral-transportation-in-washington-dc/`), Events/Sports (`/event-transportation-washington-dc/`). All four keep the live slug and return 200 (checked against the live site 4-dec-2026). The Sports landing is the events page itself (see `docs/redirects.md`).

## Redirects in `next.config.mjs` (all 308)

Full table, statuses and pending items: `docs/redirects.md`.

- `/book-now`, `/booking`, `/request-a-quote-test` to `/get-a-quote/`
- `/fleet-2` to `/fleet/`
- 21 city pages (`/limo-and-black-car-service-in-{city}-{state}/`), interim until Tupac's redirect map arrives:
  - Virginia (9: arlington, alexandria, mclean, reston, fairfax, centreville, ashburn, quantico, triangle) to `/areas/limousine-and-car-service-in-virginia/`
  - Maryland (12: bethesda, hyattsville, crofton, kensington, annapolis, rockville, bowie, gaithersburg, laurel, silver-spring, clinton, north-potomac) to `/maryland-chauffeured-transportation/` (statewide hub; none of the 12 is in Baltimore)

Checked on localhost against the live `page-sitemap.xml`: 24 URLs return 200, 25 redirect once to a 200.

## Later

- City pages: replace the interim redirects with Tupac's map, or rebuild the template and keep the slugs.
- Sports landing: resolved, it is `/event-transportation-washington-dc/` (WP page 93182).
- Fleet detail pages (`/our-fleet/*`, 10).
- Blog: 9 live posts (root-level slugs) + categories, not redirected yet.
- Redesign extras beyond the 53 destinations the menu links: ~17 more services, ~50 airports, ~150 nationwide/worldwide pages (country sub-pages such as `/uk-minibus-coach-hire-with-driver/`): **business decision pending** (scope beyond DMV, and thin-content risk of templated pages).
- Pages requested in the feedback without a source on the live site: corporate holiday/year-end parties (covered as a section of the events page), government & diplomatic transportation (pending facts from the client), Policies page (pending Mauricio's PDF).
- Quote form backend: live uses Fluent Forms (4 steps, Google Places autocomplete). Decide: own form (API route + email/CRM) vs. Limo Anywhere (the redesign loads its LQC script but never uses it).

## Discrepancies to confirm with the client

- Published fleet total and "200+ corporate partners" (AD).
- Limo Sprinter and Luxury Sprinter: on the live fleet page but not in the Intake; removed from the fleet and the quote form until confirmed.
- MWAA permit number (none on the live site).
- Live schema declares `admin@limo.show` as email (wrong).
