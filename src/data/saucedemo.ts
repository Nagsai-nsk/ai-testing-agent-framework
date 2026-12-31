export const PASSWORD = process.env.SAUCE_PASSWORD ?? 'secret_sauce';
export const USERS = {
  standard: 'standard_user',
  lockedOut: 'locked_out_user',
  problem: 'problem_user',
  performanceGlitch: 'performance_glitch_user',
  error: 'error_user',
  visual: 'visual_user',
} as const;

export interface Product { name: string; slug: string; priceCents: number }
export const PRODUCTS: Product[] = [
  { name: 'Sauce Labs Backpack', slug: 'sauce-labs-backpack', priceCents: 2999 },
  { name: 'Sauce Labs Bike Light', slug: 'sauce-labs-bike-light', priceCents: 999 },
  { name: 'Sauce Labs Bolt T-Shirt', slug: 'sauce-labs-bolt-t-shirt', priceCents: 1599 },
  { name: 'Sauce Labs Fleece Jacket', slug: 'sauce-labs-fleece-jacket', priceCents: 4999 },
  { name: 'Sauce Labs Onesie', slug: 'sauce-labs-onesie', priceCents: 799 },
  { name: 'Test.allTheThings() T-Shirt (Red)', slug: 'test.allthethings()-t-shirt-(red)', priceCents: 1599 },
];
export const CUSTOMER = { firstName: 'Naga', lastName: 'Sai', postalCode: '500001' };
export const ERRORS = {
  lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
  mismatch: 'Epic sadface: Username and password do not match any user in this service',
  usernameRequired: 'Epic sadface: Username is required',
  passwordRequired: 'Epic sadface: Password is required',
  firstNameRequired: 'Error: First Name is required',
  lastNameRequired: 'Error: Last Name is required',
  postalCodeRequired: 'Error: Postal Code is required',
};
