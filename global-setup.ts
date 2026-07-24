import { chromium, FullConfig } from '@playwright/test';

async function globalSetup(config: FullConfig) {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  await page.goto('http://localhost:3000/login');
  await page.locator('[name="email"]').fill('lorena07@gmail.com');
  await page.locator('[name="password"]').fill('12345678');
  await page.locator('button[type="submit"]').click();
  await page.waitForURL('**/dashboard');

  // Salva cookies, localStorage, sessionStorage
  await page.context().storageState({ path: 'playwright/.auth/user.json' });

  await browser.close();
}

export default globalSetup;