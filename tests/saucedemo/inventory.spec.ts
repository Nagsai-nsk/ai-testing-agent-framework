import { test, expect } from '../../src/fixtures/test';
import { PRODUCTS } from '../../src/data/saucedemo';

test.describe('SauceDemo inventory', () => {
  test.beforeEach(async ({ loginAs }) => loginAs());

  test('TC-INV-01 lists all 6 products with prices @smoke', async ({ inventory }) => {
    await expect(inventory.items).toHaveCount(6);
    expect((await inventory.productNames()).sort())
      .toEqual(PRODUCTS.map(p => p.name).sort());
    expect((await inventory.productPricesCents()).sort((a, b) => a - b))
      .toEqual(PRODUCTS.map(p => p.priceCents).sort((a, b) => a - b));
  });

  test('TC-INV-02 sort name A to Z and Z to A @regression', async ({ inventory }) => {
    await inventory.sortBy('az');
    const az = await inventory.productNames();
    expect(az).toEqual([...az].sort());
    await inventory.sortBy('za');
    expect(await inventory.productNames()).toEqual([...az].reverse());
  });

  test('TC-INV-03 sort price low-high and high-low @regression', async ({ inventory }) => {
    await inventory.sortBy('lohi');
    const lohi = await inventory.productPricesCents();
    expect(lohi).toEqual([...lohi].sort((a, b) => a - b));
    await inventory.sortBy('hilo');
    expect(await inventory.productPricesCents()).toEqual([...lohi].reverse());
  });

  test('TC-INV-04 add and remove updates cart badge @smoke', async ({ inventory, header }) => {
    await header.expectCartCount(0);
    await inventory.addToCart(PRODUCTS[0]);
    await header.expectCartCount(1);
    await inventory.addToCart(PRODUCTS[1]);
    await header.expectCartCount(2);
    await inventory.removeFromCart(PRODUCTS[0]);
    await header.expectCartCount(1);
    await inventory.removeFromCart(PRODUCTS[1]);
    await header.expectCartCount(0);
  });

  test('TC-INV-05 product detail shows name, price and adds to cart @regression',
    async ({ inventory, product, header }) => {
      await inventory.openProduct(PRODUCTS[3]); // Fleece Jacket
      await product.expectProduct(PRODUCTS[3]);
      await product.addToCart(PRODUCTS[3]);
      await header.expectCartCount(1);
      await product.backToProducts();
      await inventory.expectLoaded();
    });
});
