---
name: Stale template-clone sitemaps
description: The served sitemap.xml is for the wrong business/domain — a leftover from the template this repo was cloned from.
---

The site is **Delaware Golf Carts** (delawaregolfcarts.com), but the sitemap files are stale clones from other golf-cart sites:
- `client/public/sitemap.xml` — the SERVED one (server/routes.ts `/sitemap.xml` sends `client/public/sitemap.xml`) — points to `carbongolfcarts.com` / "Lehigh County, PA".
- root `./sitemap.xml` — points to `lackawannagolfcarts.com`.
- Neither mentions Delaware. replit.md claims a Delaware sitemap was "rebuilt" but the actual files contradict that.

**Why:** This repo was cloned from another golf-cart dealership template and the sitemap was never regenerated for Delaware.

**How to apply:** Before doing SEO work that relies on the sitemap (adding blog URLs, submitting to search consoles), regenerate `client/public/sitemap.xml` for delawaregolfcarts.com first. Don't add delawaregolfcarts.com entries into a wrong-domain sitemap. Confirm with the user before a full rewrite (replit.md: "ask before major changes").
