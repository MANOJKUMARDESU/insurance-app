// import { test, expect } from '@playwright/test';

// test('has title', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Expect a title "to contain" a substring.
//   await expect(page).toHaveTitle(/Playwright/);
// });

// test('get started link', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Click the get started link.
//   await page.getByRole('link', { name: 'Get started' }).click();

//   // Expects page to have a heading with the name of Installation.
//   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// });

import { test, expect } from '@playwright/test';

const baseUrl = 'http://localhost:4200';

test.describe('E2E Login and Navbar Tests - Working Cases', () => {

  // Customer login success
  test('Customer login should show customer navbar links', async ({ page }) => {
    await page.goto(`${baseUrl}/login`);

    await page.fill('input[type="email"]', 'user@gmail.com');
    await page.fill('input[type="password"]', '1234');
    await page.click('button:has-text("Login")');

    await expect(page).toHaveURL(/.*customer/);

    // Navbar links
    await expect(page.locator('a:has-text("Dashboard")')).toBeVisible();
    await expect(page.locator('a:has-text("My Policies")')).toBeVisible();
    await expect(page.locator('a:has-text("My Claims")')).toBeVisible();
    await expect(page.locator('a:has-text("Payments")')).toBeVisible();

    // Logout
    await page.click('a:has-text("Logout")');
    await expect(page).toHaveURL(/.*login/);
  });

  // Agent login success
  test('Agent login should show agent navbar links', async ({ page }) => {
    await page.goto(`${baseUrl}/login`);

    await page.fill('input[type="email"]', 'agent@gmail.com');
    await page.fill('input[type="password"]', '1234');
    await page.click('button:has-text("Login")');

    await expect(page).toHaveURL(/.*agent/);

    // Navbar links
    await expect(page.locator('a:has-text("Dashboard")')).toBeVisible();
    await expect(page.locator('a:has-text("Approve claims")')).toBeVisible();
    await expect(page.locator('a:has-text("About")')).toBeVisible();
    await expect(page.locator('a:has-text("Contact")')).toBeVisible();

    // Logout
    await page.click('a:has-text("Logout")');
    await expect(page).toHaveURL(/.*login/);
  });



  // Customer role restriction check
  test('Customer cannot see agent/admin links', async ({ page }) => {
    await page.goto(`${baseUrl}/login`);
    await page.fill('input[type="email"]', 'user@gmail.com');
    await page.fill('input[type="password"]', '1234');
    await page.click('button:has-text("Login")');

    await expect(page.locator('a:has-text("Approve claims")')).not.toBeVisible();
    await expect(page.locator('a:has-text("Purchased Policies")')).not.toBeVisible();
    await expect(page.locator('a:has-text("My Policies")')).toBeVisible();

    // Logout
    await page.click('a:has-text("Logout")');
  });

});



