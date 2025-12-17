import { test, expect } from '@playwright/test';
import path from 'path';

test.describe('BubbleTree Seed', () => {
  test('seed', async ({ page }) => {
    // Navigate to the minimal BubbleTree demo
    const demoPath = path.join(__dirname, 'demos', 'minimal', 'index.html');
    await page.goto(`file://${demoPath}`);

    // Wait for the BubbleTree container to be present
    await expect(page.locator('.bubbletree')).toBeVisible();

    // Wait for BubbleTree to initialize (SVG elements should be rendered)
    await expect(page.locator('.bubbletree svg')).toBeVisible({ timeout: 10000 });

    // Verify basic BubbleTree structure is rendered
    const circles = page.locator('.bubbletree svg circle');
    await expect(circles).toHaveCount(4, { timeout: 5000 }); // Root + 3 children

    console.log('BubbleTree demo loaded successfully');
  });
});
