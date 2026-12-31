import { expect, type Page } from '@playwright/test';
import { toCents } from '../../utils/money';

export class CheckoutPage {
  constructor(private page: Page) {}
  get error() { return this.page.getByTestId('error'); }
  async expectInfoStep() {
    await expect(this.page).toHaveURL(/checkout-step-one\.html/);
    await expect(this.page.getByTestId('title')).toHaveText('Checkout: Your Information');
  }
  async fillInfo(firstName: string, lastName: string, postalCode: string) {
    await this.page.getByTestId('firstName').fill(firstName);
    await this.page.getByTestId('lastName').fill(lastName);
    await this.page.getByTestId('postalCode').fill(postalCode);
  }
  async continue() { await this.page.getByTestId('continue').click(); }
  async cancel() { await this.page.getByTestId('cancel').click(); }
  async expectError(message: string) { await expect(this.error).toHaveText(message); }
  async expectOverview() {
    await expect(this.page).toHaveURL(/checkout-step-two\.html/);
    await expect(this.page.getByTestId('title')).toHaveText('Checkout: Overview');
  }
  async totals() {
    return {
      subtotal: toCents(await this.page.getByTestId('subtotal-label').innerText()),
      tax: toCents(await this.page.getByTestId('tax-label').innerText()),
      total: toCents(await this.page.getByTestId('total-label').innerText()),
    };
  }
  async finish() { await this.page.getByTestId('finish').click(); }
  async expectComplete() {
    await expect(this.page).toHaveURL(/checkout-complete\.html/);
    await expect(this.page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
  }
  async backHome() { await this.page.getByTestId('back-to-products').click(); }
}
