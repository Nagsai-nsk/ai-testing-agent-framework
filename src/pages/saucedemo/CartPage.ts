import { expect, type Page } from '@playwright/test';
import type { Product } from '../../data/saucedemo';

export class CartPage {
  constructor(private page: Page) {}
  get items() { return this.page.getByTestId('inventory-item'); }
  async expectLoaded() {
    await expect(this.page).toHaveURL(/cart\.html/);
    await expect(this.page.getByTestId('title')).toHaveText('Your Cart');
  }
  async itemNames(): Promise<string[]> {
    return this.page.getByTestId('inventory-item-name').allTextContents();
  }
  async remove(p: Product) { await this.page.getByTestId(`remove-${p.slug}`).click(); }
  async continueShopping() { await this.page.getByTestId('continue-shopping').click(); }
  async checkout() { await this.page.getByTestId('checkout').click(); }
}
