# ATTARA — عطّارة

A complete oud, attar and bakhoor storefront: bilingual catalogue with search and categories, item pages, cart, a manual-transfer checkout that writes the order into the repository, and an admin area for items and orders.

- Live: https://attara-store.vercel.app (project attara-store)
- Stack: Next.js (App Router), no database, no paid services. Orders and products live in `data/*.json`, written back through the GitHub API when `GH_TOKEN_STORE` is set, otherwise to the local files.
- Languages: English and Arabic with RTL (`/en`, `/ar`).
- Payments: manual transfer only (Vodafone Cash / InstaPay on 01203151804). Nothing is charged automatically; every order is confirmed by hand.

## Admin

`/en/admin` or `/ar/admin`, owner email `hmada12hoka@gmail.com`.

- Demo mode (no `ADMIN_PASSWORD` set): the password is `attara-demo` and the login page says so. Fine for a portfolio demo.
- Locked mode: set `ADMIN_PASSWORD` in the hosting environment and the demo password stops working.

## Environment

| Variable | Purpose |
| --- | --- |
| `GH_TOKEN_STORE` | GitHub token with contents write, used to persist orders and product edits |
| `GH_OWNER`, `GH_REPO`, `GH_BRANCH` | Repository the data is written to (defaults: ahmed-essam-88, attara-store, main) |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD` | Admin sign-in. Leave `ADMIN_PASSWORD` empty for demo mode |

## Local

```
npm install
npm run dev
```

Orders and product edits are written with a token scoped to this repository only.

Built by احمد عصام محمد توفيق حسن · 01203151804
