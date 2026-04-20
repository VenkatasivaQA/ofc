import { expect, Page } from '@playwright/test';
import { ENV } from '../config/env';

export class CoursesPage {
  constructor(private page: Page) {}

  async navigateToCourses(): Promise<void> {
    await this.page.goto(`${ENV.baseURL}/courses`);
  }

  async closeFeedbackPopupIfPresent(): Promise<void> {
    const popup = this.page.getByRole('dialog', {
      name: /please share your feedback/i,
    });

    if (await popup.isVisible({ timeout: 3000 }).catch(() => false)) {
      await this.page.getByRole('button', { name: /no thanks/i }).click();
      await expect(popup).toBeHidden();
    }
  }

 async addNovember03To13CourseToCart(): Promise<void> {
  await this.closeFeedbackPopupIfPresent();

  // 1️⃣ Learn More
  await this.page
    .getByRole('button', { name: /learn more/i })
    .first()
    .click();

  // 2️⃣ Explore Learning Options
  await this.page
    .getByRole('button', { name: /explore learning options/i })
    .click();

  // ✅ WAIT #1: Virtual Classroom section is rendered
  await expect(
    this.page.getByRole('button', { name: /virtual classroom/i })
  ).toBeVisible();

  // ✅ WAIT #2: Course Schedules heading is rendered
  await expect(
    this.page.getByRole('heading', { name: /course schedules/i })
  ).toBeVisible();

  // ✅ WAIT #3 (CRITICAL): product cards are loaded by JS
  await this.page.waitForSelector('[id^="product-"]', {
    state: 'visible',
    timeout: 15000,
  });

  // ✅ NOW it is safe to query by date
  const novemberCourse = this.page
    .locator('[id^="product-"]')
    .filter({ hasText: 'Nov 03, 2025 - Nov 13, 2025' });

  await expect(novemberCourse).toHaveCount(1);

  // 4️⃣ Add to Cart (scoped, strict‑safe)
  await novemberCourse
    .getByRole('button', { name: /add to cart/i })
    .click();

  // 5️⃣ Cart
  await this.page.getByRole('link', { name: /cart/i }).click();

  // 6️⃣ Assertion
  await expect(this.page.locator('.cart-item')).toHaveCount(1);
}
}