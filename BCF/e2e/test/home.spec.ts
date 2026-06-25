import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/homePage';

test.describe('BCF home page', () => {
  test('should navigate to the BCF home page and verify the title', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await expect(page).toHaveTitle(/BCF|Boating Camping Fishing/i);
  });
});
