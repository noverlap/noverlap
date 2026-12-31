# Website review — 2026-12-30

Scope: static marketing site; not a security audit or protocol implementation.

## Verification
- Node 22: offline npm ci, build of nine routes and two automated test groups passed.
- HTTP tests: route responses, local links, 404, POST rejection, CSP and Permissions-Policy.
- Chromium: generated HTML/CSS rendered at 1440, 390 and 320 px; no horizontal overflow or uncaught errors; mobile menu expands. Screenshots taken at desktop/mobile sizes. Browser navigation to localhost was blocked by the execution environment, so rendering used in-memory HTML with the generated CSS; HTTP tests ran separately.
- Docker and remote Git clone were unavailable in the execution environment. CI is configured to build and smoke-test the container; results must be checked separately.

## Adversarial review
- Phishing/credential collection: demo and login contain no forms or inputs, camera permission is disabled by default, and visual QR codes are illustrations only. No scripts, external fonts or analytics.
- Claims: research page has no fabricated data; managed service, MDM support and native apps are explicitly planned. Browser self-attestation is not OS verification.
- HTTP: restrictive CSP, no framing, no POST, local-only default Compose binding, non-root read-only runtime. A real production service still needs TLS and operational hardening.
- Accessibility: semantic headings, keyboard focus, reduced-motion rules, mobile menu and responsive layout checked. Formal WCAG audit and screen-reader testing remain outstanding.
- Supply chain: zero npm dependencies; container base and CI action versions are not yet pinned by digest/commit. Pin and verify before production.

## Homepage redesign follow-up
- Replaced the original sales-led landing page with a direct security-utility mission, geometric overlap comparison, concise privacy requirements, pricing and rollout details, and an optical laptop/phone diagram.
- Evidence remains explicitly unvalidated: PCOP baseline pending, <1% target only. Trial, deployment support and verification timing are proposed, not available service claims.
- Founder video placeholder is intentionally non-interactive until a real recording exists.
- Added regression coverage for the homepage mission, privacy and research qualifiers, pricing, and required navigation.
