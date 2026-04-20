import { test } from '@playwright/test';
import { BrowserContextHelper } from '../../helpers/browserContext';
import { CoursesPage } from '../../pages/CoursesPage';

test('Non-logged-in user can add Nov 03–13 course to cart', async () => {
  const context = await BrowserContextHelper.getNonLoggedInContext();
  const page = await context.newPage();

  const coursesPage = new CoursesPage(page);

  await coursesPage.navigateToCourses();
  await coursesPage.addNovember03To13CourseToCart();
});