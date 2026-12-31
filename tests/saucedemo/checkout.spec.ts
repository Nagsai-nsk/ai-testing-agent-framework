import { test, expect } from '../../src/fixtures/test';
import { CUSTOMER, ERRORS, PRODUCTS } from '../../src/data/saucedemo';
import { taxCents } from '../../src/utils/money';

async function toCheckout({ inventory, header, cart, checkout }: any, indexes = [0, 1]) {
  for (const i of indexes) await inventory.addToCart(PRODUCTS[i]);
  await header.openCart();
  await cart.checkout();
  await checkout.expectInfoStep();
}

test.describe('SauceDemo checkout', () => {
  test.beforeEach(async ({ loginAs }) => loginAs());

  test('TC-CHK-01 full purchase with correct totals @smoke',
    async ({ inventory, header, cart, checkout }) => {
      await toCheckout({ inventory, header, cart, checkout });
      await checkout.fillInfo(CUSTOMER.firstName, CUSTOMER.lastName, CUSTOMER.postalCode);
      await checkout.continue();
      await checkout.expectOverview();
      const subtotal = PRODUCTS[0].priceCents + PRODUCTS[1].priceCents; // 3998
      const totals = await checkout.totals();
      expect(totals.subtotal).toBe(subtotal);
      expect(totals.tax).toBe(taxCents(subtotal)); // 8% -> 320
      expect(totals.total).toBe(subtotal + totals.tax);
      await checkout.finish();
      await checkout.expectComplete();
      await header.expectCartCount(0);
      await checkout.backHome();
      await inventory.expectLoaded();
    });

  test('TC-CHK-02 empty form validates first name @regression',
    async ({ inventory, header, cart, checkout }) => {
      await toCheckout({ inventory, header, cart, checkout }, [0]);
      await checkout.continue();
      await checkout.expectError(ERRORS.firstNameRequired);
    });

  test('TC-CHK-03 missing last name and postal code validate in order @regression',
    async ({ inventory, header, cart, checkout }) => {
      await toCheckout({ inventory, header, cart, checkout }, [0]);
      await checkout.fillInfo(CUSTOMER.firstName, '', '');
      await checkout.continue();
      await checkout.expectError(ERRORS.lastNameRequired);
      await checkout.fillInfo(CUSTOMER.firstName, CUSTOMER.lastName, '');
      await checkout.continue();
      await checkout.expectError(ERRORS.postalCodeRequired);
    });

  test('TC-CHK-04 cancel from info step returns to cart @regression',
    async ({ inventory, header, cart, checkout }) => {
      await toCheckout({ inventory, header, cart, checkout }, [0]);
      await checkout.cancel();
      await cart.expectLoaded();
      expect(await cart.itemNames()).toEqual([PRODUCTS[0].name]);
    });

  test('TC-CHK-05 cancel from overview returns to inventory @regression',
    async ({ inventory, header, cart, checkout }) => {
      await toCheckout({ inventory, header, cart, checkout }, [0]);
      await checkout.fillInfo(CUSTOMER.firstName, CUSTOMER.lastName, CUSTOMER.postalCode);
      await checkout.continue();
      await checkout.expectOverview();
      await checkout.cancel();
      await inventory.expectLoaded();
      await header.expectCartCount(1); // not purchased yet
    });

  test('TC-CHK-06 buying every product totals correctly @regression',
    async ({ inventory, header, cart, checkout }) => {
      await toCheckout({ inventory, header, cart, checkout }, [0, 1, 2, 3, 4, 5]);
      await checkout.fillInfo(CUSTOMER.firstName, CUSTOMER.lastName, CUSTOMER.postalCode);
      await checkout.continue();
      const subtotal = PRODUCTS.reduce((s, p) => s + p.priceCents, 0);
      const totals = await checkout.totals();
      expect(totals).toEqual({ subtotal, tax: taxCents(subtotal), total: subtotal + taxCents(subtotal) });
      await checkout.finish();
      await checkout.expectComplete();
    });
});
