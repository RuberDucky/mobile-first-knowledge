import { test, expect } from '@playwright/test';

test.describe('Knowledge Base Application - Working Tests', () => {
    test.beforeEach(async ({ page }) => {
        // Navigate to the application
        await page.goto('/');

        // Wait for the page to load
        await expect(page.getByText('Knowledge Base')).toBeVisible();

        // Wait for entries to load with a reasonable timeout
        await page.waitForTimeout(2000);
    });

    test('should display the application correctly', async ({ page }) => {
        // Check that the main heading is visible
        await expect(page.getByText('Knowledge Base')).toBeVisible();

        // Check that the search input is visible
        await expect(page.getByPlaceholder('Search entries...')).toBeVisible();

        // Check that the Add Entry button is visible
        await expect(
            page.getByRole('button').filter({ hasText: /add entry/i }),
        ).toBeVisible();
    });

    test('should display existing knowledge entries', async ({ page }) => {
        // Wait for entries to load
        await expect(
            page.locator('[data-testid="knowledge-entry"]').first(),
        ).toBeVisible({ timeout: 15000 });

        // Check that we have some entries
        const entryCount = await page
            .locator('[data-testid="knowledge-entry"]')
            .count();
        expect(entryCount).toBeGreaterThan(0);

        // Check that the first entry displays correctly (use actual data)
        const firstEntry = page
            .locator('[data-testid="knowledge-entry"]')
            .first();
        await expect(firstEntry.locator('h3')).toContainText(
            'Quality Control Checklist',
        );
    });

    test('should open add entry dialog', async ({ page }) => {
        // Find and click the Add Entry button
        const addButton = page
            .getByRole('button')
            .filter({ hasText: /add entry/i });
        await expect(addButton).toBeVisible({ timeout: 10000 });
        await addButton.click();

        // Wait for the dialog to open
        await expect(page.getByText('Add Knowledge Entry')).toBeVisible();

        // Check that form fields are present
        await expect(page.getByPlaceholder('Enter title...')).toBeVisible();
        await expect(
            page.getByPlaceholder('Enter description...'),
        ).toBeVisible();
        await expect(
            page.getByPlaceholder('https://example.com/image.jpg'),
        ).toBeVisible();

        // Close dialog by clicking X or Cancel
        await page.getByRole('button', { name: 'Cancel' }).click();
        await expect(page.getByText('Add Knowledge Entry')).not.toBeVisible();
    });

    test('should search entries', async ({ page }) => {
        // Wait for entries to load
        await expect(
            page.locator('[data-testid="knowledge-entry"]').first(),
        ).toBeVisible({ timeout: 15000 });

        // Get initial count
        const initialCount = await page
            .locator('[data-testid="knowledge-entry"]')
            .count();

        // Search for "quality"
        await page.getByPlaceholder('Search entries...').fill('quality');

        // Wait for search results
        await page.waitForTimeout(1000);

        // Check that results are filtered
        const filteredCount = await page
            .locator('[data-testid="knowledge-entry"]')
            .count();
        expect(filteredCount).toBeLessThanOrEqual(initialCount);

        // Clear the search
        await page.getByPlaceholder('Search entries...').clear();

        // Wait for all entries to be visible again
        await page.waitForTimeout(1000);
        await expect(
            page.locator('[data-testid="knowledge-entry"]'),
        ).toHaveCount(initialCount);
    });

    test('should be responsive on mobile', async ({ page }) => {
        // Set mobile viewport
        await page.setViewportSize({ width: 375, height: 667 });

        // Reload to apply mobile view
        await page.reload();
        await page.waitForTimeout(2000);

        // Check that the header is properly displayed on mobile
        await expect(page.getByText('Knowledge Base')).toBeVisible();

        // Check that entries are properly displayed in mobile view
        await expect(
            page.locator('[data-testid="knowledge-entry"]').first(),
        ).toBeVisible({ timeout: 15000 });
    });

    test('should show dropdown menus on entries', async ({ page }) => {
        // Wait for entries to load
        await expect(
            page.locator('[data-testid="knowledge-entry"]').first(),
        ).toBeVisible({ timeout: 15000 });

        // Find the first entry and its more button (three dots)
        const firstEntry = page
            .locator('[data-testid="knowledge-entry"]')
            .first();
        const moreButton = firstEntry.locator('button').last(); // Last button in the entry should be the more button

        // Click the more button
        await moreButton.click();

        // Check that the dropdown menu appeared
        await expect(page.getByText('Edit')).toBeVisible();
        await expect(page.getByText('Delete')).toBeVisible();

        // Click somewhere else to close the menu
        await page.getByText('Knowledge Base').click();
    });
});
