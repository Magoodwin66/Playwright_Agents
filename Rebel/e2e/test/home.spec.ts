import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/homePage';

test.describe('Rebel home page', () => {
  test('should navigate to the Rebel home page and verify the title', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await expect(page).toHaveTitle(/Rebel/i);
  });
});
