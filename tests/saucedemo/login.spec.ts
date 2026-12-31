import { test, expect } from '../../src/fixtures/test';
import { ERRORS, PASSWORD, USERS } from '../../src/data/saucedemo';

test.describe('SauceDemo login', () => {
  test('TC-LOGIN-01 standard user logs in @smoke', async ({ loginAs }) => {
    await loginAs();
  });

  test('TC-LOGIN-02 locked out user is rejected @regression', async ({ login }) => {
    await login.goto();
    await login.login(USERS.lockedOut, PASSWORD);
    await login.expectError(ERRORS.lockedOut);
  });

  test('TC-LOGIN-03 wrong password is rejected @regression', async ({ login }) => {
    await login.goto();
    await login.login(USERS.standard, 'wrong_password');
    await login.expectError(ERRORS.mismatch);
  });

  test('TC-LOGIN-04 unknown user is rejected @regression', async ({ login }) => {
    await login.goto();
    await login.login('no_such_user', PASSWORD);
    await login.expectError(ERRORS.mismatch);
  });

  test('TC-LOGIN-05 empty username shows validation @regression', async ({ login }) => {
    await login.goto();
    await login.login('', PASSWORD);
    await login.expectError(ERRORS.usernameRequired);
  });

  test('TC-LOGIN-06 empty password shows validation @regression', async ({ login }) => {
    await login.goto();
    await login.login(USERS.standard, '');
    await login.expectError(ERRORS.passwordRequired);
  });

  for (const user of [USERS.problem, USERS.error, USERS.visual, USERS.performanceGlitch]) {
    test(`TC-LOGIN-07 persona ${user} can log in @regression`, async ({ loginAs }) => {
      test.slow(user === USERS.performanceGlitch, 'performance_glitch_user is intentionally slow');
      await loginAs(user);
    });
  }

  test('TC-LOGIN-08 protected page redirects to login when logged out @regression', async ({ page, login }) => {
    await page.goto('/inventory.html');
    await expect(login.loginButton).toBeVisible();
    await expect(page).toHaveURL(/\/$/);
  });

  test('TC-LOGIN-09 error can be dismissed and login retried @regression', async ({ login, inventory, page }) => {
    await login.goto();
    await login.login(USERS.standard, 'wrong_password');
    await login.expectError(ERRORS.mismatch);
    await page.getByTestId('error-button').click();
    await expect(login.error).toHaveCount(0);
    await login.login(USERS.standard, PASSWORD);
    await inventory.expectLoaded();
  });
});
