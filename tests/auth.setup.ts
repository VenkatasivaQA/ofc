import { test } from '@playwright/test';
import { BrowserContextHelper } from '../helpers/browserContext';
import { LoginPage } from '../pages/LoginPage';
import { CREDENTIALS } from '../config/credentials';
import { ENV } from '../config/env';

test('authenticate and save state', async () => {
  const context = await BrowserContextHelper.getNonLoggedInContext();
  const page = await context.newPage();

  await page.goto(ENV.baseURL);

 const loginPage = new LoginPage(page);
await loginPage.navigateToLogin();
await loginPage.login();

await context.storageState({ path: 'storage/auth.json' });
});
