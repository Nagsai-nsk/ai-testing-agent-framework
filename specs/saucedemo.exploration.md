# Exploration Notes — SauceDemo

Observed live behaviour the tests rely on (re-verify with Playwright MCP
before healing any failure):

- Pages: `/` login, `/inventory.html`, `/inventory-item.html?id=<n>`,
  `/cart.html`, `/checkout-step-one.html`, `/checkout-step-two.html`,
  `/checkout-complete.html`.
- Locators use `data-test` attributes (config: `testIdAttribute: 'data-test'`):
  `username`, `password`, `login-button`, `error`, `inventory-item(-name/-price)`,
  `add-to-cart-<slug>`, `remove-<slug>`, `shopping-cart-link/-badge`,
  `product-sort-container` (az/za/lohi/hilo), `checkout`, `continue-shopping`,
  `firstName`, `lastName`, `postalCode`, `continue`, `cancel`, `finish`,
  `subtotal-label`, `tax-label`, `total-label`, `complete-header`.
- 6 products, $7.99-$49.99. Tax is 8% of subtotal, rounded to cents
  (Backpack + Bike Light: $39.98 + $3.20 = $43.18).
- Personas share password `secret_sauce`; `locked_out_user` is rejected with
  "Epic sadface: Sorry, this user has been locked out."
- Checkout validation order: First Name, then Last Name, then Postal Code.
- Burger menu links are id-based: `#logout_sidebar_link`,
  `#reset_sidebar_link`, `#inventory_sidebar_link`.
