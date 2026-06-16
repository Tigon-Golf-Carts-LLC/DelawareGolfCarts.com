---
name: Stale template-clone sitemaps
description: The served sitemap.xml is for the wrong business/domain — a leftover from the template this repo was cloned from.
---

The site is **Delaware Golf Carts** (delawaregolfcarts.com), but the sitemap files are stale clones from other golf-cart sites:
- `client/public/sitemap.xml` — the SERVED one (server/routes.ts `/sitemap.xml` sends `client/public/sitemap.xml`) — points to `carbongolfcarts.com` / "Lehigh County, PA".
- root `./sitemap.xml` — points to `lackawannagolfcarts.com`.
- `public/sitemap.xml` — the ONLY correct-domain sitemap (delawaregolfcarts.com), but it is NOT served. Switching the route to serve this instead of `client/public/sitemap.xml` is the cleanest fix (needs user consent — affects whole-site indexing).
- Neither served file mentions Delaware. replit.md claims a Delaware sitemap was "rebuilt" but the actual served file contradicts that.

**Why:** This repo was cloned from another golf-cart dealership template and the sitemap was never regenerated for Delaware.

**How to apply:** Before doing SEO work that relies on the sitemap (adding blog URLs, submitting to search consoles), regenerate `client/public/sitemap.xml` for delawaregolfcarts.com first. Don't add delawaregolfcarts.com entries into a wrong-domain sitemap. Confirm with the user before a full rewrite (replit.md: "ask before major changes").

## Same wrong-domain leftovers leak into page-level SEO

The clone leftover is NOT limited to sitemaps. Individual pages shipped with the previous template's location/domain hard-coded in their SEO + visible hero copy. Example found: `RentalsPage.tsx` had "Lackawanna County, PA" / lackawannagolfcarts.com in title/description/canonical AND in the H1/hero text (now fixed to Delaware). When touching any page for SEO, grep its SEO block and hero for "Lackawanna", "Carbon", "Lehigh", "carbongolfcarts", "lackawannagolfcarts" before assuming it's Delaware-correct.

## SEOHead clobbers custom JSON-LD — use BlogSEO for pages needing structured data

`client/src/components/SEOHead.tsx` injects its structured data by grabbing the FIRST `script[type="application/ld+json"]` in the DOM and overwriting its `textContent`. So adding a second JSON-LD (e.g. FAQPage) via Helmet on a SEOHead page can get silently overwritten.

**Why:** SEOHead is DOM-manipulation based, not Helmet based; it does `querySelector('script[type="application/ld+json"]')` then mutates whichever it finds first.

**How to apply:** For any page that needs custom/multiple JSON-LD (FAQPage, Service, Product, @graph), use the Helmet-based `BlogSEO` component instead of `SEOHead` — pass the schema via its `jsonLd` prop (supports an `@graph` array). BlogSEO is generic despite the name and already coexists with the SEOHead pages site-wide (blog uses it). `/rentals` and `/golf-cart-lease` now use BlogSEO for this reason.
