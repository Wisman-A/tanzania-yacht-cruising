# tanzania-yacht-cruising

Website and booking app for Tanzania Yacht Cruising.

## Muundo wa repo

```
public/                     Website (landing page) — Firebase Hosting
  index.html
  js/firebase-config.example.js
firestore.rules             Firestore security rules
firestore.indexes.json      Firestore composite indexes
storage.rules               Firebase Storage rules
firebase.json               Firebase Hosting + rules config
.firebaserc                 Firebase project alias (badilisha kama project ID ni tofauti)
worker/                     Cloudflare Worker API (bookings, fleet, availability)
  src/index.js
  wrangler.jsonc
  package.json
.github/workflows/          GitHub Actions: Firebase Hosting + Cloudflare Worker
docs/SETUP.md               Mwongozo wa kuunganisha Firebase + Cloudflare (hatua kwa hatua)
```

## Setup

Soma **[docs/SETUP.md](docs/SETUP.md)** — inaeleza hatua zote za kuunganisha Firebase na Cloudflare
na kuweka secrets kwenye GitHub Actions.

## Hali ya sasa
- [x] Repo + landing page ya awali (`public/index.html`)
- [x] Firebase configs (Hosting, Firestore rules/indexes, Storage rules)
- [x] Cloudflare Worker API ya msingi (fleet, availability, bookings, lookup) + wrangler config
- [x] GitHub Actions workflows (Firebase deploy + preview channels, Cloudflare deploy)
- [ ] Kuweka secrets kwenye GitHub + service account (docs/SETUP.md, Sehemu A & B)
- [ ] Kujenga booking UI + admin dashboard + fleet data
