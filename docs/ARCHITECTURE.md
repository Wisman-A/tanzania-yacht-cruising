# Tanzania Yacht Cruising — Architecture

## Product surfaces
- `apps/web`: public customer website and PWA foundation.
- `apps/admin`: business operations portal (separate application surface).
- `apps/owner`: private sole-owner control surface.
- All surfaces will use shared packages and server-side authorization.

## Architecture
- Modular monolith first; no premature microservices.
- PostgreSQL is the source of truth.
- Redis is for cache, queues and rate limiting only.
- Cloudflare Workers is the application runtime; Cloudflare provides DNS, CDN and WAF.
- GitHub Actions runs validation on pull requests and pushes.
- OpenNext for Cloudflare adapts the Next.js app to Workers.

## Booking integrity
- Availability is always checked against PostgreSQL.
- Create temporary holds in a transaction.
- Use row locks/constraints to prevent double booking.
- Use idempotency keys for booking/payment requests.
- Expire abandoned holds asynchronously.

## Payments
- Provider adapters planned for Selcom, Pesapal and Flutterwave.
- Never trust client-side success screens or screenshots.
- Confirm bookings only after a verified, signed server-side webhook.
- Store provider events idempotently and reconcile payment states.
- Merchant onboarding and provider selection remain pending.

## Identity and access
- Login by email and phone.
- Short-lived sessions/tokens, refresh rotation and secure cookies.
- RBAC enforced by server/API and database policies, not UI visibility.
- Sole Owner controls infrastructure, credentials, deployments and ownership.
- Business admins manage business operations but cannot grant themselves owner access.

## Data and security
- PostgreSQL is authoritative for bookings, availability and payment status.
- Cache public catalogue/destination content; invalidate on updates.
- Never cache private customer data or authoritative booking/payment decisions.
- TLS, Argon2id password hashing, secret management, least privilege, audit logs,
  rate limiting, CSRF protection and OWASP testing are required before production.

## Multi-currency
- Store transaction amounts in integer minor units with an explicit ISO currency code.
- Keep display/exchange-rate snapshots with each booking/payment.
- Do not silently re-price an existing confirmed booking when rates change.

## Deployment environments
- Pull request/branch previews are non-production and use isolated test data.
- `main` is production only after checks pass.
- Secrets are configured in Cloudflare/GitHub settings, never committed.
- Docker support and Kubernetes migration notes are planned; Kubernetes is not
  required for the initial free-first deployment.

## Planned data domains
Users/profiles/roles, yachts/images, destinations, packages, availability,
bookings/guests/status history, payments/events/refunds, currencies/rates,
promotions, reviews, notifications, sessions, audit logs and system settings.
