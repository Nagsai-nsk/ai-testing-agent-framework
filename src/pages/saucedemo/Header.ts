import { expect, type Page } from '@playwright/test';

/** Burger menu + cart badge, present on every logged-in screen. */
export class Header {
  constructor(private page: Page) {}
  get cartBadge() { return this.page.getByTestId('shopping-cart-badge'); }
  async expectCartCount(count: number) {
    if (count === 0) await expect(this.cartBadge).toHaveCount(0);
    else await expect(this.cartBadge).toHaveText(String(count));
  }
  async openCart() { await this.page.getByTestId('shopping-cart-link').click(); }
  async openMenu() { await this.page.locator('#react-burger-menu-btn').click(); }
  async logout() { await this.openMenu(); await this.page.locator('#logout_sidebar_link').click(); }
  async resetAppState() { await this.openMenu(); await this.page.locator('#reset_sidebar_link').click(); }
  async allItems() { await this.openMenu(); await this.page.locator('#inventory_sidebar_link').click(); }
}
