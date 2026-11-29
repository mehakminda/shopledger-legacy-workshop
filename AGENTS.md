# ShopLedger

## Stack

- Node.js with CommonJS modules, Express 4, and body-parser 1 for JSON requests.
- Static HTML, CSS, and browser JavaScript in `public/`, served by `server.js`.
- Synchronous JSON persistence in `data/db.json`.

## Module map

- `routes/customers.js` lists Khata accounts and records settlements.
- `routes/orders.js` lists, fetches, places, and cancels orders.
- `routes/products.js` lists products, sellable stock, and active coupons.
- `routes/reports.js` serves dashboard and GST reconciliation reports, pricing previews, and admin export.
- `lib/coupons.js` normalizes coupon codes, validates eligibility, and calculates discounts.
- `lib/dates.js` formats dates, normalizes date keys, and derives fiscal years.
- `lib/inventory.js` finds products, checks sellable stock, deducts physical stock, releases held units, and summarizes inventory.
- `lib/invoice.js` computes invoice figures and renders printable HTML.
- `lib/ledger.js` calculates Khata balances, charges and reverses orders, and records settlements.
- `lib/orders.js` adds, finds, filters, and cancels orders.
- `lib/pricing.js` computes checkout subtotals, discounts, GST, and totals.
- `lib/reports.js` builds dashboard summaries and compares invoice figures with saved order figures.
- `lib/store.js` reads and writes `data/db.json` and appends audit entries.
- `lib/tax.js` resolves item GST rates and splits GST into CGST and SGST.

## Commands

- Start the app with `node server.js` or `npm start`. The default port is 3000 and `PORT` overrides it.
- Run tests with `node --test`. The `npm test` script is a placeholder.

## Rules

1. Write characterization tests before changing behaviour.
2. Change only the modules the ticket is about.
3. Tests must use in-memory data and must never read or write `data/db.json`.
4. Add no dependencies.
5. Make the smallest fix that works.

## Current ticket

The invoice total and GST breakdown do not match what the customer was billed. Checkout applies item GST to discounted amounts, while the invoice calculates GST on undiscounted lines.

Allowed files for the fix are `lib/invoice.js` and `lib/tax.js` only if truly needed.
