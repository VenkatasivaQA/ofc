import { expect } from '@playwright/test';
import { ENV } from '../config/env';
import { CREDENTIALS } from '../config/credentials';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

  /**
   * Navigate to application and open login page
   */
  async navigateToLogin(): Promise<void> {
    await this.page.goto(ENV.baseURL);

    // Handle blocking modal if present
    const modal = this.page.locator('#salarySurveyModal');
    if (await modal.isVisible({ timeout: 3000 }).catch(() => false)) {
      await this.page.getByRole('button', { name: /close/i }).click();
      await expect(modal).toBeHidden();
    }

    // Click Login
    await this.page.click('text=Login');

    // Wait for login page
    await this.page.waitForURL(/login/i);
  }

  /**
   * Perform login using centralized credentials
   */
  async login(): Promise<void> {
    await this.page.locator('#username').fill(CREDENTIALS.username);
    await this.page.locator('#password').fill(CREDENTIALS.password);
    await this.page.locator('button[type="submit"]').click();

    // ✅ Stable post-login assertions (WorldatWork)
    await expect(
      this.page.getByRole('button', { name: /go to my profile/i })
    ).toBeVisible({ timeout: 15000 });

    await expect(
      this.page.getByRole('heading', { name: /thank you for being a member/i })
    ).toBeVisible();
  }
}
