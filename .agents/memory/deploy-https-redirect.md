---
name: App-level HTTPS redirect breaks Replit deploy healthcheck
description: Why deployment healthchecks fail with "HTTP response to HTTPS client" / 500s, and the rule to never force HTTPS in app code.
---

# Never force HTTPS redirect in app code on Replit deployments

**Symptom:** `npm run build` succeeds, but publishing fails at the healthcheck stage with
repeated `healthcheck / returned status 500` and
`healthcheck /: ... http: server gave HTTP response to HTTPS client`.

**Root cause:** Express middleware that redirects to HTTPS when
`x-forwarded-proto !== 'https'` (gated on `NODE_ENV==='production'`). Replit's deployment
healthcheck probes the app over **plain HTTP on an internal port** (e.g. 127.0.0.1:1104)
and does NOT send `x-forwarded-proto`. So every probe gets 302'd to `https://127.0.0.1:<port>`,
which is a plain-HTTP server → TLS mismatch → healthcheck never passes → deploy fails.

**Rule:** TLS is terminated at Replit's edge, which already enforces HTTPS. Do NOT add an
app-level HTTP→HTTPS redirect. Keep security headers (HSTS, etc.) but no redirect.

**How to apply:** If a deploy fails the healthcheck but the local build is clean, reproduce
prod locally with `PORT=3001 NODE_ENV=production node dist/index.js` then
`curl -i http://localhost:3001/`. A 302 to `https://localhost:3001/` confirms this bug.
