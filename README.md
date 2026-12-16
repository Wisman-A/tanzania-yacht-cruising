# tanzania-yacht-cruising

Website and booking app for Tanzania Yacht Cruising.

## Muundo wa repo

```
public/                     Website (landing page) — Firebase Hosting
  index.html                UI: 3D ocean/catamaran hero, bilingual EN/SW, gallery, booking form
  js/app.js                 UI logic (i18n, 3D, Forms → Worker API au WhatsApp fallback)
  js/config.js              TYC_API_BASE (URL ya Cloudflare Worker API; tupu = WhatsApp pekee)
  js/firebase-config.example.js
  assets/img/               Picha za site (logo, hero, gallery, cut)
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

Soma **[docs/SETUP.md](docs/SETUP.md)** — inaeleza hatua zote za kuunganisha Firebase na Cloudflare,
kuweka secrets kwenye GitHub Actions, na kuoanisha UI na API ya Worker.

## Hali ya sasa
- [x] Repo + landing page (`public/index.html`) yenye 3D ocean, bilingual EN/SW, gallery, booking form
- [x] Firebase configs (Hosting, Firestore rules/indexes, Storage rules)
- [x] Cloudflare Worker API (fleet, availability, bookings, lookup) + wrangler config
- [x] GitHub Actions workflows (Firebase deploy + preview channels, Cloudflare deploy)
- [x] UI imeunganishwa na Worker API (booking → Firestore + reference; WhatsApp fallback)
- [ ] Kuweka secrets kwenye GitHub + service account (docs/SETUP.md, Sehemu A & B)
- [ ] Kujaza `TYC_API_BASE` na namba halisi ya WhatsApp
- [ ] Admin dashboard + fleet data
