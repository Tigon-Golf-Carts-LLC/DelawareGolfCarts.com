---
name: Location pages enrichment & anti-fabrication
description: How the 58 Delaware town location pages get unique content without fabricating facts.
---

All 58 Delaware location pages render from ONE shared template (`LocationPageTemplate`), driven by per-town data in the 3 county data files. Uniqueness/accuracy decisions:

- Per-town content lives as optional fields on the `Municipality` interface (`county`, `region`, `blurb`, `highlights[]`) duplicated identically across the 3 county files; `allDelawareMunicipalities.ts` intersects them, so any new field must be added to all three or the intersection type drops it.
- **"Nearby communities" is computed from real coordinates (haversine), never hand-authored.** This guarantees the cross-link mesh is geographically accurate and impossible to fabricate. Dedupe by slug — Milford exists in BOTH the Sussex and Kent files (same slug/url), so the statewide list has a duplicate.

**Why:** Project honesty constraint — never fabricate testimonials, reviews, or invented facts. For tiny towns where specific landmarks are uncertain, keep `blurb`/`highlights` geographic and verifiable (county, region, nearby town, route) rather than inventing attractions.

**How to apply:**
- Reviews: there is NO real testimonial data. Use a "Leave Us a Review" prompt only. The review link is a swappable `GOOGLE_REVIEW_URL` const (currently a Google search URL) — swap for the real Google Business review link when the user provides it.
- Meta descriptions: location pages pass `pageConfig.customDescription` (first sentence of `blurb`) into `SEOHead`. `generateMetaDescription` in `utils/seo.ts` honors `customDescription` and appends the phone; without it, descriptions are only town-name templated.
- The 3 Arden villages (Arden 1900 / Ardentown 1922 / Ardencroft 1950, single-tax arts community history) are kept SEPARATE with genuinely distinct content per the user's choice — do not merge them.

**Still pending (flagged to user):** real Google review URL; real lease pricing; full Delaware sitemap regen. Also `VehicleDetailPage.tsx` still contains fabricated reviews crediting "Lackawanna County Golf Carts" — stale clone leftover, not yet fixed.
