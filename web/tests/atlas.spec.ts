import { expect, test, type Page } from '@playwright/test';

async function openAtlas(page: Page, query: string) {
  await page.goto(query);
  if (new URL(page.url()).hostname === 'rawcdn.githack.com') {
    const open = page.getByRole('button', { name: 'Open the page' });
    if (await open.isVisible()) await open.click();
  }
}

test('changes a governance layer and follows ruler evidence', async ({ page }) => {
  const pageErrors: Error[] = [];
  page.on('pageerror', (error) => pageErrors.push(error));
  await openAtlas(page, '?year=2025&area=m49-250');
  await expect(page.getByRole('heading', { name: 'How the world was governed' })).toBeVisible();
  await expect(page.locator('[data-map-ready="true"]')).toBeVisible();
  await expect(page.getByText('mapped areas with a score')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'France', exact: true })).toBeVisible();
  await expect(page.locator('.indicator')).toHaveText(/Electoral democracy0\.\d{2}/);
  await page.getByLabel('Map layer').selectOption('liberties');
  await expect(page.locator('.indicator')).toHaveText(/Civil liberties0\.\d{2}/);
  await expect(page).toHaveURL(/layer=liberties/);
  await page.getByText('Emmanuel Macron', { exact: true }).click();
  await expect(page.locator('details[open] .authority-evidence a').first()).toHaveAttribute('href', /^https:\/\//);
  expect(pageErrors).toEqual([]);
});

test('scrubs to the early years and keeps evidence gaps visible', async ({ page }) => {
  await openAtlas(page, '?year=2025');
  await page.getByRole('slider', { name: 'Map year' }).focus();
  await page.keyboard.press('Home');
  await expect(page.getByLabel('Enter year')).toHaveValue('1526');
  await expect(page.getByText('Dated polygons unavailable')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Previous year' })).toBeDisabled();
  await page.getByLabel('Enter year').fill('1530');
  await page.getByLabel('Enter year').press('Enter');
  await expect(page.getByText('François Ier', { exact: true })).toBeVisible();
  await expect(page.locator('.indicator')).toContainText('No data');
  await page.getByRole('button', { name: 'Next year' }).click();
  await expect(page.getByRole('slider')).toHaveValue('1531');
  await page.getByLabel('Explore a territory').selectOption('m49-484');
  await expect(page.getByRole('heading', { name: 'Mexico', exact: true })).toBeVisible();
  await expect(page).toHaveURL(/area=m49-484/);
});

test('handles concurrent authorities, attribution and a narrow viewport', async ({ page }) => {
  await openAtlas(page, '?year=1974&layer=territories&area=m49-196');
  await expect(page.locator('[data-map-ready="true"]')).toBeVisible();
  await expect(page.getByText('Boundaries on 1 January')).toBeVisible();
  await page.getByRole('button', { name: /Show all .* records/ }).click();
  await expect(page.getByText('Nikos Sampson', { exact: true })).toBeVisible();
  await expect(page.getByText('Rauf Raif Denktaş', { exact: true }).first()).toBeVisible();
  await page.getByRole('button', { name: 'Inspect Brunei on the map' }).click();
  await expect(page.getByRole('heading', { name: 'Brunei Darussalam', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Sources & methodology' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('link', { name: 'CShapes 2.0' })).toBeVisible();
  await page.getByRole('button', { name: 'Close', exact: true }).click();
  await expect(page.getByRole('dialog')).not.toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});
