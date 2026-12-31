import { test, expect } from '../../src/fixtures/test';
import { PRODUCTS } from '../../src/data/saucedemo';

test.describe('SauceDemo cart', () => {
  test.beforeEach(async ({ loginAs }) => loginAs());

  test('TC-CART-01 cart lists added items @smoke', async ({ inventory, header, cart }) => {
    await inventory.addToCart(PRODUCTS[0]);
    await inventory.addToCart(PRODUCTS[4]);
    await header.openCart();
    await cart.expectLoaded();
    expect((await cart.itemNames()).sort())
      .toEqual([PRODUCTS[0].name, PRODUCTS[4].name].sort());
  });

  test('TC-CART-02 remove item from cart @regression', async ({ inventory, header, cart }) => {
    await inventory.addToCart(PRODUCTS[0]);
    await inventory.addToCart(PRODUCTS[1]);
    await header.openCart();
    await cart.remove(PRODUCTS[0]);
    expect(await cart.itemNames()).toEqual([PRODUCTS[1].name]);
    await header.expectCartCount(1);
  });

  test('TC-CART-03 continue shopping returns to inventory, cart kept @regression',
    async ({ inventory, header, cart }) => {
      await inventory.addToCart(PRODUCTS[2]);
      await header.openCart();
      await cart.continueShopping();
      await inventory.expectLoaded();
      await header.expectCartCount(1);
    });

  test('TC-CART-04 empty cart shows no items @regression', async ({ header, cart }) => {
    await header.openCart();
    await cart.expectLoaded();
    await expect(cart.items).toHaveCount(0);
  });

  test('TC-CART-05 reset app state clears the cart @regression',
    async ({ inventory, header, page }) => {
      await inventory.addToCart(PRODUCTS[0]);
      await header.expectCartCount(1);
      await header.resetAppState();
      await page.reload();
      await header.expectCartCount(0);
    });
});
