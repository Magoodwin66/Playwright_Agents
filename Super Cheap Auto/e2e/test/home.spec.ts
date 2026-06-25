import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/homePage';

test.describe('Super Cheap Auto home page', () => {
  test('should navigate to the Super Cheap Auto home page and verify the title', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await expect(page).toHaveTitle(/Supercheap Auto/i);
  });
});
