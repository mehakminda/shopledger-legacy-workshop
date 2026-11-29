const assert = require('node:assert/strict');
const test = require('node:test');
const invoice = require('../lib/invoice');
const pricing = require('../lib/pricing');
const config = require('../config');

test('invoice matches checkout GST and total after a capped coupon', () => {
  const items = [
    { id: 1, name: 'Rice', hsn: '1006', price: 800, qty: 2 },
    { id: 2, name: 'Ghee', hsn: '0405', price: 400, qty: 1 }
  ];
  const coupon = 'SAVE10';
  const { subtotal, discount, tax, total } = pricing.computeTotals(items, coupon);
  const order = { items, coupon, subtotal, discount, tax, total };

  assert.deepEqual({ subtotal, discount, tax, total }, {
    subtotal: 2000, discount: 150, tax: 118.4, total: 1968.4
  });

  const figures = invoice.computeInvoiceFigures(order);
  assert.deepEqual(figures.rows.map(({ gstPercent, lineTax }) => [gstPercent, lineTax]), [
    [5, 74], [12, 44.4]
  ]);
  assert.deepEqual(
    { subtotal: figures.subtotal, discount: figures.discount, tax: figures.tax, total: figures.total },
    { subtotal, discount, tax, total }
  );
  assert.equal(figures.cgst, 59.2);
  assert.equal(figures.sgst, 59.2);

  const html = invoice.render(order);
  assert.match(html, /Invoice Total<\/td><td class="r">₹1968\.40/);
  assert.doesNotMatch(html, /Accountant Reconciliation Notice/);

  const originalActive = config.coupons[coupon].active;
  try {
    config.coupons[coupon].active = false;
    assert.deepEqual(invoice.computeInvoiceFigures(order), figures);
  } finally {
    config.coupons[coupon].active = originalActive;
  }
});

test('invoice matches checkout for mixed HSN rates and a capped coupon', () => {
  const items = [
    { id: 1, name: 'Rice', sku: 'RICE', hsn: '1006', price: 500, qty: 2 },
    { id: 2, name: 'Ghee', sku: 'GHEE', hsn: '0405', price: 1000, qty: 1 }
  ];
  const coupon = 'SAVE10';
  const checkout = pricing.computeTotals(items, coupon);
  const { subtotal, discount, tax, total } = checkout;
  const order = { id: 1, items, coupon, subtotal, discount, tax, total };
  const figures = invoice.computeInvoiceFigures(order);

  assert.deepEqual(
    [figures.subtotal, figures.discount, figures.tax, figures.total],
    [2000, 150, 157.25, 2007.25]
  );
  assert.deepEqual(
    figures.rows.map(row => [row.gstPercent, row.lineTax]),
    [[5, 46.25], [12, 111]]
  );
  assert.deepEqual([figures.cgst, figures.sgst], [78.63, 78.62]);
  const html = invoice.render(order);
  assert.match(html, /Invoice Total<\/td><td[^>]*>[^<]*2007\.25/);
  assert.doesNotMatch(html, /Accountant Reconciliation Notice/);
});
