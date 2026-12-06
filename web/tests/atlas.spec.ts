import { expect, test, type Page } from '@playwright/test';

async function openAtlas(page: Page, query = '?') {
  await page.goto(query);
  if (new URL(page.url()).hostname === 'rawcdn.githack.com') {
    const open = page.getByRole('button', { name: 'Open the page' });
    if (await open.isVisible()) await open.click();
  }
}

async function changeLayer(page: Page, label: string, value: string) {
  const menu = page.getByLabel('Map layer', { exact: true });
  if (await menu.isVisible()) await menu.selectOption(value);
  else {
    const button = page.getByRole('button', { name: label, exact: true });
    if (!await button.isVisible()) await page.locator('.optional-layers summary').click();
    await button.click();
  }
}

const yearField = (page: Page) => page.getByLabel('Enter year');
const evidence = (page: Page) => page.getByRole('complementary', { name: 'Territory evidence' });

test('fills the viewport and shows sourced blue, white and red alignment', async ({ page }) => {
  const pageErrors: Error[] = [];
  page.on('pageerror', (error) => pageErrors.push(error));
  await openAtlas(page, '?layer=alignment');
  const map = page.locator('[data-map-ready="true"]');
  await expect(map).toBeVisible();
  expect(await map.evaluate((element) => element.clientHeight / window.innerHeight)).toBeGreaterThanOrEqual(0.99);
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(0);
  await expect(page.locator('.place-pin')).toHaveCount(0);
  await expect(page.locator('.legend')).toHaveText(/LeftCenterRightUnknown.*classified areas/);
  await expect(yearField(page)).toHaveValue('2023');
  const territory = page.getByLabel('Explore a territory');
  for (const [id, category, party] of [
    ['m49-036', 'Left', 'Australian Labor Party'],
    ['m49-250', 'Center', 'Renaissance'],
    ['m49-826', 'Right', 'Conservatives'],
  ]) {
    await territory.selectOption(id);
    await expect(evidence(page).locator('.indicator')).toContainText(category);
    await expect(evidence(page).locator('.indicator')).toContainText(party);
  }
  await yearField(page).fill('2026');
  await yearField(page).press('Enter');
  await expect(evidence(page).locator('.indicator')).toContainText('Unknown');
  await page.getByRole('button', { name: 'Latest coverage' }).click();
  await expect(yearField(page)).toHaveValue('2023');
  await page.getByRole('button', { name: 'Close territory evidence' }).click();
  await expect(evidence(page)).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  expect(pageErrors).toEqual([]);
});

test('shows Napoleon at peak extent and the restoration after his fall', async ({ page }) => {
  await openAtlas(page);
  await expect(page.locator('[data-map-ready="true"]')).toBeVisible();
  await changeLayer(page, 'Territories & rulers', 'territories');
  await page.getByRole('button', { name: 'Napoleonic France', exact: true }).click();
  await expect(yearField(page)).toHaveValue('1804');
  await page.getByRole('button', { name: '1812', exact: true }).click();
  await expect(page.locator('.legend')).toContainText('Historical snapshot · 1812');
  await expect(evidence(page).locator('.snapshot-evidence')).toContainText('Napoleon I');
  await expect(evidence(page).getByRole('link', { name: 'Corroborating source' })).toHaveAttribute('href', /commons\.wikimedia\.org/);
  await page.getByRole('button', { name: '1815', exact: true }).click();
  await expect(evidence(page).locator('.snapshot-evidence')).toContainText('Louis XVIII');
  await expect(page).toHaveURL(/episode=napoleonic-france/);
});

test('separates direct territory from Nazi occupation and shows the end of the episode', async ({ page }) => {
  await openAtlas(page, '?year=1942&layer=territories&area=m49-276&episode=nazi-germany');
  await expect(page.locator('[data-map-ready="true"]')).toBeVisible();
  await expect(page.locator('.legend')).toContainText('Military occupation');
  await expect(evidence(page).locator('.snapshot-evidence')).toContainText('Adolf Hitler');
  await expect(evidence(page).locator('.snapshot-evidence article')).toHaveCount(2);
  await page.getByRole('button', { name: '1944', exact: true }).click();
  await expect(page.locator('.legend')).toContainText('Historical snapshot · 1944');
  await page.getByRole('button', { name: '1945', exact: true }).click();
  await expect(page.locator('.legend')).toContainText('German surrender · 1945');
  await expect(evidence(page).locator('.snapshot-evidence')).toHaveCount(0);
  await expect(evidence(page).getByRole('link', { name: 'USHMM chronology' })).toBeVisible();
});

test('keeps existing indicators, early ruler evidence, and sources accessible', async ({ page }) => {
  await openAtlas(page, '?year=2025&layer=democracy&area=m49-250');
  await expect(page.locator('[data-map-ready="true"]')).toBeVisible();
  await expect(evidence(page).locator('.indicator')).toHaveText(/Electoral democracy0\.\d{2}/);
  await changeLayer(page, 'Civil liberties', 'liberties');
  await expect(evidence(page).locator('.indicator')).toHaveText(/Civil liberties0\.\d{2}/);
  const slider = page.getByRole('slider', { name: 'Map year' });
  await slider.focus();
  await page.keyboard.press('Home');
  await expect(yearField(page)).toHaveValue('1526');
  await expect(page.locator('.legend')).toContainText('Dated polygons unavailable');
  await expect(page.getByRole('button', { name: 'Previous year' })).toBeDisabled();
  await yearField(page).fill('1530');
  await yearField(page).press('Enter');
  await evidence(page).getByText('François Ier', { exact: true }).click();
  await expect(evidence(page).locator('details[open] .authority-evidence a').first()).toHaveAttribute('href', /^https:\/\//);
  await page.getByRole('button', { name: 'Sources & methodology' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.getByRole('link', { name: 'CShapes 2.0' })).toBeVisible();
  await page.getByRole('button', { name: 'Close', exact: true }).click();
  await expect(page.getByRole('dialog')).not.toBeVisible();
});


test('opens on economic left–right and plots a separately sourced authority axis', async ({ page }) => {
  await openAtlas(page);
  await expect(page.locator('[data-map-ready="true"]')).toBeVisible();
  await expect(page.locator('.legend')).toContainText('Left −1');
  await expect(page.locator('.legend')).toContainText('Right +1');
  await expect(yearField(page)).toHaveValue('2020');
  await page.getByLabel('Explore a territory').selectOption('m49-032');
  await expect(evidence(page).getByRole('img', { name: /Compass point/ })).toBeVisible();
  await expect(evidence(page).getByRole('link', { name: /Global Leader Ideology/ })).toHaveAttribute('href', /RTLDXF/);
  await changeLayer(page, 'Liberty–authority', 'authority');
  await expect(page.locator('.legend')).toContainText('Liberty −1');
  await expect(page.locator('.legend')).toContainText('Authority +1');
  await evidence(page).getByText('Liberty–authority evidence', { exact: true }).click();
  await expect(evidence(page).getByText(/Reported uncertainty/)).toBeVisible();
  await page.getByRole('slider', { name: 'Map year' }).focus();
  await page.keyboard.press('Home');
  await expect(yearField(page)).toHaveValue('1800');
  await expect(evidence(page).locator('.compass-numbers strong')).toHaveText([/^≈/, /^(≈)?[+−-]?\d+\.\d+$/]);
  await expect(evidence(page).getByRole('img', { name: /Compass point/ })).toBeVisible();
});

test('traces contrasting Argentine government programmes and election-time party positions', async ({ page }) => {
  await openAtlas(page, '?year=2014&layer=economic&area=m49-032');
  await expect(evidence(page).locator('.compass-numbers strong').first()).toHaveText('-0.75');
  await expect(evidence(page).getByText('Cristina Fernández de Kirchner', { exact: true }).first()).toBeVisible();
  await expect(evidence(page).getByRole('link', { name: /Ley 26\.741/ })).toHaveAttribute('href', /196894/);
  for (const [year, value] of [['1949', '-0.75'], ['1994', '+0.75'], ['2025', '+0.75']]) {
    await yearField(page).fill(year);
    await yearField(page).press('Enter');
    await expect(evidence(page).locator('.compass-numbers strong').first()).toHaveText(value);
  }
  await expect(evidence(page).getByRole('link', { name: /Ley 27\.742/ })).toHaveAttribute('href', /boletinoficial/);
  await yearField(page).fill('2015');
  await yearField(page).press('Enter');
  await evidence(page).getByText(/Party positions at elections/).click();
  await expect(evidence(page).getByRole('link', { name: 'V-Party v2 codebook' })).toBeVisible();
});


test('keeps a dated cabinet observation separate from modeled economic evidence', async ({ page }) => {
  await openAtlas(page, '?year=2024&layer=economic&area=m49-826');
  await expect(evidence(page).locator('.compass-numbers strong').first()).toHaveText(/^≈/);
  await expect(evidence(page).getByText('Cabinet observation · July 2024', { exact: true })).toBeVisible();
  await expect(evidence(page).getByText('Rishi Sunak', { exact: true }).first()).toBeVisible();
  await expect(evidence(page).getByRole('link', { name: 'WhoGov v4 cabinet snapshot' })).toHaveAttribute('href', /OLPOZK/);
});


test('traces reviewed recent programmes to independent legislation', async ({ page }) => {
  await openAtlas(page, '?year=2024&layer=economic&area=m49-840');
  await expect(evidence(page).locator('.compass-numbers strong').first()).toHaveText('-0.75');
  await expect(evidence(page).getByRole('link', { name: /CHIPS and Science Act/ })).toHaveAttribute('href', /PLAW-117publ167/);
  await expect(evidence(page).getByRole('link', { name: /Inflation Reduction Act/ })).toHaveAttribute('href', /PLAW-117publ169/);
  await page.getByLabel('Explore a territory').selectOption('m49-076');
  await expect(evidence(page).locator('.compass-numbers strong').first()).toHaveText('-0.75');
  await expect(evidence(page).getByRole('link', { name: /Lei 14\.902/ })).toHaveAttribute('href', /legis\.senado/);
  await page.getByLabel('Explore a territory').selectOption('m49-124');
  await expect(evidence(page).locator('.compass-numbers strong').first()).toHaveText('-0.75');
  await expect(evidence(page).getByRole('link', { name: 'The Canadian Dental Care Plan' })).toBeVisible();
  await yearField(page).fill('2025');
  await yearField(page).press('Enter');
  await expect(evidence(page).locator('.compass-numbers strong').first()).toHaveText(/^≈/);
  await expect(evidence(page).getByText('Mark Carney', { exact: true }).first()).toBeVisible();
});


test('renders clickable reference geography with evidence and confidence in 1841', async ({ page }) => {
  await openAtlas(page, '?year=1841&layer=economic');
  await expect(page.locator('[data-map-ready="true"]')).toBeVisible();
  await expect(page.locator('.legend')).toContainText('248 reference areas');
  await expect(page.locator('.legend')).toContainText('Weak estimate');
  await expect(page.locator('.legend')).toContainText('Dated polygons and present-day reference outlines');

  // Click well inside Brazil in the atlas's initial world view, outside any historical Europe tile.
  const canvas = page.locator('.maplibregl-canvas');
  const box = await canvas.boundingBox();
  expect(box).toBeTruthy();
  const { width, height } = box!;
  const zoom = Math.max(-1.25, Math.min(1.7, Math.log2(Math.min(width / 475, height / 400))));
  // MapLibre constrains the world height to the viewport on tall screens.
  const world = Math.max(height, 512 * 2 ** zoom);
  const mercator = (latitude: number) => Math.log(Math.tan(Math.PI / 4 + latitude * Math.PI / 360));
  await expect(async () => {
    await canvas.click({ position: { x: width / 2 + world * (-52 - 4) / 360,
      y: height / 2 + world * (mercator(17) - mercator(-12)) / (2 * Math.PI) } });
    await expect(evidence(page).getByRole('heading', { name: 'Brazil', exact: true })).toBeVisible({ timeout: 2500 });
  }).toPass({ timeout: 14_000 });

  await expect(evidence(page).getByText('Present-day geographic reference')).toBeVisible();
  await expect(evidence(page).locator('.compass-numbers strong').first()).toHaveText(/^≈/);
  await expect(evidence(page).getByText(/confidence/i).first()).toBeVisible();
  await changeLayer(page, 'Liberty–authority', 'authority');
  await expect(page.locator('.legend')).toContainText('248 reference areas');
  await expect(evidence(page).getByRole('img', { name: /Compass point/ })).toBeVisible();
});

test('exposes an early economic proxy and its limited historical scope', async ({ page }) => {
  await openAtlas(page, '?year=1841&layer=economic&area=m49-156');
  await expect(evidence(page).getByText('Documented proxy', { exact: true })).toBeVisible();
  await expect(evidence(page).locator('.compass-numbers strong').first()).toHaveText(/^≈/);
  await expect(evidence(page).getByRole('link', { name: /Canton system/ })).toHaveAttribute('href', /britannica/);
});
