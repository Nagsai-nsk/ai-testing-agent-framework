import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/saucedemo/LoginPage';
import { InventoryPage } from '../pages/saucedemo/InventoryPage';
import { ProductPage } from '../pages/saucedemo/ProductPage';
import { CartPage } from '../pages/saucedemo/CartPage';
import { CheckoutPage } from '../pages/saucedemo/CheckoutPage';
import { Header } from '../pages/saucedemo/Header';
import { PASSWORD, USERS } from '../data/saucedemo';

interface Fixtures {
  login: LoginPage; inventory: InventoryPage; product: ProductPage;
  cart: CartPage; checkout: CheckoutPage; header: Header;
  loginAs: (username?: string) => Promise<void>;
}

export const test = base.extend<Fixtures>({
  login: async ({ page }, use) => use(new LoginPage(page)),
  inventory: async ({ page }, use) => use(new InventoryPage(page)),
  product: async ({ page }, use) => use(new ProductPage(page)),
  cart: async ({ page }, use) => use(new CartPage(page)),
  checkout: async ({ page }, use) => use(new CheckoutPage(page)),
  header: async ({ page }, use) => use(new Header(page)),
  loginAs: async ({ login, inventory }, use) => {
    await use(async (username = USERS.standard) => {
      await login.goto();
      await login.login(username, PASSWORD);
      await inventory.expectLoaded();
    });
  },
});
export { expect };
