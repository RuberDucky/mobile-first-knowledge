import { test, expect } from '@playwright/test';

test.describe('Knowledge Base Application - Basic Tests', () => {
    test.beforeEach(async ({ page }) => {
        // Navigate to the application
        await page.goto('/');

        // Wait for the page to load
        await expect(page.getByText('Knowledge Base')).toBeVisible();

        // Wait for entries to load
        await page.waitForLoadState('networkidle');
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

        // Check that the first entry displays correctly
        const firstEntry = page
            .locator('[data-testid="knowledge-entry"]')
            .first();
        await expect(firstEntry.locator('h3')).toContainText('Safety Protocol');
    });

    test('should add a new knowledge entry', async ({ page }) => {
        // Find and click the Add Entry button
        const addButton = page
            .getByRole('button')
            .filter({ hasText: /add entry/i });
        await expect(addButton).toBeVisible({ timeout: 10000 });
        await addButton.click();

        // Wait for the dialog to open
        await expect(page.getByText('Add Knowledge Entry')).toBeVisible();

        // Fill out the form
        await page
            .getByPlaceholder('Enter title...')
            .fill('Test Knowledge Entry');

        // Select category by targeting the specific form field
        await page.getByText('Select a category').click();
        await page.getByRole('option', { name: 'Safety' }).click();

        await page
            .getByPlaceholder('Enter description...')
            .fill('This is a test knowledge entry for Playwright testing.');

        // Submit the form
        await page.getByRole('button', { name: 'Create Entry' }).click();

        // Wait for the dialog to close and check that the new entry appears
        await expect(page.getByText('Add Knowledge Entry')).not.toBeVisible();
        await expect(page.getByText('Test Knowledge Entry')).toBeVisible();
    });

    test('should search for knowledge entries', async ({ page }) => {
        // Wait for entries to load
        await expect(
            page.locator('[data-testid="knowledge-entry"]').first(),
        ).toBeVisible({ timeout: 15000 });

        // Get initial count
        const initialCount = await page
            .locator('[data-testid="knowledge-entry"]')
            .count();

        // Search for "safety"
        await page.getByPlaceholder('Search entries...').fill('safety');

        // Wait for search results
        await page.waitForTimeout(500);

        // Check that results are filtered
        const filteredCount = await page
            .locator('[data-testid="knowledge-entry"]')
            .count();
        expect(filteredCount).toBeLessThanOrEqual(initialCount);

        // Check that safety-related entries are shown
        await expect(page.getByText('Safety Protocol')).toBeVisible();

        // Clear the search
        await page.getByPlaceholder('Search entries...').clear();

        // Wait for all entries to be visible again
        await page.waitForTimeout(500);
        await expect(
            page.locator('[data-testid="knowledge-entry"]'),
        ).toHaveCount(initialCount);
    });

    test('should add entry with image URL', async ({ page }) => {
        // Click Add Entry button
        const addButton = page
            .getByRole('button')
            .filter({ hasText: /add entry/i });
        await addButton.click();
        await expect(page.getByText('Add Knowledge Entry')).toBeVisible();

        // Fill out the form with image URL
        await page.getByPlaceholder('Enter title...').fill('Entry with Image');
        await page.getByText('Select a category').click();
        await page.getByRole('option', { name: 'Quality' }).click();
        await page
            .getByPlaceholder('Enter description...')
            .fill('This entry has an image.');

        // Add image URL
        const imageUrl =
            'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop';
        await page
            .getByPlaceholder('https://example.com/image.jpg')
            .fill(imageUrl);

        // Submit the form
        await page.getByRole('button', { name: 'Create Entry' }).click();

        // Verify entry was created
        await expect(page.getByText('Add Knowledge Entry')).not.toBeVisible();
        await expect(page.getByText('Entry with Image')).toBeVisible();
    });

    test('should be responsive on mobile devices', async ({ page }) => {
        // Set mobile viewport
        await page.setViewportSize({ width: 375, height: 667 });

        // Check that the header is properly displayed on mobile
        await expect(page.getByText('Knowledge Base')).toBeVisible();

        // Check that the Add Entry button is visible
        const addButton = page
            .getByRole('button')
            .filter({ hasText: /add entry/i });
        await expect(addButton).toBeVisible();

        // Check that entries are properly displayed in mobile view
        await expect(
            page.locator('[data-testid="knowledge-entry"]').first(),
        ).toBeVisible({ timeout: 15000 });
    });
});
