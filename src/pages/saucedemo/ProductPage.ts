import { expect, type Page } from '@playwright/test';
import type { Product } from '../../data/saucedemo';

export class ProductPage {
  constructor(private page: Page) {}
  async expectProduct(p: Product) {
    await expect(this.page).toHaveURL(/inventory-item\.html/);
    await expect(this.page.getByTestId('inventory-item-name')).toHaveText(p.name);
    await expect(this.page.getByTestId('inventory-item-price'))
      .toHaveText(`$${(p.priceCents / 100).toFixed(2)}`);
  }
  async addToCart(_p?: Product) { await this.page.getByRole('button', { name: 'Add to cart' }).click(); }
  async backToProducts() { await this.page.getByTestId('back-to-products').click(); }
}
