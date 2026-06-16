---
name: Schema clone-rot (Lackawanna PA) + fabricated reviews
description: The structured-data components describe the wrong business and contain fabricated ratings/reviews — fix before any schema/SEO claims of correctness.
---

# Schema clone-rot + fabricated reviews

This site was cloned from a "Lackawanna County Golf Carts" (Scranton, PA) template and the
structured-data layer still describes that business on every page.

**What's wrong (as found):**
- `LocalBusinessSchema` defaults are entirely Lackawanna/PA: name, a fabricated street address
  ("123 Golf Cart Lane, Scranton, PA"), Scranton geo, `lackawannagolfcarts.com` URL/email, and
  not-ours social links. It's invoked with NO props in `AllSchemas`, so the wrong data renders
  sitewide.
- `AllSchemas` hardcodes the same Lackawanna/PA data across AutoDealer, ContactPoint, location,
  and rental schemas.
- **Fabricated reviews/ratings exist**: `LocalBusinessSchema` hardcodes `aggregateRating 4.8/156`,
  and HomePage/InventoryPage/VehicleDetailPage inject fake review authors (John Smith, etc.).

**Why this matters:** Self-serving AggregateRating/Review markup with invented data violates
Google's reviews guidance and can trigger a manual action (especially relevant under the
June 2026 Reviews Update). The wrong-state LocalBusiness data is the likely reason DE rich
results don't appear.

**How to apply:**
- NEVER add invented ratings/reviews. Recommend REMOVING the existing fabricated ones.
- A real DE street address/hours/geo is needed before LocalBusiness can be made correct; if there's
  no walk-in storefront, use a service-area (State="Delaware") schema with no street address — this
  is the honest pattern already used on the new brand/sales/battery pages.
- Footer is the source of truth for hours; schema currently contradicts it.
- Fixing the full Lackawanna→Delaware cleanup spans LocalBusinessSchema + AllSchemas + child
  components — it's a MAJOR change; get consent first.
