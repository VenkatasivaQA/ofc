import { test } from '@playwright/test';
import { BrowserContextHelper } from '../../helpers/browserContext';
import { ENV } from '../../config/env';
import { DashboardPage } from '../../pages/DashboardPage';

test('Dashboard is accessible for logged-in user', async () => {
  const context = await BrowserContextHelper.getLoggedInContext();
  const page = await context.newPage();

  // ✅ Navigate to a valid logged-in landing page
  await page.goto(ENV.baseURL);

  const dashboardPage = new DashboardPage(page);

  // ✅ Locator-based assertion (auto-wait)
  await dashboardPage.assertLoaded();
});