# ShopLedger

## Stack

- Node.js with CommonJS, Express 4, and `body-parser` for JSON requests.
- `server.js` serves plain HTML, CSS, and JavaScript from `public/`, mounts the routers under `/api`, and serves printable invoices.
- `config.js` holds shop settings, GST rates, inventory defaults, and coupons. The app persists data in `data/db.json`.

## Module map

- `routes/customers.js` — Lists Khata customers and records settlements.
- `routes/orders.js` — Lists, retrieves, places, and cancels orders.
- `routes/products.js` — Lists and filters products and lists active coupons.
- `routes/reports.js` — Serves dashboard and GST reconciliation reports, cart pricing previews, and an admin JSON export.
- `lib/coupons.js` — Normalizes coupon codes, validates eligibility, and calculates discounts.
- `lib/dates.js` — Formats today's date, normalizes date keys, and determines the fiscal year.
- `lib/inventory.js` — Looks up products, checks sellable stock, deducts physical stock, releases reserved units, and summarizes inventory.
- `lib/invoice.js` — Calculates invoice figures and renders printable HTML.
- `lib/ledger.js` — Looks up customers, applies and reverses Khata charges, and records settlements.
- `lib/orders.js` — Adds, retrieves, filters, and cancels orders.
- `lib/pricing.js` — Calculates checkout totals by allocating coupon discounts and applying GST per line.
- `lib/reports.js` — Builds dashboard summaries and compares invoice figures with saved order amounts.
- `lib/store.js` — Reads and writes the JSON database and appends audit entries.
- `lib/tax.js` — Resolves item GST rates and splits GST into CGST and SGST.

## Commands

- Start the app with `node server.js`. The port defaults to `3000` and can be set with `PORT`.
- Run tests with `node --test` from the repo root. The `npm test` script is a placeholder.

## Rules

1. Write characterization tests before changing behaviour.
2. Change only the modules the ticket covers.
3. Use in-memory data in tests. Tests must never read or write `data/db.json`.
4. Add no dependencies.
5. Make the smallest fix that works.

## Current ticket

The invoice total and GST breakdown do not match what the customer was billed. Checkout calculates GST from HSN rates on discounted lines. Invoice rendering recalculates GST from `gstRate` or the default rate and applies coupons separately.

Allowed files are `lib/invoice.js` and, only if truly needed, `lib/tax.js`.
