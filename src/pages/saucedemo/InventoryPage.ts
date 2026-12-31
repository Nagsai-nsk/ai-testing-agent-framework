import { expect, type Page } from '@playwright/test';
import type { Product } from '../../data/saucedemo';

export class InventoryPage {
  constructor(private page: Page) {}
  get items() { return this.page.getByTestId('inventory-item'); }
  get names() { return this.page.getByTestId('inventory-item-name'); }
  get prices() { return this.page.getByTestId('inventory-item-price'); }
  get title() { return this.page.getByTestId('title'); }
  async expectLoaded() {
    await expect(this.page).toHaveURL(/inventory\.html/);
    await expect(this.title).toHaveText('Products');
  }
  async productNames(): Promise<string[]> { return this.names.allTextContents(); }
  async productPricesCents(): Promise<number[]> {
    const texts = await this.prices.allTextContents();
    return texts.map(t => Math.round(parseFloat(t.replace('$', '')) * 100));
  }
  async sortBy(value: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.page.getByTestId('product-sort-container').selectOption(value);
  }
  async addToCart(p: Product) { await this.page.getByTestId(`add-to-cart-${p.slug}`).click(); }
  async removeFromCart(p: Product) { await this.page.getByTestId(`remove-${p.slug}`).click(); }
  async openProduct(p: Product) { await this.names.filter({ hasText: p.name }).click(); }
}
