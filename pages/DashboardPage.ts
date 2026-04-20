import { expect, Page } from '@playwright/test';

export class DashboardPage {
  constructor(private page: Page) {}

  async assertLoaded(): Promise<void> {
    await expect(
      this.page.getByRole('heading', { name: /thank you for being a member/i })
    ).toBeVisible();
  }
}