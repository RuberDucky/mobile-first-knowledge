import { test, expect } from '@playwright/test';

test.describe('Knowledge Base Application', () => {
    test.beforeEach(async ({ page }) => {
        // Navigate to the application
        await page.goto('/');

        // Wait for the page to load
        await expect(page.getByText('Knowledge Base')).toBeVisible();

        // Wait for entries to load with a longer timeout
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
        // Wait for the page to be fully loaded
        await page.waitForLoadState('networkidle');

        // Look for the Add Entry button (it might be just the Plus icon on mobile)
        const addButton = page
            .locator('button')
            .filter({ hasText: /add entry/i })
            .or(
                page
                    .locator('button')
                    .filter({ has: page.locator('svg') })
                    .first(),
            );

        await expect(addButton).toBeVisible({ timeout: 10000 });
        await addButton.click();

        // Wait for the dialog to open
        await expect(page.getByText('Add Knowledge Entry')).toBeVisible();

        // Fill out the form
        await page
            .getByPlaceholder('Enter title...')
            .fill('Test Knowledge Entry');

        // Handle the category select - be more specific to target the form combobox
        await page.getByRole('combobox', { name: 'Category' }).click();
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

    test('should edit an existing knowledge entry', async ({ page }) => {
        // Wait for entries to load
        await expect(
            page.locator('[data-testid="knowledge-entry"]').first(),
        ).toBeVisible({ timeout: 15000 });

        // Click the dropdown menu on the first entry (three dots button)
        const firstEntry = page
            .locator('[data-testid="knowledge-entry"]')
            .first();
        const moreButton = firstEntry
            .locator('button')
            .filter({ has: page.locator('svg') })
            .last();
        await moreButton.click();

        // Click edit
        await page.getByText('Edit').click();

        // Wait for the edit dialog to open
        await expect(page.getByText('Edit Knowledge Entry')).toBeVisible();

        // Update the title
        const titleInput = page.getByPlaceholder('Enter title...');
        await titleInput.clear();
        await titleInput.fill('Updated Safety Protocol');

        // Submit the form
        await page.getByRole('button', { name: 'Update Entry' }).click();

        // Wait for the dialog to close and check that the entry was updated
        await expect(page.getByText('Edit Knowledge Entry')).not.toBeVisible();
        await expect(page.getByText('Updated Safety Protocol')).toBeVisible();
    });

    test('should delete a knowledge entry', async ({ page }) => {
        // Wait for entries to load
        await expect(
            page.locator('[data-testid="knowledge-entry"]').first(),
        ).toBeVisible({ timeout: 15000 });

        // Get the initial count
        const initialCount = await page
            .locator('[data-testid="knowledge-entry"]')
            .count();

        // Get the title of the first entry for verification
        const firstEntry = page
            .locator('[data-testid="knowledge-entry"]')
            .first();
        const entryTitle = await firstEntry.locator('h3').textContent();

        // Click the dropdown menu on the first entry
        const moreButton = firstEntry
            .locator('button')
            .filter({ has: page.locator('svg') })
            .last();
        await moreButton.click();

        // Set up dialog handler before clicking delete
        page.on('dialog', async (dialog) => {
            expect(dialog.message()).toContain(
                'Are you sure you want to delete',
            );
            await dialog.accept();
        });

        // Click delete
        await page.getByText('Delete').click();

        // Wait for the entry to be removed from the list
        if (entryTitle) {
            await expect(page.getByText(entryTitle)).not.toBeVisible({
                timeout: 10000,
            });
        }

        // Verify the count decreased
        await expect(
            page.locator('[data-testid="knowledge-entry"]'),
        ).toHaveCount(initialCount - 1);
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

        // Check that results are filtered (should be less than or equal to initial count)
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

    test('should filter entries by category', async ({ page }) => {
        // Wait for entries to load
        await expect(
            page.locator('[data-testid="knowledge-entry"]').first(),
        ).toBeVisible({ timeout: 15000 });

        // Get initial count
        const initialCount = await page
            .locator('[data-testid="knowledge-entry"]')
            .count();

        // Click the category filter dropdown - use more specific selector
        const filterSelect = page
            .locator('select, [role="combobox"]')
            .filter({ hasText: 'All' });
        await filterSelect.click();

        // Select Safety category
        await page.getByRole('option', { name: 'Safety' }).click();

        // Wait for filtering
        await page.waitForTimeout(500);

        // Check that results are filtered
        const filteredCount = await page
            .locator('[data-testid="knowledge-entry"]')
            .count();
        expect(filteredCount).toBeLessThanOrEqual(initialCount);

        // Check that safety entries are shown
        await expect(page.getByText('Safety Protocol')).toBeVisible();

        // Reset filter to "All"
        await filterSelect.click();
        await page.getByRole('option', { name: 'All' }).click();

        // Wait for all entries to be visible again
        await page.waitForTimeout(500);
        await expect(
            page.locator('[data-testid="knowledge-entry"]'),
        ).toHaveCount(initialCount);
    });

    test('should add entry with image URL', async ({ page }) => {
        // Wait for the page to be fully loaded
        await page.waitForLoadState('networkidle');

        // Click Add Entry button
        const addButton = page
            .locator('button')
            .filter({ hasText: /add entry/i })
            .or(
                page
                    .locator('button')
                    .filter({ has: page.locator('svg') })
                    .first(),
            );

        await addButton.click();
        await expect(page.getByText('Add Knowledge Entry')).toBeVisible();

        // Fill out the form with image URL
        await page.getByPlaceholder('Enter title...').fill('Entry with Image');
        await page.getByRole('combobox', { name: 'Category' }).click();
        await page.getByRole('option', { name: 'Quality' }).click();
        await page
            .getByPlaceholder('Enter description...')
            .fill('This entry has an image.');

        // Add image URL
        const imageUrl =
            'https://plus.unsplash.com/premium_photo-1663099766524-7b85284c6e9c?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';
        await page
            .getByPlaceholder('https://example.com/image.jpg')
            .fill(imageUrl);

        // Submit the form
        await page.getByRole('button', { name: 'Create Entry' }).click();

        // Verify entry was created
        await expect(page.getByText('Add Knowledge Entry')).not.toBeVisible();
        await expect(page.getByText('Entry with Image')).toBeVisible();
    });
});

test.describe('Mobile Experience', () => {
    test.use({
        viewport: { width: 375, height: 667 }, // iPhone SE size
        hasTouch: true, // Enable touch support
    });

    test('should be responsive on mobile devices', async ({ page }) => {
        await page.goto('/');
        await page.waitForLoadState('networkidle');

        // Check that the header is properly displayed on mobile
        await expect(page.getByText('Knowledge Base')).toBeVisible();

        // Check that the Add Entry button is visible (might be just an icon)
        const addButton = page
            .locator('button')
            .filter({ hasText: /add entry/i })
            .or(
                page
                    .locator('button')
                    .filter({ has: page.locator('svg') })
                    .first(),
            );
        await expect(addButton).toBeVisible();

        // Check that entries are properly displayed in mobile view
        await expect(
            page.locator('[data-testid="knowledge-entry"]').first(),
        ).toBeVisible({ timeout: 15000 });
    });

    test('should handle touch interactions', async ({ page }) => {
        await page.goto('/');
        await page.waitForLoadState('networkidle');

        // Wait for entries to load
        await expect(
            page.locator('[data-testid="knowledge-entry"]').first(),
        ).toBeVisible({ timeout: 15000 });

        // Test touch interaction with dropdown menu
        const firstEntry = page
            .locator('[data-testid="knowledge-entry"]')
            .first();
        const moreButton = firstEntry
            .locator('button')
            .filter({ has: page.locator('svg') })
            .last();

        // Use click instead of tap, but test mobile viewport
        await moreButton.click();

        // Check that the menu opened
        await expect(page.getByText('Edit')).toBeVisible();
    });
});
