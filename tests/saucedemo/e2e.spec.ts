import { test, expect } from '../../src/fixtures/test';
import { CUSTOMER, PRODUCTS } from '../../src/data/saucedemo';

test.describe('SauceDemo end-to-end', () => {
  test('TC-E2E-01 browse, sort, detail, cart, checkout, logout @smoke',
    async ({ loginAs, inventory, product, header, cart, checkout, login, page }) => {
      await loginAs();
      await inventory.sortBy('lohi');
      await inventory.openProduct(PRODUCTS[4]); // Onesie, cheapest
      await product.expectProduct(PRODUCTS[4]);
      await product.addToCart(PRODUCTS[4]);
      await product.backToProducts();
      await inventory.addToCart(PRODUCTS[0]); // Backpack
      await header.expectCartCount(2);
      await header.openCart();
      await cart.expectLoaded();
      await cart.checkout();
      await checkout.fillInfo(CUSTOMER.firstName, CUSTOMER.lastName, CUSTOMER.postalCode);
      await checkout.continue();
      await checkout.expectOverview();
      await checkout.finish();
      await checkout.expectComplete();
      await checkout.backHome();
      await header.logout();
      await expect(login.loginButton).toBeVisible();
      await expect(page).toHaveURL(/\/$/);
    });

  test('TC-E2E-02 menu All Items returns to inventory from cart @regression',
    async ({ loginAs, inventory, header, cart }) => {
      await loginAs();
      await inventory.addToCart(PRODUCTS[1]);
      await header.openCart();
      await cart.expectLoaded();
      await header.allItems();
      await inventory.expectLoaded();
      await header.expectCartCount(1);
    });

  test('TC-E2E-03 footer shows social links @regression', async ({ loginAs, page }) => {
    await loginAs();
    await expect(page.getByTestId('social-x')).toBeVisible();
    await expect(page.getByTestId('social-facebook')).toBeVisible();
    await expect(page.getByTestId('social-linkedin')).toBeVisible();
    await expect(page.getByTestId('footer-copy')).toContainText('Sauce Labs');
  });
});
