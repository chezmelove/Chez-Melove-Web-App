# Chez Melove — Phase 1 UI update

This update is additive: the existing Next.js application, page structure, booking flow, service catalogue, navigation, and supplied media are retained.

## What changed

- Expanded the Studio Feed with more entries sourced from the existing Chez Melove image library.
- Added a Nail Artistry gallery category and searchable lookbook.
- Added a responsive masonry-style gallery layout and a full-screen image/video viewer with Escape-to-close and background scroll locking.
- Improved Lenis/GSAP ticker lifecycle cleanup and respected the visitor's reduced-motion preference.
- Added global focus, selection, scrollbar, and reduced-motion styling.
- Updated business structured data to use 128 Long Street, Cape Town and the salon's supplied public telephone number.
- Improved site metadata, Open Graph and Twitter sharing metadata for Cape Town salon searches.
- Expanded the sitemap to include the main pages and every service slug in the existing service catalogue.
- Corrected the footer's inaccurate location wording.

## Deliberately not included in Phase 1

- No Supabase credentials, database tables, authentication, or customer records have been added.
- No CRM dashboard or staff permissions have been activated yet.
- No existing booking API or booking-provider integration has been replaced.

## Next phase recommendation

After reviewing this UI version, the next step is a private CRM foundation: Supabase project setup, authentication and role-based access, customer profiles, appointment records, staff schedules, and an audit trail. Keep all customer data behind authenticated server-side access and appropriate Row Level Security policies.

## Verification note

A production build could not be completed in this environment because dependency installation did not finish and the local Next.js executable was unavailable. Run `npm ci`, then `npm run lint` and `npm run build` in the project directory before deployment.


## Mobile-first stability and media loading follow-up

- Lowered the route-transition curtain below both desktop and mobile navigation layers so the transition cannot visually cover the navigation.
- Made route scroll reset depend on an actual pathname change, clear a stale hash inherited from the previous route, and synchronize native scrolling with Lenis after the new route commits. Same-page hash navigation is preserved.
- Kept native touch scrolling on mobile to avoid competing with browser touch momentum; Lenis/GSAP remains active for desktop wheel and trackpad scrolling.
- Added a reusable, source-aware shimmer image primitive for static and future CMS/Supabase image URLs, including fade-in, lazy loading, high-priority hero loading, and a branded fallback on missing/broken URLs.
- Applied the shimmer primitive to the main service cards, featured service rail, and individual service hero.
- Added reduced-motion-aware shimmer styling.

## Follow-up verification

The source changes were reviewed and whitespace checks are run before packaging. Dependency installation timed out in this environment, so a fresh production build and ESLint run remain to be completed locally with `npm ci`, `npm run lint`, and `npm run build`.
