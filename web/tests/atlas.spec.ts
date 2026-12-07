import { expect, test, type Page } from '@playwright/test';
import type { Compass } from '../src/data';
import type { NetworkFrame } from '../src/network';

async function openAtlas(page: Page, query = '?') {
  await page.goto(query);
  if (new URL(page.url()).hostname === 'rawcdn.githack.com') {
    const open = page.getByRole('button', { name: 'Open the page' });
    if (await open.isVisible()) await open.click();
  }
  await page.locator('[data-map-ready="true"]').waitFor({ timeout: 25_000 });
}


const yearField = (page: Page) => page.getByLabel('Enter year');
const evidence = (page: Page) => page.getByRole('complementary', { name: 'Territory evidence' });

async function clickMapPoint(page: Page, longitude: number, latitude: number) {
  const canvas = page.locator('.maplibregl-canvas');
  const box = await canvas.boundingBox();
  expect(box).toBeTruthy();
  const { width, height } = box!;
  const zoom = Math.max(-1.25, Math.min(1.7, Math.log2(Math.min(width / 475, height / 400))));
  // Without world copies, MapLibre fits the viewport inside the Mercator world.
  const world = Math.max(width, height, 512 * 2 ** zoom);
  const mercator = (latitude: number) => Math.log(Math.tan(Math.PI / 4 + latitude * Math.PI / 360));
  const centerLongitude = Math.min(4, 180 * (1 - width / world));
  const centerMercator = Math.min(mercator(17), Math.PI * (1 - height / world));
  await canvas.click({ position: { x: width / 2 + world * (longitude - centerLongitude) / 360,
    y: height / 2 + world * (centerMercator - mercator(latitude)) / (2 * Math.PI) } });
}

test('fills the viewport and shows sourced blue, white and red alignment', async ({ page }) => {
  const pageErrors: Error[] = [];
  page.on('pageerror', (error) => pageErrors.push(error));
  await openAtlas(page, '?layer=alignment');
  const map = page.locator('[data-map-ready="true"]');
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
    await expect(evidence(page).getByRole('link', { name: /ParlGov · 30 June 2023/ })).toBeVisible();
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
  await page.getByLabel('Color by').selectOption('territories');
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

test('keeps existing indicators and early ruler evidence accessible', async ({ page }) => {
  await openAtlas(page, '?year=2025&layer=democracy&area=m49-250');
  await expect(evidence(page).locator('.indicator')).toHaveText(/Electoral democracy0\.\d{2}/);
  await page.getByLabel('Color by').selectOption('liberties');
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

});


test('opens on economic left–right and plots a separately sourced authority axis', async ({ page }) => {
  await openAtlas(page);
  await expect(page.locator('.legend')).toContainText('Left −1');
  await expect(page.locator('.legend')).toContainText('Right +1');
  await expect(yearField(page)).toHaveValue('2020');
  await page.getByLabel('Explore a territory').selectOption('m49-032');
  await expect(evidence(page).getByRole('img', { name: /Compass point/ })).toBeVisible();
  await expect(evidence(page).getByText(/Reviewed government programme/)).toBeVisible();
  await evidence(page).getByText('Territory review', { exact: true }).click();
  await expect(evidence(page).getByRole('link', { name: 'Global Leader Ideology', exact: true })).toHaveAttribute('href', /RTLDXF/);
  await page.getByLabel('Color by').selectOption('authority');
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
    await expect(yearField(page)).toHaveValue(year);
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
  await expect(evidence(page).locator('.compass-numbers strong').first()).toHaveText('0.00');
  await expect(evidence(page).getByText('Mark Carney', { exact: true }).first()).toBeVisible();
});

test('keeps the reviewed Canadian programme across 2020 and 2021 and shows the alternative sources', async ({ page }) => {
  await openAtlas(page, '?year=2020&feature=economic&area=m49-124');
  await expect(evidence(page).locator('.compass-numbers strong').first()).toHaveText('-0.75');
  await evidence(page).getByText('Territory review', { exact: true }).click();
  await expect(evidence(page).getByRole('link', { name: 'Global Leader Ideology', exact: true })).toBeVisible();
  await yearField(page).press('ArrowRight');
  await expect(page).toHaveURL(/year=2021/);
  await expect(evidence(page).locator('.compass-numbers strong').first()).toHaveText('-0.75');
  await expect(evidence(page).getByText(/Alternative economic reading.*0\.07/)).toBeVisible();
  await expect(evidence(page).getByRole('link', { name: 'ParlGov state–market positions', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Network', exact: true }).click();
  await expect(governmentEvidence(page).locator('[data-feature="economic"] dd')).toHaveText('-0.75');
  await governmentEvidence(page).getByText('Territory review', { exact: true }).click();
  await expect(governmentEvidence(page).getByRole('link', { name: 'ParlGov state–market positions', exact: true })).toBeVisible();
});

test('shows Russia’s 2026 authority as a reviewed estimate from its 2025 observation', async ({ page }) => {
  await openAtlas(page, '?year=2026&feature=authority&area=m49-643');
  await expect(evidence(page).locator('.compass-numbers strong').nth(1)).toHaveText('≈+0.71');
  await evidence(page).getByText('Territory review', { exact: true }).click();
  await expect(evidence(page).getByText('Reviewed estimate from 2025', { exact: false })).toBeVisible();
  await expect(evidence(page).getByRole('link', { name: /Russia must stop punishing critics/ })).toHaveAttribute('href', /ohchr\.org/);
});

test('uses a reference estimate after Iran’s 2026 leadership succession', async ({ page }) => {
  await openAtlas(page, '?year=2026&feature=authority&area=m49-364');
  const territory = evidence(page);
  await expect(territory.locator('.compass-numbers strong').nth(1)).toHaveText(/^≈/);
  const authorityEvidence = territory.locator('details').filter({
    has: page.getByText('Liberty–authority evidence', { exact: true }),
  });
  await authorityEvidence.locator('summary').click();
  await expect(authorityEvidence.getByText('Regional reference estimate', { exact: true })).toBeVisible();
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText(/Reference estimate only/)).toBeVisible();
  await expect(territory.getByText(/Article 111 council/)).toBeVisible();

  await page.getByRole('button', { name: 'Network', exact: true }).click();
  const network = governmentEvidence(page);
  await expect(network.locator('[data-feature="authority"] dd')).toHaveText(/^≈/);
  await network.getByText('Territory review', { exact: true }).click();
  await expect(network.getByText(/Reference estimate only/)).toBeVisible();
  await expect(network.getByText(/Article 111 council/)).toBeVisible();
});

test('withholds the incompatible China 1945 reading and retains its source in both views', async ({ page }) => {
  await openAtlas(page, '?year=1945&view=network&node=gw:710&feature=economic');
  await expect(governmentEvidence(page).locator('[data-feature="economic"] dd')).toHaveText(/^≈/);
  await governmentEvidence(page).getByText('Territory review', { exact: true }).click();
  await expect(governmentEvidence(page).getByText(/Incompatible source/)).toBeVisible();
  await expect(governmentEvidence(page).getByText(/Alternative economic reading.*Chen Gongbo/)).toBeVisible();
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(evidence(page).locator('.compass-numbers strong').first()).toHaveText(/^≈/);
  await evidence(page).getByText('Territory review', { exact: true }).click();
  await expect(evidence(page).getByText(/Alternative economic reading.*Chen Gongbo/)).toBeVisible();
});

test('uses a comparable Australian cabinet source across the change of government', async ({ page }) => {
  await openAtlas(page, '?year=2021&feature=economic&area=m49-036');
  await expect(evidence(page).locator('.compass-numbers strong').first()).toHaveText('+0.68');
  await yearField(page).press('ArrowRight');
  await expect(page).toHaveURL(/year=2022/);
  await expect(evidence(page).locator('.compass-numbers strong').first()).toHaveText('-0.19');
  await evidence(page).getByText('Territory review', { exact: true }).click();
  await expect(evidence(page).getByText(/Alternative economic reading.*Albanese/)).toBeVisible();
});

test('withholds the Algeria 1830 sovereignty reading and keeps the original value visible', async ({ page }) => {
  await openAtlas(page, '?year=1830&view=network&node=ref:DZA&feature=sovereignty');
  await expect(governmentEvidence(page).locator('[data-feature="sovereignty"] dd')).toHaveText('—');
  await governmentEvidence(page).getByText('Territory review', { exact: true }).click();
  await expect(governmentEvidence(page).getByText(/Incompatible source/)).toBeVisible();
  await expect(governmentEvidence(page).getByText(/Original source value.*1\.00/)).toBeVisible();
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(evidence(page).locator('[data-feature="sovereignty"] dd')).toHaveText('—');
  await evidence(page).getByText('Territory review', { exact: true }).click();
  await expect(evidence(page).getByText(/Original source value.*1\.00/)).toBeVisible();
});

test('keeps Indonesia’s 2025 programme out of the 2024 estimate', async ({ page }) => {
  await openAtlas(page, '?year=2024&feature=economic&area=m49-360');
  const territory = evidence(page);
  const x = territory.locator('.compass-numbers strong').first();
  await expect(x).toHaveText(/^≈/);
  const economicEvidence = territory.locator('details').filter({
    has: page.getByText('Economic evidence', { exact: true }),
  });
  await expect(economicEvidence.getByText('Regional reference estimate')).toBeVisible();

  await yearField(page).press('ArrowRight');
  await expect(page).toHaveURL(/year=2025/);
  await expect(x).toHaveText('-0.75');
  await expect(economicEvidence.getByText(/Reviewed government programme/)).toBeVisible();
  await page.getByRole('button', { name: 'Network', exact: true }).click();
  await expect(governmentEvidence(page).locator('[data-feature="economic"] dd')).toHaveText('-0.75');
});

test('renders clickable reference geography with evidence and confidence in 1841', async ({ page }) => {
  await openAtlas(page, '?year=1841&layer=economic');
  await expect(page.locator('.legend')).toContainText('248 reference areas');
  await expect(page.locator('.legend')).toContainText('Weak estimate');
  await expect(page.locator('.legend')).toContainText('Dated polygons and present-day reference outlines');

  // Click well inside Brazil in the atlas's initial world view, outside any historical Europe tile.
  await expect(async () => {
    await clickMapPoint(page, -52, -12);
    await expect(evidence(page).getByRole('heading', { name: 'Brazil', exact: true })).toBeVisible({ timeout: 2500 });
  }).toPass({ timeout: 14_000 });

  await expect(evidence(page).getByText('Present-day geographic reference')).toBeVisible();
  await expect(evidence(page).locator('.compass-numbers strong').first()).toHaveText(/^≈/);
  await expect(evidence(page).getByText(/confidence/i).first()).toBeVisible();
  await page.getByLabel('Color by').selectOption('authority');
  await expect(page.locator('.legend')).toContainText('248 reference areas');
  await expect(evidence(page).getByRole('img', { name: /Compass point/ })).toBeVisible();
});

test('exposes an early economic proxy and its limited historical scope', async ({ page }) => {
  await openAtlas(page, '?year=1841&layer=economic&area=m49-156');
  await expect(evidence(page).getByText('Documented proxy', { exact: true })).toBeVisible();
  await expect(evidence(page).locator('.compass-numbers strong').first()).toHaveText(/^≈/);
  await expect(evidence(page).getByRole('link', { name: /Canton system/ })).toHaveAttribute('href', /britannica/);
});

const governmentEvidence = (page: Page) => page.getByRole('complementary', { name: 'Government node evidence' });

test('opens a historical government graph with sourced seats, feature vectors and dated land neighbors', async ({ page }) => {
  await openAtlas(page, '?year=1841&view=network&node=gw:365&feature=sovereignty');
  await expect(page.getByRole('button', { name: 'Network', exact: true })).toHaveAttribute('aria-pressed', 'true');
  const panel = governmentEvidence(page);
  await expect(panel.getByRole('heading', { name: /Russian Empire/ })).toBeVisible();
  await expect(panel.getByText('Saint Petersburg (Petrograd)', { exact: true })).toBeVisible();
  await expect(panel.locator('.network-vector > div')).toHaveCount(16);
  await expect(panel.locator('[data-feature="freedom-from-forced-labor-men"] dd')).toHaveText(/0\.\d+/);
  await expect(page.getByLabel('Color by')).toHaveValue('sovereignty');
  await page.getByLabel('Color by').selectOption('judicial-checks');
  await expect(page).toHaveURL(/feature=judicial-checks/);
  const graphUrl = await page.getByRole('link', { name: 'Graph JSON' }).getAttribute('href');
  expect(graphUrl).toContain('network/1841.json');
  await expect(panel.getByText(/Land neighbors \([1-9]/)).toBeVisible();
  await panel.getByRole('button', { name: 'Kingdom of Prussia', exact: true }).click();
  await expect(panel.getByRole('heading', { name: 'Kingdom of Prussia' })).toBeVisible();
  await expect(panel.getByText('Berlin', { exact: true })).toBeVisible();
});

test('updates a government seat with the year and returns to the compass map', async ({ page }) => {
  await openAtlas(page, '?year=1959&view=network');
  await expect(async () => {
    await clickMapPoint(page, -43.1964, -22.9083);
    await expect(governmentEvidence(page).getByText('Rio de Janeiro', { exact: true })).toBeVisible({ timeout: 2500 });
  }).toPass({ timeout: 14000 });
  await yearField(page).fill('1960');
  await yearField(page).press('Enter');
  await expect(governmentEvidence(page).getByText(/Bras[ií]lia/)).toBeVisible();
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(governmentEvidence(page)).toHaveCount(0);
  await expect(page.locator('.legend')).toContainText('Left −1');
  await expect(page).not.toHaveURL(/view=network/);
});

test('shows colonial institutional observations with their scope and proof', async ({ page }) => {
  await openAtlas(page, '?year=1940&view=network&node=gw:750&feature=sovereignty');
  const panel = governmentEvidence(page);
  await expect(panel.getByRole('heading', { name: 'British India' })).toBeVisible();
  await expect(panel.getByText('New Delhi (Delhi)', { exact: true })).toBeVisible();
  await expect(panel.locator('[data-feature="sovereignty"] dd')).toHaveText('0.00');
  await expect(panel.locator('[data-feature="elected-legislature"] dd')).toHaveText('1.00');
  await panel.getByText('Feature sources', { exact: true }).click();
  await expect(panel.getByText(/land outside present-day India/)).toBeVisible();
  await expect(panel.getByRole('link', { name: /Lexical Index/ })).toHaveAttribute('href', /WPKNIT/);
});

test('keeps the previous graph visible while playback waits for the next year', async ({ page }) => {
  let release!: () => void;
  const delayed = new Promise<void>((resolve) => { release = resolve; });
  await page.route('**/data/network/1960.json', async (route) => {
    await delayed;
    await route.continue();
  });
  await openAtlas(page, '?year=1959&view=network&node=gw:140');
  await expect(governmentEvidence(page).getByText('Rio de Janeiro', { exact: true })).toBeVisible();
  const initialLegend = await page.locator('.legend').innerText();
  await page.getByRole('button', { name: 'Play timeline' }).click();
  try {
    // Hold the response across several 240 ms playback steps.
    await page.waitForTimeout(800);
    await expect(yearField(page)).toHaveValue('1959');
    await expect(governmentEvidence(page).getByText('Rio de Janeiro', { exact: true })).toBeVisible();
    await expect(page.locator('.legend')).toHaveText(initialLegend, { useInnerText: true });
    await expect(page.getByRole('link', { name: 'Graph JSON' })).toHaveAttribute('href', /1959\.json$/);
    await expect(page.getByRole('status')).toHaveCount(0);
  } finally {
    release();
  }
  await expect(page.getByRole('link', { name: 'Graph JSON' })).not.toHaveAttribute('href', /1959\.json$/);
  await page.getByRole('button', { name: 'Pause timeline' }).click();
});

test('shares feature options, values and selected government across both representations', async ({ page }) => {
  await openAtlas(page, '?year=1940&view=network&node=gw:750&feature=sovereignty');
  const pick = page.getByLabel('Color by');
  const sharedOptions = pick.locator('optgroup[label="Shared features"] option');
  await expect(sharedOptions).toHaveCount(16);
  await expect(governmentEvidence(page).locator('[data-feature="sovereignty"] dd')).toHaveText('0.00');
  const gradient = await page.locator('.legend .compass-legend i').evaluate((element) => getComputedStyle(element).backgroundImage);
  const territory = page.getByRole('button', { name: 'Territory', exact: true });
  await territory.click();
  await expect(territory).toHaveAttribute('aria-pressed', 'true');
  await expect(pick).toHaveValue('sovereignty');
  await expect(sharedOptions).toHaveCount(16);
  await expect(page.locator('.legend .compass-legend i')).toHaveCSS('background-image', gradient);
  await expect(evidence(page).getByRole('heading', { name: 'British India' })).toBeVisible();
  await expect(evidence(page).locator('[data-feature="sovereignty"] dd')).toHaveText('0.00');
  await expect(page).toHaveURL(/feature=sovereignty/);
  await pick.selectOption('legislative-checks');
  await page.getByRole('button', { name: 'Network', exact: true }).click();
  await expect(pick).toHaveValue('legislative-checks');
  await expect(governmentEvidence(page).getByRole('heading', { name: 'British India' })).toBeVisible();
});

test('steps the focused year field by one or ten years without a submit button', async ({ page }) => {
  await openAtlas(page, '?year=1995&feature=economic');
  const field = yearField(page);
  await expect(page.getByRole('button', { name: 'Go to year' })).toHaveCount(0);
  for (const [key, year] of [
    ['ArrowRight', '1996'], ['ArrowUp', '2006'], ['ArrowLeft', '2005'], ['ArrowDown', '1995'],
  ]) {
    await field.press(key);
    await expect(field).toHaveValue(year);
    await expect(page).toHaveURL(new RegExp(`year=${year}`));
  }
  let release!: () => void;
  const delayed = new Promise<void>((resolve) => { release = resolve; });
  await page.route('**/data/network/1994.json', async (route) => {
    await delayed;
    await route.continue();
  });
  try {
    const request = page.waitForRequest(/\/data\/network\/1994\.json$/);
    await field.press('ArrowLeft');
    await request;
    await field.fill('2025');
  } finally {
    release();
  }
  await expect(page).toHaveURL(/year=1994/);
  await expect(field).toHaveValue('2025');
  await field.press('Enter');
  await expect(page).toHaveURL(/year=2025/);
  await expect(field).toHaveValue('2025');
  await field.press('ArrowUp');
  await expect(field).toHaveValue('2026');
  await expect(field).toBeFocused();
});

test('uses Space to play and pause from the map and slider while preserving field and button behavior', async ({ page }) => {
  await openAtlas(page, '?year=1995&feature=economic');
  const play = page.getByRole('button', { name: 'Play timeline' });
  const pause = page.getByRole('button', { name: 'Pause timeline' });
  await expect(play).toHaveAttribute('aria-keyshortcuts', 'Space');
  await page.keyboard.press('Space');
  await expect(pause).toBeVisible();
  await page.getByLabel('Map year').press('Space');
  await expect(play).toBeVisible();
  await yearField(page).press('Space');
  await expect(play).toBeVisible();
  await play.press('Space');
  await expect(pause).toBeVisible();
  await pause.press('Space');
  await expect(play).toBeVisible();
});

test('puts the latest authority first and shows December evidence in both views', async ({ page }) => {
  await openAtlas(page, '?year=2025&feature=economic&area=m49-840');
  await expect(evidence(page).locator('.authority-name').first()).toHaveText(/Donald.*Trump/);
  const territory = page.getByLabel('Explore a territory');
  await territory.selectOption('m49-702');
  await yearField(page).fill('2026');
  await yearField(page).press('Enter');
  const mappedAuthority = evidence(page).locator('.authority').filter({ hasText: 'Lawrence Wong' });
  await mappedAuthority.locator('summary').click();
  await expect(mappedAuthority.getByText('Attested on 4 December 2026')).toBeVisible();
  await expect(mappedAuthority.getByRole('link', { name: /current heads of state and government/ })).toHaveAttribute('href', /oldid=1389581434/);
  await page.getByRole('button', { name: 'Network', exact: true }).click();
  await expect(governmentEvidence(page).getByRole('heading', { name: 'Singapore' })).toBeVisible();
  const networkAuthority = governmentEvidence(page).locator('.authority').filter({ hasText: 'Lawrence Wong' });
  await networkAuthority.locator('summary').click();
  await expect(networkAuthority.getByText('Attested on 4 December 2026')).toBeVisible();
});

test('opens full documentation with sources and the glossary and returns to the selected view', async ({ page }) => {
  await openAtlas(page, '?year=1940&view=network&node=gw:750&feature=sovereignty');
  await expect(governmentEvidence(page).getByRole('heading', { name: 'British India' })).toBeVisible();
  const glossaryResponse = page.waitForResponse((response) => response.url().endsWith('/data/vocabulary.json') && response.ok());
  await page.getByRole('link', { name: 'Sources & methodology' }).click();
  await expect(page).toHaveURL(/documentation\.html\?.*year=1940/);
  await expect(page.getByRole('heading', { name: 'Atlas documentation' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Published datasets with international coverage' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Territory records compiled by Glolitics' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'CShapes datasets and licenses' })).toHaveAttribute('href', /icr\.ethz\.ch/);
  const index = page.getByRole('navigation', { name: 'Documentation contents' });
  await index.getByRole('link', { name: 'Controlled vocabulary' }).click();
  await expect(page).toHaveURL(/#vocabulary$/);
  const terms = await (await glossaryResponse).json() as { id: string }[];
  await expect(page.locator('.glossary-entry')).toHaveCount(terms.length);
  const search = page.getByRole('searchbox', { name: 'Find a term' });
  await search.fill('authority attestation');
  await expect(page.locator('#term-authority-attestation')).toContainText('Dated evidence of officeholding');
  await expect(page.locator('#term-prime-minister')).toHaveCount(0);
  await page.getByRole('link', { name: 'Back to atlas' }).click();
  await expect(page.getByRole('button', { name: 'Network', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('button', { name: 'Territory', exact: true })).toHaveAttribute('aria-pressed', 'false');
  await expect(yearField(page)).toHaveValue('1940');
  await expect(page.getByLabel('Color by')).toHaveValue('sovereignty');
  await expect(governmentEvidence(page).getByRole('heading', { name: 'British India' })).toBeVisible();
});

test('keeps Yemeni institutional and economic series paired with their dated geography', async ({ request }) => {
  const loadFrame = async (year: number): Promise<NetworkFrame> => {
    const response = await request.get(`data/network/${year}.json`);
    expect(response.ok()).toBeTruthy();
    return response.json();
  };
  const [imamate, divided, united, dated, reference, world] = await Promise.all([
    loadFrame(1918), loadFrame(1989), loadFrame(1990), loadFrame(2019), loadFrame(2020),
    request.get('data/world.json'),
  ]);
  expect(imamate.nodes.find(({ id }) => id === 'gw:678')?.compass[1]).toMatchObject({ source: 'vdem' });

  const north = divided.nodes.find(({ id }) => id === 'gw:678');
  const south = divided.nodes.find(({ id }) => id === 'gw:680');
  expect(north?.vector.slice(0, 2)).toEqual([0.75, 0.59]);
  expect(north?.compass[0]).toMatchObject({ source: 'gli', scope: 'Saleh al-Hashidi' });
  expect(north?.evidence.lied).toMatchObject({ record: '678/14' });
  expect(south?.vector.slice(0, 2)).toEqual([-0.75, 0.394]);
  expect(south?.evidence.lied).toMatchObject({ record: '680/23' });

  const unified = united.nodes.find(({ id }) => id === 'gw:678');
  expect(unified?.unit).toBe('YEM');
  expect(unified?.vector.slice(0, 2)).toEqual([0.75, 0.388]);
  expect(unified?.evidence.lied).toMatchObject({ record: '679/14' });
  expect(united.nodes.some(({ id }) => id === 'gw:680')).toBe(false);
  expect(dated.nodes.find(({ id }) => id === 'gw:678')?.seriesNote?.[0]).toContain('competing governments');
  expect(reference.nodes.find(({ id }) => id === 'ref:YEM')?.geography).toBe('reference');

  expect(world.ok()).toBeTruthy();
  const shapes = (await world.json()).boundaries.features.map(
    ({ properties }: { properties: { code: string; from: number; to: number } }) => properties,
  );
  expect(shapes).toEqual(expect.arrayContaining([
    expect.objectContaining({ code: '680', to: 19900521 }),
    expect.objectContaining({ code: '678', from: 19900522 }),
    expect.objectContaining({ code: '678', to: 20191231 }),
    expect.objectContaining({ code: 'YEM', from: 20200101 }),
  ]));
});

test('shows the same northern Yemeni authority reading and source in both atlas views', async ({ page }) => {
  await openAtlas(page, '?year=1989&view=network&node=gw:678&feature=authority');
  const graph = governmentEvidence(page);
  await expect(graph.getByRole('heading', { name: 'Yemen Arab Republic' })).toBeVisible();
  await expect(graph.locator('[data-feature="economic"] dd')).toHaveText('0.75');
  await expect(graph.locator('[data-feature="authority"] dd')).toHaveText('0.59');
  await graph.getByText('Feature sources', { exact: true }).click();
  await expect(graph.getByRole('link', { name: 'V-Dem Country-Year v16' }).first()).toBeVisible();

  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  const territory = evidence(page);
  await expect(territory.getByRole('heading', { name: 'Yemen Arab Republic' })).toBeVisible();
  await expect(territory.locator('.compass-numbers strong').first()).toHaveText('+0.75');
  await expect(territory.locator('.compass-numbers strong').nth(1)).toHaveText('+0.59');
  await territory.getByText('Liberty–authority evidence', { exact: true }).click();
  await expect(territory.getByText(/Northern republican institutions stay separate/)).toBeVisible();
  await expect(territory.getByText('Reported uncertainty +0.48 to +0.73')).toBeVisible();
  await expect(territory.getByRole('link', { name: 'V-Dem v16 · YEM · Liberal component index' })).toBeVisible();

  await yearField(page).press('ArrowRight');
  await expect(territory.getByRole('heading', { name: 'Republic of Yemen' })).toBeVisible();
  await expect(territory.locator('.compass-numbers strong').nth(1)).toHaveText('+0.39');
  await page.getByRole('button', { name: 'Network', exact: true }).click();
  await expect(graph.getByRole('heading', { name: 'Republic of Yemen' })).toBeVisible();
  await expect(graph.locator('[data-feature="authority"] dd')).toHaveText('0.39');
});

test('shows the Bukharan protectorate reading in both atlas views', async ({ page }) => {
  await openAtlas(page, '?year=1919&view=network&node=gw:7020&feature=authority');
  const heading = 'Emirate of Bukhara (Russian protectorate)';
  const graph = governmentEvidence(page);
  await expect(graph.getByRole('heading', { name: heading })).toBeVisible();
  await expect(graph.locator('[data-feature="authority"] dd')).toHaveText('0.87');
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText(/surviving Bukharan emirate/)).toBeVisible();

  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  const territory = evidence(page);
  await expect(territory.getByRole('heading', { name: heading })).toBeVisible();
  await expect(territory.locator('.compass-numbers strong').nth(1)).toHaveText('+0.87');
  await territory.getByText('Liberty–authority evidence', { exact: true }).click();
  await expect(territory.getByText('Reported uncertainty +0.81 to +0.95')).toBeVisible();
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText(/surviving Bukharan emirate/)).toBeVisible();
});

test('keeps the union extent separate from Swedish and Norwegian institution readings', async ({ page, request }) => {
  const years = [1815, 1816, 1904, 1905];
  const frames: NetworkFrame[] = await Promise.all(years.map(async (year) => {
    const response = await request.get(`data/network/${year}.json`);
    expect(response.ok()).toBeTruthy();
    return response.json();
  }));
  const response = await request.get('data/compass.json');
  expect(response.ok()).toBeTruthy();
  const compass: Compass = await response.json();
  expect(compass.frames[1816].gw['380']).toBeUndefined();
  expect(compass.frames[1904].gw['380']).toBeUndefined();
  expect(compass.frames[1905].gw['380']).toBe('SWE');

  for (const frame of frames.slice(1, 3)) {
    expect(frame.nodes.some(({ id }) => id === 'gw:380')).toBe(false);
    expect(frame.nodes.find(({ id }) => id === 'ref:SWE')).toMatchObject({
      unit: 'SWE', seat: 'Stockholm', geography: 'reference', evidence: { vdem: { record: '5' } },
    });
    expect(frame.nodes.find(({ id }) => id === 'ref:NOR')).toMatchObject({
      unit: 'NOR', seat: frame.year === 1816 ? 'Christiania' : 'Kristiania',
      geography: 'reference', evidence: { vdem: { record: '186' } },
    });
    expect(frame.links).toContainEqual(['ref:NOR', 'ref:SWE', 'reference']);
    expect(frame.links.some(([left, right]) => left === 'gw:380' || right === 'gw:380')).toBe(false);
  }
  expect(frames[0].nodes.find(({ id }) => id === 'ref:SWE')?.geography).toBe('reference');
  expect(frames[0].nodes.some(({ id }) => id === 'gw:380')).toBe(false);
  expect(frames[3].nodes.find(({ id }) => id === 'gw:380')).toMatchObject({ unit: 'SWE', geography: 'cshapes' });
  expect(frames[3].nodes.find(({ id }) => id === 'gw:385')).toMatchObject({ unit: 'NOR', geography: 'cshapes' });
  expect(frames[3].links.some(([left, right, source]) =>
    [left, right].includes('gw:380') && [left, right].includes('gw:385') && source === 'cshapes')).toBe(true);

  await openAtlas(page, '?year=1816&view=network&node=ref:NOR&feature=authority');
  const network = governmentEvidence(page);
  await expect(network.getByRole('heading', { name: 'Norway', exact: true })).toBeVisible();
  await expect(network.getByText('Christiania', { exact: true })).toBeVisible();
  await expect(network.getByRole('button', { name: 'Sweden', exact: true })).toBeVisible();
  const reading = await network.locator('[data-feature="authority"] dd').innerText();
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  const territory = evidence(page);
  await expect(territory.getByRole('heading', { name: 'Norway', exact: true })).toBeVisible();
  await expect(territory.getByText('Present-day geographic reference', { exact: true })).toBeVisible();
  await expect(territory.locator('.compass-numbers strong').nth(1)).toHaveText(reading.startsWith('-') ? reading : `+${reading}`);

  await page.getByLabel('Color by').selectOption('territories');
  await expect(async () => {
    await clickMapPoint(page, 10.665, 60.795);
    await expect(territory.getByRole('heading', { name: 'Sweden–Norway', exact: true })).toBeVisible({ timeout: 1_000 });
  }).toPass({ timeout: 15_000 });
  await expect(territory.locator('.compass-numbers')).toHaveCount(0);
  await page.getByLabel('Color by').selectOption('authority');
  await expect(territory.getByText('Present-day geographic reference', { exact: true })).toBeVisible();
  await expect(async () => {
    await clickMapPoint(page, 10.665, 60.795);
    await expect(territory.getByRole('heading', { name: 'Norway', exact: true })).toBeVisible({ timeout: 1_000 });
  }).toPass({ timeout: 10_000 });
});

test('shows the same mandate-era Iraqi authority reading in both atlas views', async ({ page }) => {
  await openAtlas(page, '?year=1931&view=network&node=gw:645&feature=authority');
  const heading = 'Iraq under British supervision';
  const graph = governmentEvidence(page);
  await expect(graph.getByRole('heading', { name: heading })).toBeVisible();
  await expect(graph.locator('[data-feature="authority"] dd')).toHaveText('-0.15');
  await expect(graph.locator('[data-feature="sovereignty"] dd')).toHaveText('0.00');
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText(/separate 1926 frontier treaty concerning Mosul/)).toBeVisible();

  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  const territory = evidence(page);
  await expect(territory.getByRole('heading', { name: heading })).toBeVisible();
  await expect(territory.locator('.compass-numbers strong').nth(1)).toHaveText('-0.15');
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText(/separate 1926 frontier treaty concerning Mosul/)).toBeVisible();
});

test('shows the original Iraqi sovereignty field separately from the 2003 selection', async ({ page }) => {
  await openAtlas(page, '?year=2003&view=network&node=gw:645&feature=sovereignty');
  const graph = governmentEvidence(page);
  await expect(graph.locator('[data-feature="sovereignty"] dd')).toHaveText('—');
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText('Original source value').locator('..')).toHaveText('Original source value · 1.00');

  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  const territory = evidence(page);
  await expect(territory.locator('[data-feature="sovereignty"] dd')).toHaveText('—');
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText('Original source value').locator('..')).toHaveText('Original source value · 1.00');
});

test('keeps the elected Diet evidence and sovereignty separate across the end of Allied occupation', async ({ page }) => {
  await openAtlas(page, '?year=1951&view=network&node=gw:740&feature=elected-legislature');
  const graph = governmentEvidence(page);
  const occupation = 'Japan under Allied occupation';
  await expect(graph.getByRole('heading', { name: occupation })).toBeVisible();
  await expect(graph.locator('[data-feature="economic"] dd')).toHaveText('0.28');
  await expect(graph.locator('[data-feature="sovereignty"] dd')).toHaveText('0.00');
  await expect(graph.locator('[data-feature="elected-legislature"] dd')).toHaveText('—');
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText('Original source value').locator('..')).toHaveText('Original source value · 0.00');

  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  const territory = evidence(page);
  await expect(territory.getByRole('heading', { name: occupation })).toBeVisible();
  await expect(territory.locator('[data-feature="elected-legislature"] dd')).toHaveText('—');
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText('Original source value').locator('..')).toHaveText('Original source value · 0.00');

  await yearField(page).press('ArrowRight');
  await expect(territory.getByRole('heading', { name: 'Japan', exact: true })).toBeVisible();
  await expect(territory.locator('[data-feature="elected-legislature"] dd')).toHaveText('1.00');
  await expect(territory.locator('[data-feature="sovereignty"] dd')).toHaveText('1.00');
  await page.getByRole('button', { name: 'Network', exact: true }).click();
  await expect(graph.getByRole('heading', { name: 'Japan', exact: true })).toBeVisible();
  await expect(graph.locator('[data-feature="elected-legislature"] dd')).toHaveText('1.00');
  await expect(graph.locator('[data-feature="economic"] dd')).toHaveText('0.75');
});

test('keeps the German effective-leader records on the matching dated boundaries', async ({ request }) => {
  const [worldResponse, compassResponse] = await Promise.all([
    request.get('data/world.json'),
    request.get('data/compass.json'),
  ]);
  expect(worldResponse.ok()).toBeTruthy();
  expect(compassResponse.ok()).toBeTruthy();
  const world = await worldResponse.json();
  const { frames } = await compassResponse.json();
  const shapes = world.boundaries.features.map(
    ({ properties }: { properties: { code: string; from: number; to: number } }) => properties,
  );

  for (const [year, eastUnit, holder] of [
    [1949, 'gw-265', 'Wilhelm Pieck'], [1953, 'gw-265', 'Ulbricht'], [1954, 'cow-265', 'Ulbricht'],
  ] as const) {
    const response = await request.get(`data/network/${year}.json`);
    expect(response.ok()).toBeTruthy();
    const { nodes }: NetworkFrame = await response.json();
    const east = nodes.find(({ id }) => id === 'gw:265');
    const west = nodes.find(({ id }) => id === 'gw:260');
    const reading = frames[year];
    expect(reading.gw).toMatchObject({ 260: 'DEU', 265: eastUnit });
    expect(reading.units.DEU.x.slice(0, 3)).toEqual([0.75, 'gli', 'Adenauer']);
    expect(reading.units[eastUnit].x.slice(0, 3)).toEqual([-0.75, 'gli', holder]);
    expect(east?.unit).toBe(eastUnit);
    expect(east?.vector[0]).toBe(reading.units[eastUnit].x[0]);
    expect(east?.evidence.lied).toMatchObject({ record: '265/137' });
    expect(west?.unit).toBe('DEU');
    expect(west?.vector[0]).toBe(reading.units.DEU.x[0]);
    expect(west?.evidence.lied).toMatchObject({ record: '260/77' });
    expect(shapes.some(({ code, from, to }: { code: string; from: number; to: number }) =>
      code === '265' && from <= year * 10000 + 1231 && to >= year * 10000 + 1231)).toBe(true);
  }

  const response = await request.get('data/network/1990.json');
  expect(response.ok()).toBeTruthy();
  const { nodes }: NetworkFrame = await response.json();
  expect(nodes.some(({ id }) => id === 'gw:265')).toBe(false);
  expect(nodes.find(({ id }) => id === 'gw:260')?.evidence.lied).toMatchObject({ record: '255/77' });
  expect(frames[1990].units['cow-265'].x).toBeUndefined();
  expect(frames[1990].units['cow-265'].y.slice(3)).toEqual(['DDR', 'German Democratic Republic']);
  expect(shapes.some(({ code, from, to }: { code: string; from: number; to: number }) =>
    code === '265' && from <= 19901231 && to >= 19901231)).toBe(false);
});

test('shows the same 1949 East German leader score in both atlas views', async ({ page }) => {
  await openAtlas(page, '?year=1949&view=network&node=gw:265&feature=economic');
  await expect(governmentEvidence(page).getByRole('heading', { name: 'German Democratic Republic' })).toBeVisible();
  await expect(governmentEvidence(page).locator('[data-feature="economic"] dd')).toHaveText('-0.75');

  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(evidence(page).getByRole('heading', { name: 'German Democratic Republic' })).toBeVisible();
  await expect(evidence(page).locator('.compass-numbers strong').first()).toHaveText(/[-−]0\.75/);
  await expect(evidence(page).getByText('Wilhelm Pieck', { exact: true })).toBeVisible();
  await expect(evidence(page).getByRole('link', { name: 'Global Leader Ideology · COW 265' })).toBeVisible();
});

test('preserves the disputed Finnish wartime cabinet reading in both atlas views', async ({ page }) => {
  await openAtlas(page, '?year=1938&view=network&node=gw:375&feature=economic');
  const graph = governmentEvidence(page);
  await expect(graph.getByRole('heading', { name: 'Finland', exact: true })).toBeVisible();
  await expect(graph.locator('[data-feature="economic"] dd')).toHaveText('0.34');

  await yearField(page).press('ArrowRight');
  await expect(graph.locator('[data-feature="economic"] dd')).toHaveText('≈-0.20');
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText('Alternative economic reading').locator('..')).toHaveText('Alternative economic reading · 0.34 · Cajander III');
  await expect(graph.getByRole('link', { name: /Government.*Ryti/i })).toBeVisible();

  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  const territory = evidence(page);
  await expect(territory.getByRole('heading', { name: 'Finland', exact: true })).toBeVisible();
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText('Alternative economic reading').locator('..')).toHaveText('Alternative economic reading · 0.34 · Cajander III');
});

test('distinguishes Finnish franchise reform from the first elected Parliament', async ({ page }) => {
  await openAtlas(page, '?year=1906&area=m49-246&feature=elected-legislature');
  const territory = evidence(page);
  await expect(territory.locator('[data-feature="female-suffrage"] dd')).toHaveText('1.00');
  await expect(territory.locator('[data-feature="elected-legislature"] dd')).toHaveText('—');
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText('Original source value').locator('..')).toHaveText('Original source value · 1.00');

  await yearField(page).press('ArrowRight');
  await expect(territory.locator('[data-feature="elected-legislature"] dd')).toHaveText('1.00');
  await expect(territory.locator('[data-feature="sovereignty"] dd')).toHaveText('0.00');
});

test('makes Grand Duchy of Finland readings accessible alongside the Russian Empire', async ({ page, request }) => {
  const frames: NetworkFrame[] = await Promise.all([1811, 1812, 1816, 1916, 1917].map(async (year) => {
    const response = await request.get(`data/network/${year}.json`);
    expect(response.ok()).toBeTruthy();
    return response.json();
  }));
  expect(frames.slice(0, 4).map(({ nodes }) => nodes.find(({ id }) => id === 'ref:FIN')?.seat))
    .toEqual(['Turku', 'Helsinki', 'Helsinki', 'Helsinki']);
  for (const { nodes } of frames.slice(2, 4)) {
    expect(nodes.find(({ id }) => id === 'ref:FIN')).toMatchObject({
      unit: 'FIN', label: 'Grand Duchy of Finland', geography: 'reference', evidence: { vdem: { record: '163' } },
    });
    expect(nodes.some(({ id }) => id === 'gw:365')).toBe(true);
    expect(nodes.some(({ id }) => id === 'gw:375')).toBe(false);
  }
  expect(frames[4].nodes.some(({ id }) => id === 'ref:FIN')).toBe(false);
  expect(frames[4].nodes.find(({ id }) => id === 'gw:375')).toMatchObject({ unit: 'FIN', geography: 'cshapes' });

  await openAtlas(page, '?year=1906&view=network&node=ref:FIN&feature=elected-legislature');
  const graph = governmentEvidence(page);
  await expect(graph.getByRole('heading', { name: 'Grand Duchy of Finland', exact: true })).toBeVisible();
  await expect(graph.locator('.network-seat').getByText('Helsinki', { exact: true })).toBeVisible();
  await expect(graph.locator('[data-feature="elected-legislature"] dd')).toHaveText('—');
  await expect(graph.locator('[data-feature="sovereignty"] dd')).toHaveText('0.00');

  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  const territory = evidence(page);
  await expect(territory.getByRole('heading', { name: 'Grand Duchy of Finland', exact: true })).toBeVisible();
  await expect(territory.locator('[data-feature="elected-legislature"] dd')).toHaveText('—');
  await expect(territory.locator('[data-feature="sovereignty"] dd')).toHaveText('0.00');
  await page.getByLabel('Color by').selectOption('authority');
  await expect(territory.getByText('Present-day geographic reference', { exact: true })).toBeVisible();
});

test('joins Vietnamese institutions only to the matching dated geography', async ({ request }) => {
  const compass = await request.get('data/compass.json');
  expect(compass.ok()).toBeTruthy();
  const { frames } = await compass.json();
  const frame = async (year: number): Promise<NetworkFrame> => {
    const response = await request.get(`data/network/${year}.json`);
    expect(response.ok()).toBeTruthy();
    return response.json();
  };
  const node = (record: NetworkFrame, code: string) => record.nodes.find(({ id }) => id === `gw:${code}`);
  const [colonial, parallel, divided, transition, unified] = await Promise.all([
    frame(1902), frame(1949), frame(1954), frame(1975), frame(1976),
  ]);

  expect(node(colonial, '815')?.unit).toBe('vdem-35');
  expect(node(colonial, '815')?.compass[1]).toMatchObject({ source: 'vdem' });
  expect(node(parallel, '815')?.unit).toBeNull();
  expect(node(parallel, '815')?.compass[1]).toMatchObject({ source: 'estimate' });
  expect(parallel.nodes.find(({ id }) => id === 'ref:VNM')).toMatchObject({ unit: 'VNM', geography: 'reference', seat: null });
  expect(parallel.nodes.find(({ id }) => id === 'ref:VNM')?.vector[1]).toBe(frames[1949].units.VNM.y[0]);
  expect(frames[1949].units['vdem-35'].y[0]).toBe(0.624);

  expect(node(divided, '816')?.label).toBe('Democratic Republic of Viet Nam');
  expect(node(divided, '816')?.vector[1]).toBe(frames[1954].units.VNM.y[0]);
  expect(node(divided, '817')?.label).toBe('State of Viet Nam');
  expect(node(divided, '817')?.vector[1]).toBe(frames[1954].units['cow-817'].y[0]);
  expect(node(transition, '816')?.unit).toBeNull();
  expect(node(transition, '817')).toBeUndefined();
  expect(transition.nodes.find(({ id }) => id === 'ref:VNM')?.vector[1]).toBe(frames[1975].units.VNM.y[0]);
  expect(frames[1975].units['cow-817'].y[0]).toBe(0.056);
  expect(node(unified, '816')?.label).toBe('Socialist Republic of Viet Nam');
  expect(node(unified, '816')?.vector[1]).toBe(frames[1976].units.VNM.y[0]);
});

test('shows the separate northern score in both Viet Nam map views', async ({ page }) => {
  await openAtlas(page, '?year=1954&view=network&node=gw:816&feature=authority');
  const graph = governmentEvidence(page);
  await expect(graph.getByRole('heading', { name: 'Democratic Republic of Viet Nam' })).toBeVisible();
  await expect(graph.locator('[data-feature="authority"] dd')).toHaveText('0.60');
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  const territory = evidence(page);
  await expect(territory.getByRole('heading', { name: 'Democratic Republic of Viet Nam' })).toBeVisible();
  await expect(territory.locator('.compass-numbers strong').nth(1)).toHaveText('+0.60');
});

test('opens a reference panel for Viet Nam during the competing 1949 governments', async ({ page }) => {
  await openAtlas(page, '?year=1949&view=network&node=ref:VNM&feature=authority');
  const graph = governmentEvidence(page);
  await expect(graph.getByRole('heading', { name: 'Democratic Republic of Viet Nam (geographic reference)', exact: true })).toBeVisible();
  await expect(graph.locator('[data-feature="authority"] dd')).toHaveText('0.39');
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  const territory = evidence(page);
  await expect(territory.locator('.compass-numbers strong').nth(1)).toHaveText('+0.39');
  await expect(territory.getByText('Present-day geographic reference', { exact: true })).toBeVisible();
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText(/The annual measurements describe the DRV only/)).toBeVisible();
});

test('shows Malaysia and Singapore measurements only on their dated or reference geography', async ({ page, request }) => {
  test.setTimeout(140_000);
  const dates = [1945, 1946, 1956, 1957, 1962, 1963, 1964, 1965];
  const frames: NetworkFrame[] = await Promise.all(dates.map(async (year) => {
    const response = await request.get(`data/network/${year}.json`);
    expect(response.ok()).toBeTruthy();
    return response.json();
  }));
  const byYear = new Map(frames.map((frame) => [frame.year, frame]));
  const historical = await (await request.get('data/world.json')).json();
  const combined = historical.boundaries.features.find((shape: { properties: { code: string; from: number } }) =>
    shape.properties.code === '820' && shape.properties.from === 19630916);
  expect(combined.properties).toMatchObject({ to: 19650808, territoryOnly: true });
  const reference = await (await request.get('data/compass-reference.json')).json();
  const malaysia = reference.features.filter((shape: { properties: { code: string } }) => shape.properties.code === 'MYS');
  expect(malaysia.map((shape: { properties: { label: string; referenceFrom?: number } }) =>
    [shape.properties.label, shape.properties.referenceFrom])).toEqual([['Peninsular Malaysia', undefined], ['Malaysian Borneo', 1964]]);

  for (const [year, id, name] of [
    [1945, 'ref:MYS', 'Peninsular Malaysia geographic reference'], [1946, 'gw:820', 'Malayan Union'],
    [1956, 'gw:820', 'Federation of Malaya under British protection'], [1957, 'gw:820', 'Federation of Malaya'],
    [1962, 'gw:830', 'Self-governing Singapore'], [1963, 'ref:SGP', 'Singapore · state of Malaysia'],
    [1964, 'ref:SGP', 'Singapore · state of Malaysia'], [1965, 'gw:830', 'Singapore'],
  ] as const) {
    const frame = byYear.get(year)!;
    const node = frame.nodes.find((item) => item.id === id)!;
    expect(node.label).toBe(name);
    expect(node.evidence.vdem?.record).toBe(year < 1962 ? '177' : '200');
    if (year === 1945) {
      expect(node.seat).toBeNull();
      expect(node.point[0]).toBeLessThan(105);
    }
    if (year === 1963 || year === 1964) {
      expect(frame.nodes.some((item) => item.id === 'gw:820')).toBe(false);
      expect(frame.nodes.find((item) => item.id === 'ref:MYS')?.evidence.vdem?.record).toBe('177');
    }
    await openAtlas(page, `?year=${year}&view=network&node=${id}&feature=authority`);
    const network = governmentEvidence(page);
    await expect(network.getByRole('heading', { name, exact: true })).toBeVisible();
    const reading = await network.locator('[data-feature="authority"] dd').innerText();
    await page.getByRole('button', { name: 'Territory', exact: true }).click();
    const territory = evidence(page);
    await expect(territory.getByRole('heading', { name, exact: true })).toBeVisible();
    if (id.startsWith('ref:')) await expect(territory.getByText('Present-day geographic reference', { exact: true })).toBeVisible();
    await expect(territory.locator('.compass-numbers strong').nth(1)).toHaveText(reading.startsWith('-') ? reading : `+${reading}`);
  }
});

test('retains Norway’s separate institutions through its independence frame', async ({ page }) => {
  await openAtlas(page, '?year=1904&view=network&node=ref:NOR&feature=sovereignty');
  const graph = governmentEvidence(page);
  await expect(graph.getByRole('heading', { name: 'Norway', exact: true })).toBeVisible();
  await expect(graph.getByText('Kristiania', { exact: true })).toBeVisible();
  await expect(graph.locator('[data-feature="sovereignty"] dd')).toHaveText('0.00');
  await expect(graph.locator('[data-feature="elected-legislature"] dd')).toHaveText('1.00');

  await yearField(page).press('ArrowRight');
  await expect(graph.locator('[data-feature="sovereignty"] dd')).toHaveText('1.00');
  await expect(graph.getByText('Kristiania', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(evidence(page).locator('[data-feature="sovereignty"] dd')).toHaveText('1.00');
});

test('preserves the 1941 Norwegian legislature source beside the withheld selection', async ({ page }) => {
  await openAtlas(page, '?year=1940&view=network&node=gw:385&feature=legislative-checks');
  const graph = governmentEvidence(page);
  const occupation = 'Norway under German occupation';
  await expect(graph.getByRole('heading', { name: occupation })).toBeVisible();
  await expect(graph.locator('[data-feature="legislative-checks"] dd')).toHaveText('0.72');

  await yearField(page).press('ArrowRight');
  await expect(graph.locator('[data-feature="legislative-checks"] dd')).toHaveText('—');
  await expect(graph.locator('[data-feature="sovereignty"] dd')).toHaveText('0.00');
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText('Original source value').locator('..')).toHaveText('Original source value · 0.73');

  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  const territory = evidence(page);
  await expect(territory.getByRole('heading', { name: occupation })).toBeVisible();
  await expect(territory.locator('[data-feature="legislative-checks"] dd')).toHaveText('—');
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText('Original source value').locator('..')).toHaveText('Original source value · 0.73');
});

test('preserves Ecuador’s 1978 suffrage originals until the new constitution takes effect', async ({ page }) => {
  await openAtlas(page, '?year=1978&view=network&node=gw:130&feature=female-suffrage');
  const graph = governmentEvidence(page);
  const territory = evidence(page);

  for (const [mode, panel] of [['Network', graph], ['Territory', territory]] as const) {
    await page.getByRole('button', { name: mode, exact: true }).click();
    await expect(panel.locator('[data-feature="female-suffrage"] dd')).toHaveText('—');
    await expect(panel.locator('[data-feature="male-suffrage"] dd')).toHaveText('—');
    await panel.getByText('Territory review', { exact: true }).click();
    await expect(panel.getByText('Original source value').locator('..')).toHaveText('Original source value · 1.00');
  }

  await yearField(page).press('ArrowRight');
  await expect(territory.locator('[data-feature="female-suffrage"] dd')).toHaveText('1.00');
  await expect(territory.locator('[data-feature="male-suffrage"] dd')).toHaveText('1.00');
  await page.getByRole('button', { name: 'Network', exact: true }).click();
  await expect(graph.locator('[data-feature="female-suffrage"] dd')).toHaveText('1.00');
  await expect(graph.locator('[data-feature="male-suffrage"] dd')).toHaveText('1.00');
});

test('follows Côte d’Ivoire’s dated colonial scope and competing national administrations', async ({ request }) => {
  const compass = await request.get('data/compass.json');
  expect(compass.ok()).toBeTruthy();
  const { frames } = await compass.json();
  const govt = async (year: number) => {
    const response = await request.get(`data/network/${year}.json`);
    expect(response.ok()).toBeTruthy();
    const frame: NetworkFrame = await response.json();
    return frame.nodes.find(({ id }) => id === 'gw:437');
  };

  const [protectorate, colony, federation, autonomy, republic, crisis] = await Promise.all([
    govt(1892), govt(1893), govt(1933), govt(1959), govt(1960), govt(2010),
  ]);
  expect(protectorate?.unit).toBeNull();
  expect(colony?.unit).toBe('CIV');
  expect(colony?.vector[10]).toBe(0);
  expect(federation?.label).toBe('Côte d’Ivoire within French West Africa');
  expect(federation?.vector[1]).toBe(frames[1933].units.CIV.y[0]);
  expect(autonomy?.vector[10]).toBe(0);
  expect(republic?.vector[10]).toBe(1);
  expect(crisis?.compass[0]).toMatchObject({ source: 'estimate' });
  expect(crisis?.economicAlternatives).toEqual(expect.arrayContaining([expect.arrayContaining([-0.75, 'gli', 'Laurent Gbagbo'])]));
  expect(frames[2010].units.CIV.x).toBeUndefined();
});

test('shows Ivorian colonial sovereignty evidence in both atlas views', async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto('?year=1959&view=network&node=gw:437&feature=sovereignty');
  const graph = governmentEvidence(page);
  await expect(graph.getByRole('heading', { name: 'Autonomous Republic of Côte d’Ivoire' })).toBeVisible({ timeout: 45_000 });
  await expect(graph.locator('[data-feature="sovereignty"] dd')).toHaveText('0.00');
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  const territory = evidence(page);
  await expect(territory.getByRole('heading', { name: 'Autonomous Republic of Côte d’Ivoire' })).toBeVisible();
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText(/External sovereignty remains zero/)).toBeVisible();
});

test('keeps Côte d’Ivoire’s reviewed economic coordinate comparable across 2020 and 2021', async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto('?year=2020&area=m49-384&feature=economic');
  const territory = evidence(page);
  await expect(territory.locator('.compass-numbers strong').first()).toHaveText('0.00', { timeout: 45_000 });
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText('Alternative economic reading').locator('..')).toHaveText('Alternative economic reading · 0.00 · Ouattara');
  await yearField(page).fill('2021');
  await yearField(page).press('Enter');
  await expect(territory.locator('.compass-numbers strong').first()).toHaveText('0.00');
  await expect(territory.getByText('Patrick Achi', { exact: true }).first()).toBeVisible();
  const compassEvidence = territory.getByRole('region', { name: 'Political compass evidence' });
  await expect(compassEvidence.getByRole('link', { name: /November 2021 implementation report/ })).toBeVisible();
});

test('keeps separately scoped Polish readings through partitions and occupation', async ({ page, request }) => {
  test.setTimeout(90_000);
  const years = [1815, 1816, 1867, 1917, 1918, 1937, 1938, 1939, 1944, 1945];
  const frames = new Map(await Promise.all(years.map(async (year) => {
    const response = await request.get(`data/network/${year}.json`);
    expect(response.ok()).toBeTruthy();
    return [year, await response.json() as NetworkFrame] as const;
  })));
  for (const year of [1815, 1816, 1867, 1917, 1939, 1944]) {
    const nodes = frames.get(year)!.nodes;
    expect(nodes.find(({ id }) => id === 'ref:POL')).toMatchObject({ unit: 'POL', geography: 'reference' });
    expect(nodes.some(({ id }) => id === 'gw:290')).toBe(false);
  }
  expect(frames.get(1816)!.nodes.some(({ id }) => id === 'gw:365')).toBe(true);
  expect(frames.get(1816)!.links.some(([a, b]) => a === 'gw:365' || b === 'gw:365')).toBe(true);
  for (const year of [1918, 1937, 1938, 1945]) {
    expect(frames.get(year)!.nodes.find(({ id }) => id === 'gw:290')).toMatchObject({ unit: 'POL', geography: 'cshapes' });
  }
  expect(frames.get(1937)!.nodes.find(({ id }) => id === 'gw:291')).toMatchObject({ label: 'Danzig', unit: null });
  expect(frames.get(1939)!.nodes.find(({ id }) => id === 'ref:POL')).toMatchObject({ label: 'Occupied Poland', seat: null });
  expect(frames.get(1944)!.nodes.find(({ id }) => id === 'ref:POL')).toMatchObject({
    label: 'Polish provisional institutions', seat: null, evidence: { vdem: { record: '17' } },
  });

  await openAtlas(page, '?year=1816&view=network&node=ref:POL&feature=civil-liberties');
  await expect(governmentEvidence(page).getByRole('heading', { name: 'Congress Poland', exact: true })).toBeVisible();
  await expect(governmentEvidence(page).getByText('Warsaw', { exact: true })).toBeVisible();
  const civilLiberties = await governmentEvidence(page).locator('[data-feature="civil-liberties"] dd').textContent();
  expect(civilLiberties).not.toBe('—');
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(evidence(page).locator('[data-feature="civil-liberties"] dd')).toHaveText(civilLiberties!);
  await page.getByLabel('Color by').selectOption('authority');
  await expect(evidence(page).getByText('Present-day geographic reference', { exact: true })).toBeVisible();

  await openAtlas(page, '?year=1944&view=network&node=ref:POL&feature=civil-liberties');
  await expect(governmentEvidence(page).getByRole('heading', { name: 'Polish provisional institutions', exact: true })).toBeVisible();
  await expect(governmentEvidence(page).getByText('Area locator · seat undocumented')).toBeVisible();
  await expect(governmentEvidence(page).locator('[data-feature="civil-liberties"] dd')).toHaveText('0.28');
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(evidence(page).locator('[data-feature="civil-liberties"] dd')).toHaveText('0.28');
  await page.getByLabel('Color by').selectOption('authority');
  await expect(evidence(page).getByText('Present-day geographic reference', { exact: true })).toBeVisible();
});

test('shows Uganda’s pre-independence features on the protectorate in both views', async ({ page }) => {
  await openAtlas(page, '?year=1894&view=network&node=gw:500&feature=sovereignty');
  const graph = governmentEvidence(page);
  const area = evidence(page);
  await expect(graph.getByRole('heading', { name: 'Uganda Protectorate', exact: true })).toBeVisible();
  await expect(graph.getByText('Kampala', { exact: true })).toBeVisible();
  await expect(graph.locator('[data-feature="sovereignty"] dd')).toHaveText('0.00');
  await expect(graph.locator('[data-feature="civil-liberties"] dd')).toHaveText('—');
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(area.getByRole('heading', { name: 'Uganda Protectorate', exact: true })).toBeVisible();
  await expect(area.locator('[data-feature="sovereignty"] dd')).toHaveText('0.00');
  await expect(area.locator('[data-feature="civil-liberties"] dd')).toHaveText('—');
});

test('retains Uganda’s originals during Obote’s constitutional takeover in both views', async ({ page }) => {
  await openAtlas(page, '?year=1966&view=network&node=gw:500&feature=electoral-index');
  const graph = governmentEvidence(page);
  const area = evidence(page);
  const field = (panel: typeof graph, feature: string) => panel.locator(`[data-feature="${feature}"] dd`);
  await expect(field(graph, 'electoral-index')).toHaveText('—');
  await expect(field(graph, 'elected-executive')).toHaveText('—');
  await expect(field(graph, 'elected-legislature')).toHaveText('0.00');
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText('Original source value').locator('..')).toHaveText('Original source value · 0.17');
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(field(area, 'electoral-index')).toHaveText('—');
  await expect(field(area, 'elected-executive')).toHaveText('—');
  await area.getByText('Territory review', { exact: true }).click();
  await expect(area.getByText('Original source value').locator('..')).toHaveText('Original source value · 0.17');
  await yearField(page).press('ArrowRight');
  await expect(area.getByText('Original source value').locator('..')).toHaveText('Original source value · 0.50');
  await expect(field(area, 'elected-legislature')).toHaveText('1.00');
});

test('preserves Laos’s historical sovereignty and independence evidence in both views', async ({ page }) => {
  const graph = governmentEvidence(page);
  const territory = evidence(page);

  await openAtlas(page, '?year=1892&view=network&node=ref:LAO&feature=sovereignty');
  await expect(graph.getByRole('heading', { name: 'Laos · historical geographic reference', exact: true })).toBeVisible();
  await expect(graph.getByText('Area locator · seat undocumented')).toBeVisible();
  await expect(graph.locator('[data-feature="sovereignty"] dd')).toHaveText('—');
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText('Original source value').locator('..')).toHaveText('Original source value · 1.00');
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(territory.locator('[data-feature="sovereignty"] dd')).toHaveText('—');
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText('Original source value').locator('..')).toHaveText('Original source value · 1.00');

  await openAtlas(page, '?year=1953&view=network&node=gw:812&feature=sovereignty');
  await expect(graph.getByRole('heading', { name: 'Independent Kingdom of Laos', exact: true })).toBeVisible();
  await expect(graph.locator('[data-feature="economic"] dd')).toHaveText('0.75');
  await expect(graph.locator('[data-feature="sovereignty"] dd')).toHaveText('—');
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText('Original source value').locator('..')).toHaveText('Original source value · 0.00');
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(territory.locator('[data-feature="sovereignty"] dd')).toHaveText('—');
  await yearField(page).press('ArrowRight');
  await expect(territory.locator('[data-feature="sovereignty"] dd')).toHaveText('1.00');
});

test('uses Laos’s reviewed 2026 estimate and implemented economic programme in both views', async ({ page }) => {
  await openAtlas(page, '?year=2026&view=network&node=ref:LAO&feature=authority');
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  await expect(graph.getByRole('heading', { name: 'Lao PDR', exact: true })).toBeVisible();
  await expect(graph.locator('[data-feature="economic"] dd')).toHaveText('-0.75');
  await expect(graph.locator('[data-feature="authority"] dd')).toHaveText('≈0.27');
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText(/Reviewed estimate from 2025/)).toBeVisible();
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(territory.locator('.compass-numbers strong').first()).toHaveText('-0.75');
  await expect(territory.locator('.compass-numbers strong').nth(1)).toHaveText(/≈\+?0\.27/);
});

test('preserves Oman’s consultative Shura evidence across the 2011 lawmaking transition', async ({ page }) => {
  await openAtlas(page, '?year=2010&view=network&node=gw:698&feature=elected-legislature');
  const graph = governmentEvidence(page);
  await expect(graph.locator('[data-feature="elected-legislature"] dd')).toHaveText('—');
  await expect(graph.locator('[data-feature="female-suffrage"] dd')).toHaveText('1.00');
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText('Original source value').locator('..')).toHaveText('Original source value · 1.00');

  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  const territory = evidence(page);
  await expect(territory.locator('[data-feature="elected-legislature"] dd')).toHaveText('—');
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText('Original source value').locator('..')).toHaveText('Original source value · 1.00');
  await yearField(page).press('ArrowRight');
  await expect(territory.locator('[data-feature="elected-legislature"] dd')).toHaveText('1.00');
  await page.getByRole('button', { name: 'Network', exact: true }).click();
  await expect(graph.locator('[data-feature="elected-legislature"] dd')).toHaveText('1.00');
});

test('keeps Philippine features aligned across colonial and occupation boundaries', async ({ page, request }) => {
  test.setTimeout(90_000);
  const dates = [1897, 1898, 1899, 1900, 1901, 1935, 1941, 1942, 1943, 1944, 1945, 1946];
  const frames = new Map(await Promise.all(dates.map(async (year) => {
    const response = await request.get(`data/network/${year}.json`);
    expect(response.ok()).toBeTruthy();
    return [year, await response.json() as NetworkFrame] as const;
  })));
  for (const year of [1898, 1899, 1942, 1943, 1944]) {
    const nodes = frames.get(year)!.nodes;
    expect(nodes.find(({ id }) => id === 'ref:PHL')).toMatchObject({ unit: 'PHL', geography: 'reference', seat: null });
    expect(nodes.some(({ id }) => id === 'gw:840')).toBe(false);
  }
  for (const year of [1897, 1900, 1901, 1935, 1941, 1945, 1946]) {
    const frame = frames.get(year)!;
    const node = frame.nodes.find(({ id }) => id === 'gw:840');
    expect(node).toMatchObject({ unit: 'PHL', geography: 'cshapes' });
    expect(node!.vector).toEqual(frame.coveredReferences!.PHL.vector);
  }
  expect(frames.get(1900)!.nodes.find(({ id }) => id === 'gw:840')?.label).toBe('Philippine Islands under U.S. military administration');
  expect(frames.get(1901)!.nodes.find(({ id }) => id === 'gw:840')?.label).toBe('U.S. Insular Government of the Philippine Islands');
  expect(frames.get(1945)!.nodes.find(({ id }) => id === 'gw:840')?.label).toBe('Restored Commonwealth of the Philippines');

  await openAtlas(page, '?year=1944&view=network&node=ref:PHL&feature=civil-liberties');
  const graph = governmentEvidence(page);
  await expect(graph.getByRole('heading', { name: 'Philippine Islands during occupation and Commonwealth restoration', exact: true })).toBeVisible();
  await expect(graph.getByText('Area locator · seat undocumented')).toBeVisible();
  await expect(graph.locator('[data-feature="civil-liberties"] dd')).toHaveText('0.07');
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  const area = evidence(page);
  await expect(area.locator('[data-feature="civil-liberties"] dd')).toHaveText('0.07');
  await page.getByLabel('Color by').selectOption('authority');
  await expect(area.getByText('Present-day geographic reference', { exact: true })).toBeVisible();
});

test('joins Piedmont–Sardinia within its dated source extent and retains separate Italian series', async ({ request }) => {
  const compass = await request.get('data/compass.json');
  expect(compass.ok()).toBeTruthy();
  const { frames } = await compass.json();
  const frame = async (year: number): Promise<NetworkFrame> => {
    const response = await request.get(`data/network/${year}.json`);
    expect(response.ok()).toBeTruthy();
    return response.json();
  };
  const [restored, enlargement, unification, capitalTransfer, wartime] = await Promise.all([
    frame(1816), frame(1859), frame(1861), frame(1865), frame(1944),
  ]);
  expect(restored.nodes.find(({ id }) => id === 'gw:10023')).toMatchObject({
    label: 'Kingdom of Piedmont–Sardinia', unit: 'vdem-373', seat: 'Turin',
    evidence: { vdem: { record: '373' }, lied: { record: '325/373' } },
  });
  expect(enlargement.nodes.some(({ id }) => id === 'gw:10023')).toBeFalsy();
  expect(frames[1859].units['vdem-373'].y[3]).toBe('SPD');
  expect(unification.nodes.some(({ id }) => id === 'gw:325')).toBeFalsy();
  const firstKingdom = unification.nodes.find(({ id }) => id === 'ref:ITA');
  expect(firstKingdom).toMatchObject({ label: 'Kingdom of Italy', geography: 'reference', seat: 'Turin' });
  expect(firstKingdom?.vector[1]).toBe(-0.202);
  expect(unification.nodes.find(({ id }) => id === 'gw:327')?.unit).toBe('VAT');
  expect(capitalTransfer.nodes.find(({ id }) => id === 'gw:325')).toMatchObject({ seat: 'Florence' });
  expect(wartime.nodes.find(({ id }) => id === 'gw:325')).toMatchObject({
    unit: 'ITA', institutionUnit: 'ITA', label: 'Italy during divided wartime rule',
  });
  expect(wartime.nodes.find(({ id }) => id === 'ref:VAT')?.unit).toBe('VAT');
  expect(wartime.nodes.find(({ id }) => id === 'ref:SMR')?.unit).toBe('SMR');
  expect(frames[2020].units.ITA.x.slice(0, 2)).toEqual([-0.75, 'policy']);
  expect(frames[2021].units.ITA.x.slice(0, 2)).toEqual([-0.75, 'policy']);
  expect(frames[2022].units.ITA.economicAlternatives[0].slice(0, 2)).toEqual([0.18, 'parlgov']);
});

test('shows divided wartime Italy and an independent microstate in both atlas views', async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto('?year=1944&view=network&node=gw:325&feature=authority');
  const graph = governmentEvidence(page);
  await expect(graph.getByRole('heading', { name: 'Italy during divided wartime rule' })).toBeVisible({ timeout: 45_000 });
  await expect(graph.locator('[data-feature="authority"] dd')).toHaveText('0.34');
  await graph.getByText('Feature sources', { exact: true }).click();
  await expect(graph.getByText(/held different and changing areas/)).toBeVisible();

  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  const territory = evidence(page);
  await expect(territory.getByRole('heading', { name: 'Italy during divided wartime rule' })).toBeVisible();
  await expect(territory.locator('.compass-numbers strong').nth(1)).toHaveText('+0.34');
  await territory.getByText('Liberty–authority evidence', { exact: true }).click();
  await expect(territory.getByText(/held different and changing areas/)).toBeVisible();

  await page.getByLabel('Explore a territory').selectOption('m49-336');
  await expect(territory.getByRole('heading', { name: /Holy See|Vatican/ })).toBeVisible();
  await page.getByRole('button', { name: 'Network', exact: true }).click();
  await expect(graph.getByRole('heading', { name: 'Vatican' })).toBeVisible();
});

test('preserves Italy’s original 1945 suffrage reading alongside the legal right in both atlas views', async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto('?year=1945&view=network&node=gw:325&feature=female-suffrage');
  const graph = governmentEvidence(page);
  await expect(graph.locator('[data-feature="female-suffrage"] dd')).toHaveText('—', { timeout: 45_000 });
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText('Original source value').locator('..')).toHaveText('Original source value · 0.00');
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  const territory = evidence(page);
  await expect(territory.locator('[data-feature="female-suffrage"] dd')).toHaveText('—');
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText(/Italian law extended the vote/)).toBeVisible();
});

test('shows the Upper Volta source gap and the restored French territory in both views', async ({ page }) => {
  await openAtlas(page, '?year=1946&view=network&node=ref:BFA&feature=authority');
  const graph = governmentEvidence(page);
  const partition = 'Upper Volta districts under partition';
  await expect(graph.getByRole('heading', { name: partition })).toBeVisible();
  await expect(graph.getByText('Area locator · seat undocumented')).toBeVisible();
  await expect(graph.locator('[data-feature="authority"] dd')).toHaveText(/^≈-?\d+\.\d{2}$/);
  await expect(graph.locator('[data-feature="sovereignty"] dd')).toHaveText('—');
  await expect(graph.getByText('Land neighbors (0)')).toBeVisible();
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText(/No pooled country-scale direct measure/)).toBeVisible();

  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  const territory = evidence(page);
  await expect(territory.getByRole('heading', { name: partition })).toBeVisible();
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText(/No pooled country-scale direct measure/)).toBeVisible();

  await openAtlas(page, '?year=1947&node=gw:439&feature=sovereignty');
  await expect(territory.getByRole('heading', { name: 'French Upper Volta' })).toBeVisible();
  await expect(territory.locator('[data-feature="sovereignty"] dd')).toHaveText('0.00');
  await page.getByRole('button', { name: 'Network', exact: true }).click();
  await expect(graph.getByRole('heading', { name: 'French Upper Volta' })).toBeVisible();
  await expect(graph.getByText('Ouagadougou', { exact: true })).toBeVisible();
  await expect(graph.locator('[data-feature="sovereignty"] dd')).toHaveText('0.00');
});

test('keeps New Zealand colonial features and documented seats in scope', async ({ page, request }) => {
  test.setTimeout(90_000);
  const dates = [1839, 1840, 1841, 1864, 1865, 1885, 1886, 1906, 1907, 1952, 1953, 2026];
  const frames = new Map(await Promise.all(dates.map(async (year) => {
    const response = await request.get(`data/network/${year}.json`);
    expect(response.ok()).toBeTruthy();
    return [year, await response.json() as NetworkFrame] as const;
  })));
  const early = [1839, 1840, 1841, 1864, 1865, 1885].map((year) =>
    frames.get(year)!.nodes.find(({ id }) => id === 'ref:NZL'));
  expect(early.map((node) => node?.seat)).toEqual([null, 'Ōkiato (Crown administration)', 'Auckland', 'Auckland', 'Wellington', 'Wellington']);
  expect(early[2]?.evidence.vdem.record).toBe('185');
  for (const year of [1886, 1906, 1907, 1952, 1953]) {
    const frame = frames.get(year)!;
    const node = frame.nodes.find(({ id }) => id === 'gw:920');
    expect(node).toMatchObject({ unit: 'NZL', geography: 'cshapes', seat: 'Wellington' });
    expect(node!.vector).toEqual(frame.coveredReferences!.NZL.vector);
  }
  expect(frames.get(1906)!.nodes.find(({ id }) => id === 'gw:920')?.label).toBe('Colony of New Zealand');
  expect(frames.get(1907)!.nodes.find(({ id }) => id === 'gw:920')?.label).toBe('Dominion of New Zealand');
  for (const unit of ['COK', 'NIU', 'TKL', 'WSM']) {
    expect(frames.get(2026)!.nodes.find(({ id }) => id === `ref:${unit}`)?.unit).toBe(unit);
  }

  await openAtlas(page, '?year=1886&view=network&node=gw:920&feature=judicial-checks');
  const graph = governmentEvidence(page);
  await expect(graph.getByRole('heading', { name: 'Colony of New Zealand', exact: true })).toBeVisible();
  await expect(graph.locator('[data-feature="judicial-checks"] dd')).toHaveText('0.92');
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(evidence(page).locator('[data-feature="judicial-checks"] dd')).toHaveText('0.92');
});

test('keeps Guinea source scope aligned through colonial and independent geography', async ({ page, request }) => {
  test.setTimeout(90_000);
  const years = [1893, 1894, 1897, 1898, 1900, 1918, 1919, 1957, 1958];
  const frames = new Map(await Promise.all(years.map(async (year) => {
    const response = await request.get(`data/network/${year}.json`);
    expect(response.ok()).toBeTruthy();
    return [year, await response.json() as NetworkFrame] as const;
  })));
  for (const year of [1893, 1894, 1897, 1898, 1900, 1918]) {
    const nodes = frames.get(year)!.nodes;
    expect(nodes.find(({ id }) => id === 'ref:GIN')).toMatchObject({ unit: 'GIN', geography: 'reference' });
    expect(nodes.some(({ id }) => id === 'gw:438')).toBe(false);
  }
  expect(frames.get(1897)!.nodes.find(({ id }) => id === 'ref:GIN')?.seat).toBeNull();
  expect(frames.get(1900)!.nodes.find(({ id }) => id === 'ref:GIN')).toMatchObject({
    seat: 'Conakry (French colonial administration)', evidence: { vdem: { record: '63' } },
  });
  for (const year of [1919, 1957, 1958]) {
    const frame = frames.get(year)!;
    const node = frame.nodes.find(({ id }) => id === 'gw:438');
    expect(node).toMatchObject({ unit: 'GIN', geography: 'cshapes' });
    expect(node!.vector).toEqual(frame.coveredReferences!.GIN.vector);
    expect(frame.nodes.find(({ id }) => id === 'gw:404')?.unit).not.toBe('GIN');
  }

  await openAtlas(page, '?year=1900&view=network&node=ref:GIN&feature=civil-liberties');
  const graph = governmentEvidence(page);
  await expect(graph.getByRole('heading', { name: 'French Guinea during colonial boundary changes', exact: true })).toBeVisible();
  await expect(graph.locator('[data-feature="civil-liberties"] dd')).toHaveText('0.29');
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  const area = evidence(page);
  await expect(area.locator('[data-feature="civil-liberties"] dd')).toHaveText('0.29');
  await page.getByLabel('Color by').selectOption('authority');
  await expect(area.getByText('Present-day geographic reference', { exact: true })).toBeVisible();
});

test('preserves the national UK node through the Irish transition and on the modern reference', async ({ request }) => {
  const frames = await Promise.all([1920, 1922, 1924, 2026].map(async (year) => {
    const response = await request.get(`data/network/${year}.json`);
    expect(response.ok()).toBeTruthy();
    return await response.json() as NetworkFrame;
  }));
  const [union, partition, afterPartition, modern] = frames;
  expect(union.nodes.find(({ unit }) => unit === 'GBR')).toMatchObject({ id: 'gw:200' });
  expect(union.nodes.find(({ unit }) => unit === 'IRL')).toMatchObject({ id: 'ref:IRL', seat: 'Dublin' });
  expect(partition.nodes.find(({ unit }) => unit === 'GBR')).toMatchObject({
    id: 'ref:GBR', seat: 'London', label: 'United Kingdom institutions during the Irish transition',
  });
  expect(partition.nodes.find(({ unit }) => unit === 'IRL')).toMatchObject({ id: 'gw:205', seat: 'Dublin' });
  expect(afterPartition.nodes.find(({ unit }) => unit === 'GBR')).toMatchObject({ id: 'gw:200' });
  expect(modern.nodes.find(({ unit }) => unit === 'GBR')).toMatchObject({
    id: 'ref:GBR', seat: 'London', label: 'United Kingdom of Great Britain and Northern Ireland',
  });
});

test('keeps Ghana coastal and colonial features distinct from the Togoland union', async ({ page, request }) => {
  test.setTimeout(90_000);
  const years = [1885, 1886, 1901, 1902, 1918, 1919, 1955, 1956, 1957];
  const frames = new Map(await Promise.all(years.map(async (year) => {
    const response = await request.get(`data/network/${year}.json`);
    expect(response.ok()).toBeTruthy();
    return [year, await response.json() as NetworkFrame] as const;
  })));
  for (const year of [1885, 1886, 1901, 1902, 1918, 1956]) {
    const frame = frames.get(year)!;
    expect(frame.nodes.find(({ id }) => id === 'ref:GHA')).toMatchObject({ unit: 'GHA', geography: 'reference' });
    expect(frame.nodes.some(({ id }) => id === 'gw:452')).toBe(false);
  }
  expect(frames.get(1901)!.nodes.find(({ id }) => id === 'ref:GHA')?.seat).toBeNull();
  expect(frames.get(1902)!.nodes.find(({ id }) => id === 'ref:GHA')).toMatchObject({
    label: 'Coastal Gold Coast administration', seat: 'Accra (British colonial administration)',
    evidence: { vdem: { record: '7' } },
  });
  expect(frames.get(1956)!.nodes.find(({ id }) => id === 'ref:GHA')?.label)
    .toBe('Gold Coast before union with British Togoland');
  for (const [year, label] of [[1919, 'Gold Coast colonial administration'], [1955, 'Gold Coast colonial administration'], [1957, 'Ghana']] as const) {
    const frame = frames.get(year)!;
    const node = frame.nodes.find(({ id }) => id === 'gw:452');
    expect(node).toMatchObject({ unit: 'GHA', label, geography: 'cshapes' });
    expect(node!.vector).toEqual(frame.coveredReferences!.GHA.vector);
  }
  for (const year of [1955, 1956, 1957]) {
    expect(frames.get(year)!.nodes.find(({ id }) => id === 'gw:461')?.unit).not.toBe('GHA');
  }

  await openAtlas(page, '?year=1902&view=network&node=ref:GHA&feature=civil-liberties');
  const graph = governmentEvidence(page);
  await expect(graph.getByRole('heading', { name: 'Coastal Gold Coast administration' })).toBeVisible();
  await expect(graph.locator('[data-feature="civil-liberties"] dd')).toHaveText('0.51');
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  const area = evidence(page);
  await expect(area.locator('[data-feature="civil-liberties"] dd')).toHaveText('0.51');
  await page.getByLabel('Color by').selectOption('authority');
  await expect(area.getByText('Present-day geographic reference', { exact: true })).toBeVisible();
});

test('preserves Wallachian, Romanian wartime and national evidence at the scoped seats', async ({ request }) => {
  const years = [1859, 1862, 1879, 1916, 1919, 1941, 1948];
  const frames = await Promise.all(years.map(async (year) => {
    const response = await request.get(`data/network/${year}.json`);
    expect(response.ok()).toBeTruthy();
    return await response.json() as NetworkFrame;
  }));
  const [wallachia, united, dated, wartime, settlement, occupation, republic] =
    frames.map(({ nodes }) => nodes.find(({ unit }) => unit === 'ROU'));
  expect(wallachia).toMatchObject({
    id: 'ref:ROU', seat: 'Bucharest', label: 'Wallachia during the personal union with Moldavia',
  });
  expect(united).toMatchObject({ id: 'ref:ROU', label: 'United Principalities of Moldavia and Wallachia' });
  expect(dated).toMatchObject({ id: 'gw:360', seat: 'Bucharest' });
  expect(wartime).toMatchObject({ id: 'gw:360', seat: 'Iași' });
  expect(settlement).toMatchObject({ id: 'ref:ROU', label: 'Kingdom of Romania during the territorial settlement' });
  expect(occupation).toMatchObject({ id: 'ref:ROU', label: 'Romanian wartime institutions' });
  expect(republic).toMatchObject({ id: 'gw:360' });
});

test('keeps the western award and British Guiana feature dates scoped to Guyana', async ({ page, request }) => {
  test.setTimeout(90_000);
  const years = [1830, 1831, 1885, 1886, 1892, 1898, 1899, 1900, 1953, 1965, 1966];
  const frames = new Map(await Promise.all(years.map(async (year) => {
    const response = await request.get(`data/network/${year}.json`);
    expect(response.ok()).toBeTruthy();
    return [year, await response.json() as NetworkFrame] as const;
  })));
  for (const year of [1830, 1831, 1885, 1886, 1892, 1898]) {
    const frame = frames.get(year)!;
    expect(frame.nodes.find(({ id }) => id === 'ref:GUY')).toMatchObject({ unit: 'GUY', geography: 'reference' });
    expect(frame.nodes.some(({ id }) => id === 'gw:110')).toBe(false);
  }
  expect(frames.get(1830)!.nodes.find(({ id }) => id === 'ref:GUY')?.seat).toBeNull();
  const colonialReference = frames.get(1892)!.nodes.find(({ id }) => id === 'ref:GUY');
  expect(colonialReference).toMatchObject({
    seat: 'Georgetown (British colonial administration)', evidence: { lied: { record: '110/166' } },
  });
  for (const [year, label] of [[1899, 'British Guiana'], [1900, 'British Guiana'], [1965, 'British Guiana'], [1966, 'Guyana']] as const) {
    const frame = frames.get(year)!;
    const node = frame.nodes.find(({ id }) => id === 'gw:110');
    expect(node).toMatchObject({ label, unit: 'GUY', geography: 'cshapes' });
    expect(node!.vector).toEqual(frame.coveredReferences!.GUY.vector);
    expect(frame.nodes.find(({ id }) => id === 'gw:101')?.unit).not.toBe('GUY');
    expect(frame.nodes.find(({ id }) => id === 'gw:115')?.unit).not.toBe('GUY');
  }
  expect(frames.get(1900)!.nodes.find(({ id }) => id === 'gw:110')?.evidence?.vdem?.record).toBe('166');

  await openAtlas(page, '?year=1892&view=network&node=ref:GUY&feature=sovereignty');
  const graph = governmentEvidence(page);
  await expect(graph.getByRole('heading', { name: 'British Guiana geographic reference before the 1899 award' })).toBeVisible();
  await expect(graph.locator('[data-feature="sovereignty"] dd')).toHaveText('0.00');
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  const area = evidence(page);
  await expect(area.locator('[data-feature="sovereignty"] dd')).toHaveText('0.00');
  await page.getByLabel('Color by').selectOption('authority');
  await expect(area.getByText('Present-day geographic reference', { exact: true })).toBeVisible();
});

test('keeps the separately measured Belarusian SSR alongside the dated USSR', async ({ request }) => {
  const [lateSoviet, sovereignty, independence] = await Promise.all([1989, 1990, 1991].map(async (year) => {
    const response = await request.get(`data/network/${year}.json`);
    expect(response.ok()).toBeTruthy();
    return await response.json() as NetworkFrame;
  }));
  expect(lateSoviet.nodes.find(({ unit }) => unit === 'BLR')).toBeUndefined();
  expect(sovereignty.nodes.find(({ id }) => id === 'gw:365')).toMatchObject({
    geography: 'cshapes', evidence: { lied: { scope: 'USSR' } },
  });
  const republic = sovereignty.nodes.find(({ unit }) => unit === 'BLR');
  expect(republic).toMatchObject({
    id: 'ref:BLR', geography: 'reference', seat: 'Minsk', evidence: { vdem: { record: '107' } },
  });
  expect(republic?.vector[1]).toBe(-0.370);
  expect(republic?.evidence.lied).toBeUndefined();
  expect(independence.nodes.find(({ unit }) => unit === 'BLR')).toMatchObject({
    id: 'gw:370', geography: 'cshapes', label: 'Belarus during the transition to independence',
    evidence: { lied: { record: '370/107' } },
  });
});

test('preserves Senegal’s colonial suffrage readings and originals across 1956', async ({ page }) => {
  await openAtlas(page, '?year=1955&view=network&node=gw:433&feature=female-suffrage');
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  const femaleSuffrage = '[data-feature="female-suffrage"] dd';
  await expect(graph.getByRole('heading', { name: 'French overseas territory of Senegal' })).toBeVisible();
  await expect(graph.getByText('Saint-Louis (Senegal administration)', { exact: true })).toBeVisible();
  await expect(graph.locator(femaleSuffrage)).toHaveText('—');
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText('Original source value').locator('..')).toHaveText('Original source value · 1.00');
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(territory.locator(femaleSuffrage)).toHaveText('—');
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText('Original source value').locator('..')).toHaveText('Original source value · 1.00');
  await yearField(page).press('ArrowRight');
  await expect(territory.locator(femaleSuffrage)).toHaveText('1.00');
  await page.getByRole('button', { name: 'Network', exact: true }).click();
  await expect(graph.locator(femaleSuffrage)).toHaveText('1.00');
});

test('exposes Senegal’s 1959 component separately from the Mali Federation', async ({ page }) => {
  await openAtlas(page, '?year=1959&view=network&node=ref:SEN&feature=authority');
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  const name = 'Senegal component of the Mali Federation';
  await expect(graph.getByRole('heading', { name, exact: true })).toBeVisible();
  await expect(graph.getByText('Dakar (Senegal component)', { exact: true })).toBeVisible();
  await expect(graph.locator('[data-feature="authority"] dd')).toHaveText('0.37');
  await expect(graph.getByText('Land neighbors (0)', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(territory.getByRole('heading', { name, exact: true })).toBeVisible();
  await expect(territory.locator('.compass-numbers strong').nth(1)).toHaveText('+0.37');
});

test('uses Senegal’s reviewed 2026 policy and labeled authority estimate in both views', async ({ page }) => {
  await openAtlas(page, '?year=2026&view=network&node=ref:SEN&feature=economic');
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  await expect(graph.getByRole('heading', { name: 'Senegal', exact: true })).toBeVisible();
  await expect(graph.locator('[data-feature="economic"] dd')).toHaveText('-0.38');
  await expect(graph.locator('[data-feature="authority"] dd')).toHaveText(/^≈/);
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText(/nationwide groundnut price floor in use/)).toBeVisible();
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(territory.locator('.compass-numbers strong').first()).toHaveText('-0.38');
  await expect(territory.locator('.compass-numbers strong').nth(1)).toHaveText(/^≈/);
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText(/nationwide groundnut price floor in use/)).toBeVisible();
});

test('keeps Syria mandate states and the UAR regional reading on their own scopes', async ({ page, request }) => {
  test.setTimeout(90_000);
  const years = [1917, 1918, 1919, 1920, 1922, 1938, 1939, 1945, 1946, 1957, 1958, 1959, 1960, 1961, 1967, 2011, 2025];
  const frames = new Map(await Promise.all(years.map(async (year) => {
    const response = await request.get(`data/network/${year}.json`);
    expect(response.ok()).toBeTruthy();
    return [year, await response.json() as NetworkFrame] as const;
  })));
  for (const year of [1917, 1918, 1919, 1920, 1922, 1938]) {
    const frame = frames.get(year)!;
    expect(frame.nodes.find(({ id }) => id === 'ref:SYR')).toMatchObject({ unit: 'SYR', geography: 'reference' });
    expect(frame.nodes.some(({ id }) => id === 'gw:652')).toBe(false);
    expect(frame.nodes.some(({ id }) => id === 'gw:640')).toBe(true);
  }
  expect(frames.get(1917)!.nodes.find(({ id }) => id === 'ref:SYR')?.seat).toBeNull();
  expect(frames.get(1918)!.nodes.find(({ id }) => id === 'ref:SYR')?.seat).toBe('Damascus (Arab administration)');
  expect(frames.get(1945)!.nodes.find(({ id }) => id === 'gw:652')).toMatchObject({
    label: 'Syrian Republic before French troop withdrawal', unit: 'SYR', compass: [{ source: 'gli' }, { source: 'vdem' }],
  });
  for (const year of [1939, 1946, 1957, 1958, 1959, 1960, 1961, 1967, 2011]) {
    const frame = frames.get(year)!;
    const node = frame.nodes.find(({ id }) => id === 'gw:652');
    expect(node).toMatchObject({ unit: 'SYR', geography: 'cshapes' });
    expect(node!.vector).toEqual(frame.coveredReferences!.SYR.vector);
    expect(frame.nodes.find(({ id }) => id === 'gw:651')?.unit).not.toBe('SYR');
    expect(frame.nodes.find(({ id }) => id === 'gw:660')?.unit).not.toBe('SYR');
  }
  for (const year of [1958, 1959, 1960]) {
    const node = frames.get(year)!.nodes.find(({ id }) => id === 'gw:652');
    expect(node!.label).toBe('Syrian Region of the United Arab Republic');
    expect(node!.vector[0]).toBe(-0.75);
  }
  expect(frames.get(1961)!.nodes.find(({ id }) => id === 'gw:652')!.vector[0]).toBe(0.75);
  expect(frames.get(2025)!.nodes.find(({ id }) => id === 'ref:SYR')?.label)
    .toBe('Syria transitional administration geographic reference');

  await openAtlas(page, '?year=1922&view=network&node=ref:SYR&feature=civil-liberties');
  const graph = governmentEvidence(page);
  await expect(graph.getByRole('heading', { name: 'Syrian Federation geographic reference' })).toBeVisible();
  await expect(graph.locator('[data-feature="civil-liberties"] dd')).toHaveText('0.26');
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(evidence(page).locator('[data-feature="civil-liberties"] dd')).toHaveText('0.26');
  await page.getByLabel('Color by').selectOption('authority');
  await expect(evidence(page).getByText('Present-day geographic reference', { exact: true })).toBeVisible();
});

test('keeps Cambodian institutions separate from the wartime outline covering Thai-administered districts', async ({ request }) => {
  const [royalCourt, protectorate, beforeWar, occupation, restoration, independent] = await Promise.all(
    [1862, 1907, 1940, 1945, 1947, 1953].map(async (year) => {
      const response = await request.get(`data/network/${year}.json`);
      expect(response.ok()).toBeTruthy();
      return await response.json() as NetworkFrame;
    }),
  );
  expect(royalCourt.nodes.find(({ unit }) => unit === 'KHM')).toMatchObject({
    id: 'ref:KHM', seat: 'Oudong', evidence: { lied: { record: '811/55' } },
  });
  expect(protectorate.nodes.find(({ unit }) => unit === 'KHM')).toMatchObject({
    id: 'gw:811', seat: 'Phnom Penh', evidence: { vdem: { record: '55' } },
  });
  expect(beforeWar.nodes.find(({ unit }) => unit === 'KHM')?.id).toBe('gw:811');
  expect(occupation.nodes.some(({ id }) => id === 'gw:811')).toBe(false);
  const wartimeNode = occupation.nodes.find(({ unit }) => unit === 'KHM');
  expect(wartimeNode).toMatchObject({ id: 'ref:KHM', seat: 'Phnom Penh', geography: 'reference' });
  expect(wartimeNode?.vector[1]).toBe(0.676);
  expect(restoration.nodes.find(({ unit }) => unit === 'KHM')?.id).toBe('gw:811');
  expect(independent.nodes.find(({ unit }) => unit === 'KHM')).toMatchObject({
    id: 'gw:811', label: 'Independent Kingdom of Cambodia',
  });
});

test('keeps Uruguay’s provisional sovereignties separate across the 1828 treaty', async ({ page }) => {
  await openAtlas(page, '?year=1827&view=network&node=ref:URY&feature=sovereignty');
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  const sovereignty = '[data-feature="sovereignty"] dd';
  await expect(graph.getByRole('heading', { name: 'Provincia Oriental during the Cisplatine War' })).toBeVisible();
  await expect(graph.getByText('Area locator · seat undocumented')).toBeVisible();
  await expect(graph.locator(sovereignty)).toHaveText('—');
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText('Original source value').locator('..')).toHaveText('Original source value · 1.00');
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(territory.locator(sovereignty)).toHaveText('—');
  await yearField(page).press('ArrowRight');
  await expect(territory.getByRole('heading', { name: 'Provisional Eastern State of Uruguay' })).toBeVisible();
  await expect(territory.locator(sovereignty)).toHaveText('1.00');
  await page.getByRole('button', { name: 'Network', exact: true }).click();
  await expect(graph.locator(sovereignty)).toHaveText('1.00');
});

test('shows Uruguay’s 1984 election and actual 1985 transfer in both views', async ({ page }) => {
  await openAtlas(page, '?year=1984&view=network&node=gw:165&feature=elected-executive');
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  const executive = '[data-feature="elected-executive"] dd';
  const legislature = '[data-feature="elected-legislature"] dd';
  await expect(graph.getByRole('heading', { name: 'Uruguay under civic-military rule' })).toBeVisible();
  await expect(graph.locator(executive)).toHaveText('—');
  await expect(graph.locator(legislature)).toHaveText('—');
  await expect(graph.locator('[data-feature="authority"] dd')).toHaveText('0.66');
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText('Original source value').locator('..')).toHaveText('Original source value · 1.00');
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(territory.locator(executive)).toHaveText('—');
  await expect(territory.locator(legislature)).toHaveText('—');
  await expect(territory.locator('[data-feature="authority"] dd')).toHaveText('0.66');
  await yearField(page).press('ArrowRight');
  await expect(territory.locator(executive)).toHaveText('1.00');
  await expect(territory.locator(legislature)).toHaveText('1.00');
});

test('displays Uruguay’s 2026 programme and bounded institutional carry', async ({ page }) => {
  await openAtlas(page, '?year=2026&view=network&node=ref:URY&feature=economic');
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  await expect(graph.getByRole('heading', { name: 'Uruguay', exact: true })).toBeVisible();
  await expect(graph.locator('[data-feature="economic"] dd')).toHaveText('-0.75');
  await expect(graph.locator('[data-feature="authority"] dd')).toHaveText('≈-0.85');
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText(/diesel price cushion/)).toBeVisible();
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(territory.locator('.compass-numbers strong').first()).toHaveText('-0.75');
  await expect(territory.locator('.compass-numbers strong').nth(1)).toHaveText('≈-0.85');
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText(/diesel price cushion/)).toBeVisible();
});

test('joins Suriname’s dated civilian institutions in both views', async ({ page, request }) => {
  test.setTimeout(90_000);
  const years = [1801, 1802, 1804, 1815, 1816, 1828, 1845, 1885, 1886, 1900, 1941, 1943, 1948, 1953, 1954, 1974, 1975];
  const frames = new Map(await Promise.all(years.map(async (year) => {
    const response = await request.get(`data/network/${year}.json`);
    expect(response.ok()).toBeTruthy();
    return [year, await response.json() as NetworkFrame] as const;
  })));
  for (const year of years) {
    const frame = frames.get(year)!;
    const node = frame.nodes.filter(({ unit }) => unit === 'SUR');
    expect(node).toHaveLength(1);
    expect(node[0].id).toBe(year < 1886 ? 'ref:SUR' : 'gw:115');
    if (year >= 1886) {
      expect(node[0].vector).toEqual(frame.coveredReferences!.SUR.vector);
      expect(frame.nodes.find(({ id }) => id === 'gw:110')?.unit).not.toBe('SUR');
      expect(frame.nodes.find(({ id }) => id === 'gw:120')?.unit).not.toBe('SUR');
    }
  }
  expect(frames.get(1801)!.nodes.find(({ id }) => id === 'ref:SUR')?.label).toContain('British protection');
  expect(frames.get(1802)!.nodes.find(({ id }) => id === 'ref:SUR')?.label).toContain('Dutch Suriname');
  expect(frames.get(1804)!.nodes.find(({ id }) => id === 'ref:SUR')?.label).toContain('British-administered');
  expect(frames.get(1816)!.nodes.find(({ id }) => id === 'ref:SUR')?.label).toContain('Dutch Guiana');
  expect(frames.get(1828)!.nodes.find(({ id }) => id === 'ref:SUR')?.seat).toContain('combined Dutch West Indies');
  expect(frames.get(1845)!.nodes.find(({ id }) => id === 'ref:SUR')?.seat).toContain('Dutch colonial administration');
  expect(frames.get(1941)!.nodes.find(({ id }) => id === 'gw:115')?.seat).toBe('Paramaribo (continuing Dutch civilian administration)');
  expect(frames.get(1943)!.nodes.find(({ id }) => id === 'gw:115')?.label).toBe('Dutch Guiana');
  expect(frames.get(1954)!.nodes.find(({ id }) => id === 'gw:115')?.label).toContain('Autonomous Suriname');
  expect(frames.get(1975)!.nodes.find(({ id }) => id === 'gw:115')?.seat).toBe('Paramaribo');

  await openAtlas(page, '?year=1900&view=network&node=gw:115&feature=civil-liberties');
  const graph = governmentEvidence(page);
  await expect(graph.getByRole('heading', { name: 'Dutch Guiana', exact: true })).toBeVisible();
  await expect(graph.locator('[data-feature="civil-liberties"] dd')).toHaveText('0.69');
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(evidence(page).locator('[data-feature="civil-liberties"] dd')).toHaveText('0.69');
});

test('keeps Tunisia’s Beylik, divided wartime institutions and independent monarchy geographically distinct', async ({ request }) => {
  const [beylik, protectorate, occupation, restored, kingdom, republic, transition] = await Promise.all(
    [1861, 1941, 1942, 1943, 1956, 1957, 2011].map(async (year) => {
      const response = await request.get(`data/network/${year}.json`);
      expect(response.ok()).toBeTruthy();
      return await response.json() as NetworkFrame;
    }),
  );
  expect(beylik.nodes.find(({ unit }) => unit === 'TUN')).toMatchObject({
    id: 'ref:TUN', seat: 'Tunis', label: 'Husaynid Beylik of Tunis', evidence: { vdem: { record: '98' } },
  });
  expect(protectorate.nodes.find(({ unit }) => unit === 'TUN')?.id).toBe('gw:616');
  expect(occupation.nodes.some(({ id }) => id === 'gw:616')).toBe(false);
  const wartime = occupation.nodes.find(({ unit }) => unit === 'TUN');
  expect(wartime).toMatchObject({ id: 'ref:TUN', geography: 'reference', label: 'Tunisia during divided wartime control' });
  expect(wartime?.vector[1]).toBe(0.748);
  expect(restored.nodes.find(({ unit }) => unit === 'TUN')?.id).toBe('gw:616');
  expect(kingdom.nodes.find(({ unit }) => unit === 'TUN')?.label).toBe('Independent Kingdom of Tunisia');
  expect(republic.nodes.find(({ unit }) => unit === 'TUN')?.label).toBe('Tunisia during proclamation of the republic');
  expect(transition.nodes.find(({ unit }) => unit === 'TUN')?.vector[1]).toBe(-0.148);
});

test('keeps Bangladesh’s East Pakistan reference separate from its independence geometry', async ({ page }) => {
  await openAtlas(page, '?year=1970&view=network&node=ref:BGD&feature=sovereignty');
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  await expect(graph.getByRole('heading', { name: 'East Pakistan', exact: true })).toBeVisible();
  await expect(graph.getByText('Dhaka (provincial seat)', { exact: true })).toBeVisible();
  await expect(graph.getByText('Land neighbors (0)', { exact: true })).toBeVisible();
  await expect(graph.locator('[data-feature="sovereignty"] dd')).toHaveText('—');
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(territory.getByRole('heading', { name: 'East Pakistan', exact: true })).toBeVisible();
  await expect(territory.locator('[data-feature="sovereignty"] dd')).toHaveText('—');
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText(/The wider British India or Pakistan measurement/)).toBeVisible();

  await openAtlas(page, '?year=1971&view=network&node=gw:771&feature=sovereignty');
  await expect(graph.getByRole('heading', { name: 'Bangladesh at independence', exact: true })).toBeVisible();
  await expect(graph.getByText('Dhaka', { exact: true })).toBeVisible();
  await expect(graph.locator('[data-feature="sovereignty"] dd')).toHaveText('1.00');
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(territory.getByRole('heading', { name: 'Bangladesh at independence', exact: true })).toBeVisible();
  await expect(territory.locator('[data-feature="sovereignty"] dd')).toHaveText('1.00');
});

test('preserves Bangladesh’s 2008 election reading beside the caretaker scope', async ({ page }) => {
  await openAtlas(page, '?year=2008&view=network&node=gw:771&feature=elected-legislature');
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  const legislature = '[data-feature="elected-legislature"] dd';
  const name = 'Bangladesh under the emergency caretaker government';

  for (const [mode, panel] of [['Network', graph], ['Territory', territory]] as const) {
    await page.getByRole('button', { name: mode, exact: true }).click();
    await expect(panel.getByRole('heading', { name, exact: true })).toBeVisible();
    await expect(panel.locator(legislature)).toHaveText('—');
    await expect(panel.locator('[data-feature="authority"] dd')).toHaveText('0.43');
    await panel.getByText('Territory review', { exact: true }).click();
    await expect(panel.getByText('Original source value').locator('..')).toHaveText('Original source value · 1.00');
  }

  await yearField(page).press('ArrowRight');
  await expect(territory.locator(legislature)).toHaveText('1.00');
  await page.getByRole('button', { name: 'Network', exact: true }).click();
  await expect(graph.locator(legislature)).toHaveText('1.00');
});

test('shows Bangladesh’s implemented 2026 programme and estimated authority in both views', async ({ page }) => {
  await openAtlas(page, '?year=2026&view=network&node=ref:BGD&feature=economic');
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  await expect(graph.getByRole('heading', { name: 'Bangladesh', exact: true })).toBeVisible();
  await expect(graph.locator('[data-feature="economic"] dd')).toHaveText('-0.75');
  await expect(graph.locator('[data-feature="authority"] dd')).toHaveText(/^≈/);
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText(/Actual Family Card cash receipts/)).toBeVisible();

  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(territory.locator('.compass-numbers strong').first()).toHaveText('-0.75');
  await expect(territory.locator('.compass-numbers strong').nth(1)).toHaveText(/^≈/);
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText(/Actual Family Card cash receipts/)).toBeVisible();
});

test('keeps Nepal’s Shah, Rana and constitutional scopes consistent across both views', async ({ page, request }) => {
  test.setTimeout(90_000);
  const labels = new Map([
    [1800, 'Shah Kingdom of Nepal · geographic reference'],
    [1818, 'Shah Kingdom of Nepal after the Anglo-Nepalese War · geographic reference'],
    [1846, 'Rana executive and Shah monarchy · geographic reference'],
    [1886, 'Rana executive and Shah monarchy'],
    [1951, 'Shah monarchy after the 1951 transition'],
    [1959, 'Kingdom of Nepal under the first elected ministry'],
    [1960, 'Kingdom of Nepal under direct royal government'],
    [1963, 'Kingdom of Nepal under the Panchayat system'],
    [1990, 'Kingdom of Nepal during the 1990 democratic transition'],
    [2006, 'Kingdom of Nepal after the restoration of Parliament'],
    [2007, 'Nepal under the Interim Constitution'],
    [2008, 'Federal Democratic Republic of Nepal'],
    [2025, 'Nepal under the interim government · geographic reference'],
  ]);
  for (const [year, label] of labels) {
    const response = await request.get(`data/network/${year}.json`);
    expect(response.ok()).toBeTruthy();
    const frame = await response.json() as NetworkFrame;
    const nodes = frame.nodes.filter(({ unit }) => unit === 'NPL');
    expect(nodes).toHaveLength(1);
    const dated = 1886 <= year && year <= 2019;
    expect(nodes[0]).toMatchObject({
      id: dated ? 'gw:790' : 'ref:NPL', label, seat: 'Kathmandu', geography: dated ? 'cshapes' : 'reference',
    });
    if (dated) expect(nodes[0].vector).toEqual(frame.coveredReferences!.NPL.vector);
    for (const neighbor of ['gw:750', 'gw:760']) {
      expect(frame.nodes.find(({ id }) => id === neighbor)?.unit).not.toBe('NPL');
    }
  }
  await openAtlas(page, '?year=1800&view=network&node=ref:NPL&feature=civil-liberties');
  const graph = governmentEvidence(page);
  await expect(graph.getByRole('heading', { name: 'Shah Kingdom of Nepal · geographic reference' })).toBeVisible();
  await expect(graph.locator('[data-feature="civil-liberties"] dd')).toHaveText('0.11');
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(evidence(page).locator('[data-feature="civil-liberties"] dd')).toHaveText('0.11');
  await page.getByLabel('Color by').selectOption('authority');
  await expect(evidence(page).getByText('Present-day geographic reference', { exact: true })).toBeVisible();
});

test('shows Tajik Soviet evidence separately before the dated independent boundary', async ({ request }) => {
  const [lateSoviet, sovereignRepublic, independent] = await Promise.all([1989, 1990, 1991].map(async (year) => {
    const response = await request.get(`data/network/${year}.json`);
    expect(response.ok()).toBeTruthy();
    return await response.json() as NetworkFrame;
  }));
  expect(lateSoviet.nodes.some(({ unit }) => unit === 'TJK')).toBe(false);
  expect(sovereignRepublic.nodes.find(({ id }) => id === 'gw:365')).toMatchObject({
    geography: 'cshapes', evidence: { lied: { scope: 'USSR' } },
  });
  const tajikSsr = sovereignRepublic.nodes.find(({ unit }) => unit === 'TJK');
  expect(tajikSsr).toMatchObject({
    id: 'ref:TJK', geography: 'reference', seat: 'Dushanbe',
    label: 'Tajik SSR during the sovereignty transition',
    evidence: { vdem: { record: '133' }, lied: { record: '702/133' } },
  });
  expect(tajikSsr?.vector[1]).toBe(0.394);
  expect(tajikSsr?.vector[10]).toBe(0);
  const nationalNode = independent.nodes.find(({ unit }) => unit === 'TJK');
  expect(nationalNode).toMatchObject({
    id: 'gw:702', geography: 'cshapes', seat: 'Dushanbe',
    label: 'Tajikistan during the transition to independence',
  });
  expect(nationalNode?.vector[1]).toBe(0.450);
  expect(nationalNode?.vector[10]).toBe(1);
});

test('keeps the Nicaragua national reading separate from the Mosquito Reserve outline', async ({ request }) => {
  const [federation, sovereignty, reserve, incorporation] = await Promise.all([1837, 1838, 1893, 1894].map(async (year) => {
    const response = await request.get(`data/network/${year}.json`);
    expect(response.ok()).toBeTruthy();
    return await response.json() as NetworkFrame;
  }));
  const provincial = federation.nodes.find(({ unit }) => unit === 'NIC');
  expect(provincial).toMatchObject({ id: 'ref:NIC', geography: 'reference', seat: null, evidence: {} });
  expect(provincial?.vector[10]).toBeNull();
  const independent = sovereignty.nodes.find(({ unit }) => unit === 'NIC');
  expect(independent).toMatchObject({
    id: 'ref:NIC', label: 'Sovereign State of Nicaragua geographic reference',
    evidence: { vdem: { record: '59' }, lied: { record: '93/59' } },
  });
  expect(independent?.vector[10]).toBe(1);
  expect(reserve.nodes.some(({ id }) => id === 'gw:93')).toBe(false);
  const nationalReference = reserve.nodes.find(({ unit }) => unit === 'NIC');
  expect(nationalReference).toMatchObject({
    id: 'ref:NIC', geography: 'reference', seat: 'Managua',
    label: 'Nicaragua alongside the self-governing Mosquito Reserve',
  });
  expect(nationalReference?.vector[1]).toBe(0.664);
  const nationalBoundary = incorporation.nodes.find(({ unit }) => unit === 'NIC');
  expect(nationalBoundary).toMatchObject({
    id: 'gw:93', geography: 'cshapes', label: 'Nicaragua during the incorporation of the Mosquito Reserve',
  });
  expect(nationalBoundary?.vector[1]).toBe(0.622);
});

test('distinguishes Greece’s Aegina reference and the 1830 sovereignty decision', async ({ page }) => {
  await openAtlas(page, '?year=1828&view=network&node=ref:GRC&feature=sovereignty');
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  const sovereignty = '[data-feature="sovereignty"] dd';
  await expect(graph.getByRole('heading', { name: 'Hellenic State under Kapodistrias', exact: true })).toBeVisible();
  await expect(graph.getByText('Aegina', { exact: true })).toBeVisible();
  await expect(graph.getByText('Land neighbors (0)', { exact: true })).toBeVisible();
  await expect(graph.locator(sovereignty)).toHaveText('—');
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText('Original source value').locator('..')).toHaveText('Original source value · 1.00');

  await openAtlas(page, '?year=1829&view=network&node=gw:350&feature=sovereignty');
  await expect(graph.getByRole('heading', { name: 'Hellenic State during independence negotiations', exact: true })).toBeVisible();
  await expect(graph.getByText('Nauplion', { exact: true })).toBeVisible();
  await expect(graph.locator(sovereignty)).toHaveText('—');
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(territory.locator(sovereignty)).toHaveText('—');
  await yearField(page).press('ArrowRight');
  await expect(territory.locator(sovereignty)).toHaveText('1.00');
  await page.getByRole('button', { name: 'Network', exact: true }).click();
  await expect(graph.locator(sovereignty)).toHaveText('1.00');
});

test('keeps Greece’s 1944 parliamentary source and independent authority reading', async ({ page }) => {
  await openAtlas(page, '?year=1944&view=network&node=gw:350&feature=legislative-checks');
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  const check = '[data-feature="legislative-checks"] dd';
  const name = 'Greece during liberation and rival government';
  for (const [mode, panel] of [['Network', graph], ['Territory', territory]] as const) {
    await page.getByRole('button', { name: mode, exact: true }).click();
    await expect(panel.getByRole('heading', { name, exact: true })).toBeVisible();
    await expect(panel.locator(check)).toHaveText('—');
    await expect(panel.locator('[data-feature="authority"] dd')).toHaveText('0.65');
    await panel.getByText('Territory review', { exact: true }).click();
    await expect(panel.getByText('Original source value').locator('..')).toHaveText(/Original source value · 0.7[45]/);
  }
  await yearField(page).press('ArrowRight');
  await expect(territory.locator(check)).toHaveText('—');
  await yearField(page).press('ArrowRight');
  await expect(territory.locator(check)).toHaveText('0.73');
});

test('shows Greece’s implemented 2026 programme and reviewed authority estimate', async ({ page }) => {
  await openAtlas(page, '?year=2026&view=network&node=ref:GRC&feature=economic');
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  await expect(graph.getByRole('heading', { name: 'Greece', exact: true })).toBeVisible();
  await expect(graph.getByText('Athens', { exact: true })).toBeVisible();
  await expect(graph.locator('[data-feature="economic"] dd')).toHaveText('0.00');
  await expect(graph.locator('[data-feature="authority"] dd')).toHaveText(/^≈\s*-0.48$/);
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText(/higher annual €400 support/)).toBeVisible();

  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(territory.locator('.compass-numbers strong').first()).toHaveText('0.00');
  await expect(territory.locator('.compass-numbers strong').nth(1)).toHaveText(/^≈\s*-0.48$/);
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText(/higher annual €400 support/)).toBeVisible();
});

test('selects separate Eritrean evidence above the dated Ethiopian extent in both views', async ({ page, request }) => {
  const frames = new Map(await Promise.all([1886, 1888, 1889, 1951, 1952, 1962, 1992, 1993].map(async (year) => {
    const response = await request.get(`data/network/${year}.json`);
    expect(response.ok()).toBeTruthy();
    return [year, await response.json() as NetworkFrame] as const;
  })));
  for (const year of [1886, 1888]) {
    const frame = frames.get(year)!;
    expect(frame.nodes.find(({ id }) => id === 'gw:531')).toMatchObject({ unit: null, label: 'Italian coastal concessions at Assab' });
    expect(frame.nodes.find(({ id }) => id === 'ref:ERI')).toMatchObject({ unit: 'ERI', geography: 'reference' });
  }
  expect(frames.get(1889)!.nodes.some(({ id }) => id === 'gw:531')).toBe(false);
  for (const year of [1952, 1962, 1992]) {
    const frame = frames.get(year)!;
    expect(frame.foregroundReferences).toEqual(['ERI']);
    expect(frame.nodes.find(({ id }) => id === 'gw:530')).toMatchObject({ unit: 'ETH', geography: 'cshapes' });
    expect(frame.links.some(([left, right]) => left === 'gw:530' || right === 'gw:530')).toBe(true);
    expect(frame.nodes.find(({ id }) => id === 'ref:ERI')).toMatchObject({ unit: 'ERI', geography: 'reference' });
  }
  for (const year of [1951, 1993]) {
    const frame = frames.get(year)!;
    expect(frame.foregroundReferences).toBeUndefined();
    expect(frame.nodes.find(({ id }) => id === 'gw:531')).toMatchObject({ unit: 'ERI', geography: 'cshapes' });
  }

  await openAtlas(page, '?year=1962&feature=civil-liberties');
  const territory = evidence(page);
  await clickMapPoint(page, 38.925, 15.338);
  await expect(territory.getByRole('heading', { name: 'Eritrea', exact: true })).toBeVisible();
  await expect(territory.locator('[data-feature="civil-liberties"] dd')).toHaveText('0.16');
  await page.getByLabel('Color by').selectOption('authority');
  await expect(territory.getByText('Present-day geographic reference', { exact: true })).toBeVisible();
  await page.getByLabel('Color by').selectOption('civil-liberties');
  await page.getByRole('button', { name: 'Network', exact: true }).click();
  const graph = governmentEvidence(page);
  await expect(graph.getByRole('heading', { name: 'Eritrea Province under Ethiopian administration' })).toBeVisible();
  await expect(graph.locator('[data-feature="civil-liberties"] dd')).toHaveText('0.16');
});

test('keeps Nyasaland’s Zomba reference distinct from the Salisbury federation boundary', async ({ request }) => {
  const [earlyProtectorate, beforeFederation, federation, dissolution, independent, relocated] = await Promise.all(
    [1891, 1952, 1953, 1963, 1964, 1975].map(async (year) => {
      const response = await request.get(`data/network/${year}.json`);
      expect(response.ok()).toBeTruthy();
      return await response.json() as NetworkFrame;
    }),
  );
  const early = earlyProtectorate.nodes.find(({ unit }) => unit === 'MWI');
  expect(early).toMatchObject({
    id: 'gw:553', label: 'Nyasaland Districts Protectorate', seat: 'Zomba',
    evidence: { lied: { record: '553/87' } },
  });
  expect(early?.evidence.vdem).toBeUndefined();
  expect(beforeFederation.nodes.find(({ unit }) => unit === 'MWI')).toMatchObject({
    id: 'gw:553', label: 'Nyasaland Protectorate', seat: 'Zomba',
  });
  expect(federation.nodes.find(({ id }) => id === 'gw:550')).toMatchObject({
    seat: 'Salisbury (now Harare)', geography: 'cshapes', unit: null, evidence: {},
  });
  const nyasaland = federation.nodes.find(({ unit }) => unit === 'MWI');
  expect(nyasaland).toMatchObject({
    id: 'ref:MWI', label: 'Nyasaland in the Central African Federation', seat: 'Zomba',
    evidence: { vdem: { record: '87' } },
  });
  expect(nyasaland?.seriesNote?.[0]).toContain('whole Federation');
  expect(nyasaland?.vector[1]).toBe(0.678);
  expect(dissolution.nodes.find(({ unit }) => unit === 'MWI')).toMatchObject({
    id: 'ref:MWI', label: 'Self-governing Nyasaland during federal dissolution',
  });
  expect(independent.nodes.some(({ id }) => id === 'gw:550')).toBe(false);
  expect(independent.nodes.find(({ unit }) => unit === 'MWI')).toMatchObject({
    id: 'gw:553', label: 'Independent Malawi under the Crown', seat: 'Zomba',
  });
  expect(relocated.nodes.find(({ unit }) => unit === 'MWI')?.seat).toBe('Lilongwe');
});

test('keeps the Korean peninsula’s colonial shift and historical capital names paired', async ({ page }) => {
  await openAtlas(page, '?year=1909&view=network&node=gw:730&feature=authority');
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  await expect(graph.getByRole('heading', { name: 'Korean Empire under Japanese treaty control', exact: true })).toBeVisible();
  await expect(graph.getByText('Hanseong (Seoul)', { exact: true })).toBeVisible();
  await expect(graph.locator('[data-feature="authority"] dd')).toHaveText('0.75');

  await yearField(page).press('ArrowRight');
  const name = 'Korea under Japanese colonial rule';
  await expect(graph.getByRole('heading', { name, exact: true })).toBeVisible();
  await expect(graph.getByText('Gyeongseong (Seoul)', { exact: true })).toBeVisible();
  await expect(graph.locator('[data-feature="authority"] dd')).toHaveText('0.84');
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(territory.getByRole('heading', { name, exact: true })).toBeVisible();
  await expect(territory.locator('.compass-numbers strong').nth(1)).toHaveText('+0.84');
});

test('shows North Korea’s measured Soviet occupation before the national electoral series', async ({ page }) => {
  await openAtlas(page, '?year=1947&view=network&node=gw:731&feature=sovereignty');
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  const sovereignty = '[data-feature="sovereignty"] dd';
  await expect(graph.getByRole('heading', { name: 'Northern Korea under Soviet occupation', exact: true })).toBeVisible();
  await expect(graph.getByText('Pyongyang', { exact: true })).toBeVisible();
  await expect(graph.locator('[data-feature="authority"] dd')).toHaveText('0.95');
  await expect(graph.locator(sovereignty)).toHaveText('—');

  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(territory.getByRole('heading', { name: 'Northern Korea under Soviet occupation', exact: true })).toBeVisible();
  await expect(territory.locator(sovereignty)).toHaveText('—');
  await yearField(page).press('ArrowRight');
  await expect(territory.getByRole('heading', { name: 'Democratic People’s Republic of Korea at proclamation', exact: true })).toBeVisible();
  await expect(territory.locator(sovereignty)).toHaveText('1.00');
  await page.getByRole('button', { name: 'Network', exact: true }).click();
  await expect(graph.locator(sovereignty)).toHaveText('1.00');
});

test('keeps North Korea’s recent programmes and estimates visually distinct', async ({ page }) => {
  await openAtlas(page, '?year=2021&view=network&node=ref:PRK&feature=economic');
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  const economic = '[data-feature="economic"] dd';
  await expect(graph.locator(economic)).toHaveText(/^≈\s*-0.75$/);
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText('Territory review', { exact: true }).locator('..').getByText(/2020 GLI leader-category anchor/)).toBeVisible();
  await yearField(page).press('ArrowRight');
  await expect(graph.locator(economic)).toHaveText('-0.75');

  await openAtlas(page, '?year=2026&view=network&node=ref:PRK&feature=authority');
  await expect(graph.getByRole('heading', { name: 'Dem. Rep. Korea', exact: true })).toBeVisible();
  await expect(graph.locator(economic)).toHaveText('-0.75');
  await expect(graph.locator('[data-feature="authority"] dd')).toHaveText(/^≈\s*0.93$/);
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText('Territory review', { exact: true }).locator('..').getByText(/removes the Assembly’s recall authority/)).toBeVisible();
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(territory.locator('.compass-numbers strong').first()).toHaveText('-0.75');
  await expect(territory.locator('.compass-numbers strong').nth(1)).toHaveText(/^≈\s*\+0.93$/);
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText('Territory review', { exact: true }).locator('..').getByText(/removes the Assembly’s recall authority/)).toBeVisible();
});

test('joins Benin’s colonial and autonomous readings and preserves the modern programme evidence', async ({ page, request }) => {
  const years = [1895, 1898, 1899, 1900, 1957, 1958, 1959, 1960, 1979, 1990, 2020, 2021, 2026];
  const frames = new Map(await Promise.all(years.map(async (year) => {
    const result = await request.get(`data/network/${year}.json`);
    expect(result.ok()).toBeTruthy();
    return [year, await result.json() as NetworkFrame] as const;
  })));
  for (const year of [1895, 1898, 1899]) {
    const frame = frames.get(year)!;
    expect(frame.nodes.find(({ id }) => id === 'ref:BEN')).toMatchObject({ unit: 'BEN', seat: null });
    const dated = frame.nodes.find(({ id }) => id === 'gw:434');
    if (year === 1895) expect(dated?.unit).toBeNull();
    else expect(dated).toBeUndefined();
  }
  for (const year of [1900, 1957, 1958, 1959, 1960]) {
    const frame = frames.get(year)!;
    const node = frame.nodes.find(({ id }) => id === 'gw:434');
    expect(node).toMatchObject({ unit: 'BEN', geography: 'cshapes' });
    expect(node!.vector).toEqual(frame.coveredReferences!.BEN.vector);
    expect(node!.vector[10]).toBe(year === 1960 ? 1 : 0);
  }
  expect(frames.get(1979)!.nodes.find(({ id }) => id === 'gw:434')!.withheldFeatures).toMatchObject({
    'elected-legislature': [1, 'lied'], 'electoral-index': [0.1667, 'lied'],
  });
  expect(frames.get(1990)!.nodes.find(({ id }) => id === 'gw:434')!.withheldFeatures).toMatchObject({
    'elected-executive': [1, 'lied'], 'electoral-index': [0.1667, 'lied'],
  });
  for (const year of [2020, 2021]) {
    const current = frames.get(year)!.nodes.find(({ id }) => id === 'ref:BEN')!;
    expect(current.vector[0]).toBe(-0.75);
    expect(current.compass[0]?.source).toBe('policy');
  }
  const current = frames.get(2026)!.nodes.find(({ id }) => id === 'ref:BEN')!;
  expect(current.compass.map((axis) => axis?.source)).toEqual(['estimate', 'estimate']);
  expect(current.vector[2]).toBeNull();

  await openAtlas(page, '?year=1959&view=network&node=gw:434&feature=civil-liberties');
  const graph = governmentEvidence(page);
  await expect(graph.getByRole('heading', { name: 'Autonomous Republic of Dahomey', exact: true })).toBeVisible();
  await expect(graph.locator('[data-feature="civil-liberties"] dd')).toHaveText('0.24');
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(evidence(page).locator('[data-feature="civil-liberties"] dd')).toHaveText('0.24');
});

test('preserves Malawi’s disputed 1964 sovereignty flag across both views', async ({ page }) => {
  await openAtlas(page, '?year=1964&view=network&node=gw:553&feature=sovereignty');
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  const sovereignty = '[data-feature="sovereignty"] dd';
  await expect(graph.getByRole('heading', { name: 'Independent Malawi under the Crown' })).toBeVisible();

  for (const [view, panel] of [['Network', graph], ['Territory', territory]] as const) {
    await page.getByRole('button', { name: view, exact: true }).click();
    await expect(panel.locator(sovereignty)).toHaveText('—');
    await panel.getByText('Territory review', { exact: true }).click();
    await expect(panel.getByText('Original source value · 0.00')).toBeVisible();
  }
  await yearField(page).press('ArrowRight');
  await expect(yearField(page)).toHaveValue('1965');
  await expect(territory.locator(sovereignty)).toHaveText('1.00');
});

test('keeps Malawi’s recent programme and authority estimate paired across views', async ({ page }) => {
  await openAtlas(page, '?year=2020&node=ref:MWI&feature=economic');
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  const compass = territory.locator('.compass-numbers strong');
  await expect(compass.first()).toHaveText('-0.75');
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText(/Alternative economic reading.*Chakewera/)).toBeVisible();

  await yearField(page).press('ArrowRight');
  await expect(yearField(page)).toHaveValue('2021');
  await expect(compass.first()).toHaveText('-0.75');

  await yearField(page).fill('2026');
  await yearField(page).press('Enter');
  await expect(territory.getByText('Reviewed government programme · 6 December 2026')).toBeVisible();
  await expect(compass.first()).toHaveText('-0.75');
  await expect(compass.nth(1)).toHaveText('≈-0.63');
  await page.getByLabel('Color by').selectOption('authority');
  await page.getByRole('button', { name: 'Network', exact: true }).click();
  await expect(graph.locator('[data-feature="authority"] dd')).toHaveText('≈-0.63');
  await expect(graph.locator('[data-feature="legislative-checks"] dd')).toHaveText('—');
});

test('keeps Bulgaria’s 1885 union and Dobruja institutional scope separate from earlier borders', async ({ request }) => {
  const years = [1878, 1884, 1885, 1886, 1915, 1916, 1918, 1920, 1944];
  const cases = await Promise.all(years.map(async (year) => {
    const response = await request.get(`data/network/${year}.json`);
    expect(response.ok()).toBeTruthy();
    const frame: NetworkFrame = await response.json();
    const node = frame.nodes.find(({ unit }) => unit === 'BGR');
    expect(node?.evidence).toMatchObject({ vdem: { record: '152' }, lied: { record: '355/152' } });
    if (node?.id === 'ref:BGR') {
      expect(frame.links.some(([left, right]) => left === node.id || right === node.id)).toBe(false);
    }
    return node;
  }));
  expect(cases.map((node) => node?.id)).toEqual([
    'ref:BGR', 'gw:355', 'ref:BGR', 'gw:355', 'gw:355', 'ref:BGR', 'ref:BGR', 'gw:355', 'gw:355',
  ]);
  expect(cases[0]?.seat).toBeNull();
  expect(cases[1]?.geography).toBe('europe');
  expect(cases[2]?.seriesNote?.[0]).toContain('includes Eastern Rumelia after effective union');
  expect(cases[2]?.vector[1]).toBe(0.224);
  expect(cases[3]?.geography).toBe('cshapes');
  expect(cases[5]?.seriesNote?.[0]).toContain('Dobruja and Western Thrace');
  expect(cases[8]?.label).toBe('Kingdom of Bulgaria under Allied supervision');
});

test('shows Honduras’s scoped institutions and implemented 2026 programme in both views', async ({ page, request }) => {
  const years = [1823, 1824, 1837, 1838, 1879, 1880, 1886, 1953, 1954, 1956, 1957, 2009, 2020, 2021, 2022, 2026];
  const frames = new Map(await Promise.all(years.map(async (year) => {
    const response = await request.get(`data/network/${year}.json`);
    expect(response.ok()).toBeTruthy();
    return [year, await response.json() as NetworkFrame] as const;
  })));
  const node = (year: number) => frames.get(year)!.nodes.find(({ unit }) => unit === 'HND')!;
  expect(node(1823)).toMatchObject({ id: 'ref:HND', label: 'Honduras geographic reference', seat: null });
  for (const year of [1824, 1837]) {
    expect(node(year)).toMatchObject({ label: 'State of Honduras in the Central American federation', evidence: {} });
    expect(node(year).vector[2]).toBeNull();
  }
  expect(node(1838).evidence.vdem?.record).toBe('27');
  expect(node(1879).seat).toBeNull();
  expect(node(1880)).toMatchObject({ id: 'ref:HND', seat: 'Tegucigalpa' });
  expect(node(1886)).toMatchObject({ id: 'gw:91', seat: 'Tegucigalpa' });
  expect(frames.get(1886)!.links.some(([a, b]) => a === 'gw:91' || b === 'gw:91')).toBe(true);
  expect(node(1953).vector[15]).toBe(0);
  for (const year of [1954, 1956]) {
    expect(node(year).vector[15]).toBeNull();
    expect(node(year).withheldFeatures?.['female-suffrage']).toEqual([1, 'lied']);
  }
  expect(node(1957).vector[15]).toBe(1);
  expect(node(2009).label).toBe('Honduras during the 2009 executive crisis');
  expect(node(2009).vector[0]).toBe(0);
  expect(node(2020).vector[0]).toBe(-0.75);
  expect(node(2021).compass[0]?.record).toContain('regional-prior');
  expect(node(2021).withheldFeatures).toMatchObject({ 'electoral-index': [1, 'lied'], 'competitive-elections': [1, 'lied'] });
  expect(node(2022).vector[0]).toBe(-0.75);
  expect(node(2026).compass[0]).toMatchObject({ source: 'policy', asOf: '2026-12-06' });
  expect(node(2026).compass[1]?.record).toContain('regional-prior');

  await openAtlas(page, '?year=2026&view=network&node=ref:HND&feature=economic');
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  await expect(graph.getByRole('heading', { name: 'Honduras', exact: true })).toBeVisible();
  await expect(graph.locator('[data-feature="economic"] dd')).toHaveText('-0.75');
  await expect(graph.locator('[data-feature="authority"] dd')).toHaveText(/^≈/);
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText(/Asfura executive actually delivered food relief/)).toBeVisible();

  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(territory.locator('.compass-numbers strong').first()).toHaveText('-0.75');
  await expect(territory.locator('.compass-numbers strong').nth(1)).toHaveText(/^≈/);
  await expect(territory.getByText(/2,452 drought-affected households/)).toBeVisible();
  await expect(territory.getByText(/L94.1 million and MSMEs received L108.9 million/)).toBeVisible();
});

test('keeps Liberia’s settlement, Commonwealth and early Republic dates distinct', async ({ page }) => {
  await openAtlas(page, '?year=1822&view=network&node=ref:LBR&feature=authority');
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  await expect(graph.getByText('Christopolis (Monrovia)', { exact: true })).toBeVisible();

  await yearField(page).fill('1846');
  await yearField(page).press('Enter');
  await expect(graph.getByRole('heading', { name: 'Commonwealth of Liberia', exact: true })).toBeVisible();
  await yearField(page).press('ArrowRight');
  const name = 'Republic of Liberia before Maryland’s incorporation';
  await expect(graph.getByRole('heading', { name, exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(territory.getByRole('heading', { name, exact: true })).toBeVisible();
});

test('keeps Liberia’s 2005 election alternative alongside the transitional office dates', async ({ page }) => {
  await openAtlas(page, '?year=2005&view=network&node=gw:450&feature=elected-executive');
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  const executive = '[data-feature="elected-executive"] dd';
  for (const [mode, panel] of [['Network', graph], ['Territory', territory]] as const) {
    await page.getByRole('button', { name: mode, exact: true }).click();
    await expect(panel.getByRole('heading', { name: 'Liberia during the postwar election transition', exact: true })).toBeVisible();
    await expect(panel.locator(executive)).toHaveText('—');
    await panel.getByText('Territory review', { exact: true }).click();
    await expect(panel.getByText('Original source value').locator('..')).toHaveText('Original source value · 1.00');
    await expect(panel.getByText(/16 January 2006 presidential swearing-in/)).toBeVisible();
  }
  await yearField(page).press('ArrowRight');
  await expect(territory.locator(executive)).toHaveText('1.00');
  await page.getByRole('button', { name: 'Network', exact: true }).click();
  await expect(graph.locator(executive)).toHaveText('1.00');
});

test('shows Liberia’s modeled economic fallback and reviewed authority continuation', async ({ page }) => {
  await openAtlas(page, '?year=2026&view=network&node=ref:LBR&feature=economic');
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  await expect(graph.locator('[data-feature="economic"] dd')).toHaveText(/^≈\s*-0.38$/);
  await expect(graph.locator('[data-feature="authority"] dd')).toHaveText(/^≈\s*-0.31$/);
  for (const [mode, panel] of [['Network', graph], ['Territory', territory]] as const) {
    await page.getByRole('button', { name: mode, exact: true }).click();
    await panel.getByText('Territory review', { exact: true }).click();
    await expect(panel.getByText(/Continuation of the same price constraint/)).toBeVisible();
  }
  await expect(territory.locator('.compass-numbers strong').first()).toHaveText(/^≈\s*-0.38$/);
  await expect(territory.locator('.compass-numbers strong').nth(1)).toHaveText(/^≈\s*-0.31$/);
});

test('checks Bulgaria’s 1878 sovereignty and Eastern Rumelia union in both views', async ({ page }) => {
  test.setTimeout(110_000);
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  await openAtlas(page, '?year=1878&view=network&node=ref:BGR&feature=sovereignty');
  await expect(graph.getByRole('heading', { name: 'Bulgarian lands under Russian military and provisional administration' })).toBeVisible({ timeout: 35_000 });
  await expect(graph.locator('[data-feature="sovereignty"] dd')).toHaveText('—');
  await expect(graph.getByText('Land neighbors (0)', { exact: true })).toBeVisible();
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText('Original source value · 1.00')).toBeVisible();
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(territory.locator('[data-feature="sovereignty"] dd')).toHaveText('—');
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText('Original source value · 1.00')).toBeVisible();

  await openAtlas(page, '?year=1885&view=network&node=ref:BGR&feature=authority');
  await expect(graph.getByRole('heading', { name: 'Principality of Bulgaria after the effective union with Eastern Rumelia' })).toBeVisible({ timeout: 35_000 });
  await expect(graph.locator('[data-feature="authority"] dd')).toHaveText('0.22');
  await expect(graph.getByText('Land neighbors (0)', { exact: true })).toBeVisible();
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText(/includes Eastern Rumelia from the effective union/)).toBeVisible();
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(territory.locator('.compass-numbers > div').filter({ hasText: 'Liberty–authority' }).locator('strong')).toHaveText('+0.22');
  await expect(territory.getByText('Present-day geographic reference', { exact: true })).toBeVisible();
  await yearField(page).press('ArrowRight');
  await expect(yearField(page)).toHaveValue('1886');
  await expect(territory.locator('.compass-numbers > div').filter({ hasText: 'Liberty–authority' }).locator('strong')).toHaveText('+0.10');
  await page.getByRole('button', { name: 'Network', exact: true }).click();
  await expect(graph.getByRole('heading', { name: 'Principality of Bulgaria after the union', exact: true })).toBeVisible();
  await expect(graph.getByText('Land neighbors (3)', { exact: true })).toBeVisible();
});

test('checks Bulgaria’s comparable economic programmes and current authority in both views', async ({ page }) => {
  test.setTimeout(105_000);
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  await openAtlas(page, '?year=2020&view=network&node=ref:BGR&feature=economic');
  await expect(graph.getByRole('heading', { name: 'Republic of Bulgaria', exact: true })).toBeVisible({ timeout: 35_000 });
  await expect(graph.locator('[data-feature="economic"] dd')).toHaveText('0.00');
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText(/Alternative economic reading.*Boyko Borisov/)).toBeVisible();
  await expect(graph.getByText(/Alternative economic reading.*Borisov III/)).toBeVisible();
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(territory.locator('.compass-numbers > div').filter({ hasText: 'Economic left–right' }).locator('strong')).toHaveText('0.00');
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText(/Alternative economic reading.*Boyko Borisov/)).toBeVisible();
  await expect(territory.getByText(/Alternative economic reading.*Borisov III/)).toBeVisible();

  await yearField(page).press('ArrowRight');
  await expect(yearField(page)).toHaveValue('2021');
  await expect(territory.locator('.compass-numbers > div').filter({ hasText: 'Economic left–right' }).locator('strong')).toHaveText('-0.75');
  await expect(territory.getByText(/Assembly froze electricity, water and heating tariffs/).first()).toBeVisible();

  await yearField(page).fill('2026');
  await yearField(page).press('Enter');
  await expect(territory.getByText('Reviewed government programme · 6 December 2026')).toBeVisible();
  await expect(territory.locator('.compass-numbers > div').filter({ hasText: 'Economic left–right' }).locator('strong')).toHaveText('-0.38');
  await expect(territory.locator('.compass-numbers > div').filter({ hasText: 'Liberty–authority' }).locator('strong')).toHaveText('≈-0.65');
  await territory.getByText('Liberty–authority evidence', { exact: true }).click();
  await expect(territory.getByText('Reviewed extrapolation within the same scope', { exact: true })).toBeVisible();
  await page.getByLabel('Color by').selectOption('authority');
  await page.getByRole('button', { name: 'Network', exact: true }).click();
  await expect(graph.getByRole('heading', { name: 'Republic of Bulgaria under the Radev cabinet' })).toBeVisible();
  await expect(graph.locator('[data-feature="authority"] dd')).toHaveText('≈-0.65');
  await expect(graph.locator('[data-feature="legislative-checks"] dd')).toHaveText('—');
});

test('keeps Iceland’s Home Rule, personal union and wartime civil authorities on their dated island scope', async ({ request }) => {
  const years = [1844, 1885, 1886, 1904, 1918, 1940, 1941, 1942, 1944];
  const cases = await Promise.all(years.map(async (year) => {
    const response = await request.get(`data/network/${year}.json`);
    expect(response.ok()).toBeTruthy();
    const frame: NetworkFrame = await response.json();
    const node = frame.nodes.find(({ unit }) => unit === 'ISL');
    expect(node?.evidence?.lied).toMatchObject({ record: '395/168' });
    expect(frame.links.some(([left, right]) => left === node?.id || right === node?.id)).toBe(false);
    return node;
  }));
  expect(cases.map((node) => node?.id)).toEqual([
    'ref:ISL', 'ref:ISL', 'gw:395', 'gw:395', 'gw:395', 'gw:395', 'gw:395', 'gw:395', 'gw:395',
  ]);
  expect(cases[0]?.seat).toBeNull();
  expect(cases[2]?.seat).toBe('Reykjavík (Alþingi seat)');
  expect(cases[3]?.label).toBe('Iceland under Home Rule');
  expect(cases[3]?.vector[1]).toBe(-0.696);
  expect(cases[4]?.label).toContain('personal union');
  expect(cases[5]?.label).toContain('British occupation');
  expect(cases[6]?.seriesNote?.[0]).toContain('protected Icelandic sovereignty');
  expect(cases[7]?.label).toContain('US military command');
  expect(cases[8]?.label).toBe('Republic of Iceland');
});

test('follows Cuba’s governing scopes and shares reviewed readings between atlas views', async ({ page, request }) => {
  const years = [1897, 1898, 1899, 1902, 1958, 1959, 2020, 2021, 2026];
  const frames = await Promise.all(years.map(async (year) => {
    const response = await request.get(`data/network/${year}.json`);
    expect(response.ok()).toBeTruthy();
    const frame = await response.json() as NetworkFrame;
    const match = frame.nodes.filter(({ unit }) => unit === 'CUB');
    expect(match).toHaveLength(1);
    return match[0];
  }));
  const [colonial, transfer, military, republic, batista, revolution, leader, programme, recent] = frames;
  expect(colonial).toMatchObject({ id: 'gw:40', label: 'Spanish Cuba during the independence war' });
  expect(transfer).toMatchObject({ id: 'ref:CUB', geography: 'reference', seat: null });
  expect(transfer.seriesNote?.[0]).toMatch(/10 December Treaty of Paris.*1 January 1899/);
  expect(military).toMatchObject({ id: 'gw:40', label: 'United States Military Government in Cuba' });
  expect(republic).toMatchObject({ id: 'gw:40', label: 'Cuba' });
  expect(batista.vector[0]).toBe(0.75);
  expect(revolution.vector[0]).toBe(-0.75);
  expect(revolution.label).toBe('Cuba under the revolutionary transitional government');
  expect(leader.compass[0]).toMatchObject({ source: 'gli', scope: 'Raul Castro' });
  expect(programme.compass[0]).toMatchObject({ source: 'policy', scope: 'Manuel Marrero Cruz' });
  expect(recent.vector.slice(0, 2)).toEqual([0, 0.708]);

  await openAtlas(page, '?year=1898&view=network&node=ref:CUB&feature=authority');
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  await expect(graph.getByRole('heading', { name: 'Cuba geographic reference during the 1898 transfer' })).toBeVisible();
  await graph.getByText('Feature sources', { exact: true }).click();
  await expect(graph.getByText(/The dated outline switches at the 10 December Treaty of Paris/)).toBeVisible();
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(territory.getByRole('heading', { name: 'Cuba geographic reference during the 1898 transfer' })).toBeVisible();

  await openAtlas(page, '?year=1934&view=network&node=gw:40&feature=female-suffrage');
  for (const [mode, panel] of [['Network', graph], ['Territory', territory]] as const) {
    await page.getByRole('button', { name: mode, exact: true }).click();
    await expect(panel.locator('[data-feature="female-suffrage"] dd')).toHaveText('—');
    await panel.getByText('Territory review', { exact: true }).click();
    await expect(panel.getByText('Original source value').locator('..')).toHaveText('Original source value · 0.00');
  }

  await openAtlas(page, '?year=2026&view=network&node=ref:CUB&feature=economic');
  await expect(graph.locator('[data-feature="economic"] dd')).toHaveText('0.00');
  await expect(graph.locator('[data-feature="authority"] dd')).toHaveText(/^≈\s*0.71$/);
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(territory.locator('.compass-numbers strong').first()).toHaveText('0.00');
  await expect(territory.locator('.compass-numbers strong').nth(1)).toHaveText(/^≈\s*\+0\.71$/);
});

test('shows Iceland’s consultative Alþingi and personal-union sovereignty evidence in both views', async ({ page }) => {
  test.setTimeout(120_000);
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  const assembly = '[data-feature="elected-legislature"] dd';
  const sovereignty = '[data-feature="sovereignty"] dd';

  await openAtlas(page, '?year=1873&view=network&node=ref:ISL&feature=elected-legislature');
  await expect(graph.getByRole('heading', { name: 'Iceland under Danish administration' })).toBeVisible();
  await expect(graph.locator(assembly)).toHaveText('—');
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText('Original source value · 1.00')).toBeVisible();
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(territory.locator(assembly)).toHaveText('—');
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText('Original source value · 1.00')).toBeVisible();
  await yearField(page).press('ArrowRight');
  await expect(yearField(page)).toHaveValue('1874');
  await expect(territory.locator(assembly)).toHaveText('1.00');

  await openAtlas(page, '?year=1918&view=network&node=gw:395&feature=sovereignty');
  await expect(graph.getByRole('heading', { name: 'Kingdom of Iceland in personal union with Denmark' })).toBeVisible();
  await expect(graph.locator(sovereignty)).toHaveText('—');
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText('Original source value · 0.00')).toBeVisible();
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(territory.locator(sovereignty)).toHaveText('—');
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText('Original source value · 0.00')).toBeVisible();

  await openAtlas(page, '?year=1941&view=network&node=gw:395&feature=sovereignty');
  await expect(graph.getByRole('heading', { name: 'Kingdom of Iceland under the regency and Allied military presence' })).toBeVisible();
  await expect(graph.locator(sovereignty)).toHaveText('—');
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByRole('link', { name: /United States defense agreement/ })).toBeVisible();
});

test('keeps Iceland’s economic sources, 2024 uncertainty and 2026 institutional estimate accessible', async ({ page }) => {
  test.setTimeout(115_000);
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  const economic = territory.locator('.compass-numbers > div').filter({ hasText: 'Economic left–right' }).locator('strong');
  const authority = territory.locator('.compass-numbers > div').filter({ hasText: 'Liberty–authority' }).locator('strong');

  await openAtlas(page, '?year=2020&view=network&node=ref:ISL&feature=economic');
  await expect(graph.getByRole('heading', { name: 'Republic of Iceland', exact: true })).toBeVisible();
  await expect(graph.locator('[data-feature="economic"] dd')).toHaveText('-0.71');
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText(/Alternative economic reading.*Katrín Jakobsdóttir/)).toBeVisible();
  await expect(graph.getByText(/Alternative economic reading.*Katrin Jakobsdottir/)).toBeVisible();
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(economic).toHaveText('-0.71');
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText(/Alternative economic reading.*Katrín Jakobsdóttir/)).toBeVisible();
  await expect(territory.getByText(/Alternative economic reading.*Katrin Jakobsdottir/)).toBeVisible();

  await yearField(page).press('ArrowRight');
  await expect(yearField(page)).toHaveValue('2021');
  await expect(economic).toHaveText('-0.71');
  await expect(territory.getByText(/Alternative economic reading.*Katrín Jakobsdóttir/)).toBeVisible();
  await expect(territory.getByText(/Alternative economic reading.*Katrin Jakobsdottir/)).toHaveCount(0);

  await openAtlas(page, '?year=2024&area=m49-352&feature=economic');
  await expect(economic).toHaveText(/^≈/);
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText(/cannot identify two programme implementations/)).toBeVisible();

  await yearField(page).fill('2026');
  await yearField(page).press('Enter');
  await expect(territory.getByText('Reviewed government programme · 6 December 2026')).toBeVisible();
  await expect(economic).toHaveText('-0.38');
  await expect(authority).toHaveText('≈-0.80');
  await territory.getByText('Liberty–authority evidence', { exact: true }).click();
  await expect(territory.getByText('Reviewed extrapolation within the same scope', { exact: true })).toBeVisible();
  await page.getByLabel('Color by').selectOption('authority');
  await page.getByRole('button', { name: 'Network', exact: true }).click();
  await expect(graph.getByRole('heading', { name: 'Republic of Iceland under the Frostadóttir cabinet' })).toBeVisible();
  await expect(graph.locator('[data-feature="authority"] dd')).toHaveText('≈-0.80');
  await expect(graph.locator('[data-feature="legislative-checks"] dd')).toHaveText('—');
});

test('keeps Guatemala’s regional reference distinct through federation and sovereignty', async ({ page }) => {
  await openAtlas(page, '?year=1838&view=network&node=ref:GTM&feature=authority');
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  const federation = 'State of Guatemala during the federation’s dissolution';
  for (const [mode, panel] of [['Network', graph], ['Territory', territory]] as const) {
    await page.getByRole('button', { name: mode, exact: true }).click();
    await expect(panel.getByRole('heading', { name: federation, exact: true })).toBeVisible();
    await panel.getByText('Territory review', { exact: true }).click();
    await expect(panel.getByText(/broader source definitions still overlap this year/)).toBeVisible();
  }
  await yearField(page).press('ArrowRight');
  const sovereign = 'Sovereign State of Guatemala';
  await expect(territory.getByRole('heading', { name: sovereign, exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Network', exact: true }).click();
  await expect(graph.getByRole('heading', { name: sovereign, exact: true })).toBeVisible();
  await expect(graph.getByText('Guatemala City', { exact: true })).toBeVisible();
});

test('preserves Guatemala’s 1985 legislative reading and the separate civilian accession', async ({ page }) => {
  await openAtlas(page, '?year=1985&view=network&node=gw:90&feature=elected-executive');
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  const executive = '[data-feature="elected-executive"] dd';
  for (const [mode, panel] of [['Network', graph], ['Territory', territory]] as const) {
    await page.getByRole('button', { name: mode, exact: true }).click();
    await expect(panel.getByRole('heading', { name: 'Guatemala during the civilian election transition', exact: true })).toBeVisible();
    await expect(panel.locator(executive)).toHaveText('—');
    await expect(panel.locator('[data-feature="elected-legislature"] dd')).toHaveText('1.00');
    await panel.getByText('Territory review', { exact: true }).click();
    await expect(panel.getByText('Original source value').locator('..')).toHaveText('Original source value · 1.00');
    await expect(panel.getByText(/installation 14 January 1986/)).toBeVisible();
  }
  await yearField(page).press('ArrowRight');
  await expect(territory.locator(executive)).toHaveText('1.00');
  await page.getByRole('button', { name: 'Network', exact: true }).click();
  await expect(graph.locator(executive)).toHaveText('1.00');
});

test('shows Guatemala’s implemented 2026 programme alongside a provisional authority estimate', async ({ page }) => {
  await openAtlas(page, '?year=2026&view=network&node=ref:GTM&feature=economic');
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  await expect(graph.locator('[data-feature="economic"] dd')).toHaveText('-0.38');
  await expect(graph.locator('[data-feature="authority"] dd')).toHaveText(/^≈\s*-0.63$/);
  for (const [mode, panel] of [['Network', graph], ['Territory', territory]] as const) {
    await page.getByRole('button', { name: mode, exact: true }).click();
    await panel.getByText('Territory review', { exact: true }).click();
    await expect(panel.getByText(/reintroduced domestic rice purchase requirement/)).toBeVisible();
  }
  await expect(territory.locator('.compass-numbers strong').first()).toHaveText('-0.38');
  await expect(territory.locator('.compass-numbers strong').nth(1)).toHaveText(/^≈\s*-0.63$/);
});

test('keeps Portugal’s European regency and divided Liberal Wars institutions in their documented scopes', async ({ request }) => {
  const years = [1807, 1810, 1816, 1829, 1832, 1833, 1834, 1910, 1933, 1974];
  const cases = await Promise.all(years.map(async (year) => {
    const response = await request.get(`data/network/${year}.json`);
    expect(response.ok()).toBeTruthy();
    const frame: NetworkFrame = await response.json();
    const node = frame.nodes.find(({ unit }) => unit === 'PRT');
    expect(node?.evidence).toMatchObject({ vdem: { record: '21' }, lied: { record: '235/21' } });
    if (node?.id === 'ref:PRT') {
      expect(frame.links.some(([left, right]) => left === node.id || right === node.id)).toBe(false);
    }
    return node;
  }));
  expect(cases.map((node) => node?.id)).toEqual([
    'ref:PRT', 'ref:PRT', 'gw:235', 'gw:235', 'ref:PRT', 'ref:PRT', 'gw:235', 'gw:235', 'gw:235', 'gw:235',
  ]);
  expect(cases[1]?.label).toContain('court sat in Rio');
  expect(cases[2]?.seat).toBe('Lisbon (regency seat)');
  expect(cases[2]?.seriesNote?.[0]).toContain('Rio de Janeiro');
  expect(cases[3]?.seat).toBe('Lisbon (Miguelist seat)');
  expect(cases[4]?.seat).toBeNull();
  expect(cases[5]?.seriesNote?.[0]).toContain('different parts of mainland Portugal');
  expect(cases[5]?.vector[1]).toBe(0.610);
  expect(cases[6]?.label).toBe('Portuguese constitutional monarchy');
  expect(cases[7]?.label).toContain('Provisional government');
  expect(cases[8]?.label).toBe('Portuguese Estado Novo');
  expect(cases[9]?.label).toBe('Portuguese revolutionary transition');
});

test('keeps Hungary’s reviewed readings separate from the imperial and wartime outlines', async ({ page, request }) => {
  const years = [1815, 1816, 1867, 1917, 1918, 1937, 1938, 1944, 1946, 1947, 2020, 2021, 2026];
  const frames = new Map(await Promise.all(years.map(async (year) => {
    const response = await request.get(`data/network/${year}.json`);
    expect(response.ok()).toBeTruthy();
    return [year, await response.json() as NetworkFrame] as const;
  })));
  for (const year of [1816, 1867, 1917]) {
    const frame = frames.get(year)!;
    expect(frame.foregroundReferences).toContain('HUN');
    expect(frame.nodes.find(({ id }) => id === 'gw:300')).toMatchObject({ unit: 'cow-300' });
    expect(frame.nodes.find(({ id }) => id === 'ref:HUN')).toMatchObject({ unit: 'HUN', geography: 'reference' });
    expect(frame.links.some(([left, right]) => left === 'gw:300' || right === 'gw:300')).toBe(true);
    expect(frame.links.some(([left, right]) => left === 'ref:HUN' || right === 'ref:HUN')).toBe(false);
  }
  expect(frames.get(1815)?.foregroundReferences).toBeUndefined();
  expect(frames.get(1917)?.nodes.find(({ id }) => id === 'ref:HUN')?.seat).toBe('Budapest');
  for (const year of [1918, 1937, 1947]) {
    expect(frames.get(year)?.foregroundReferences).toBeUndefined();
    expect(frames.get(year)?.nodes.find(({ id }) => id === 'gw:310')?.unit).toBe('HUN');
  }
  for (const year of [1938, 1944, 1946]) {
    const frame = frames.get(year)!;
    expect(frame.foregroundReferences).toContain('HUN');
    expect(frame.nodes.find(({ id }) => id === 'gw:310')).toMatchObject({ unit: null, vector: Array(16).fill(null) });
    expect(frame.nodes.find(({ id }) => id === 'ref:HUN')).toMatchObject({ unit: 'HUN', geography: 'reference' });
    expect(frame.links.some(([left, right]) => left === 'gw:310' || right === 'gw:310')).toBe(true);
  }
  for (const year of [2020, 2021, 2026]) {
    const local = frames.get(year)?.nodes.find(({ id }) => id === 'ref:HUN');
    expect(local?.compass[0]?.source).toBe('policy');
    expect(local?.vector[0]).toBe(-0.75);
  }

  await openAtlas(page, '?year=1944&feature=elected-executive');
  const territory = evidence(page);
  const graph = governmentEvidence(page);
  const label = 'Hungary geographic reference excluding wartime annexations';
  await expect(async () => {
    await clickMapPoint(page, 19.4, 47.1);
    await expect(territory.getByRole('heading', { name: 'Hungary', exact: true })).toBeVisible({ timeout: 2_500 });
  }).toPass({ timeout: 15_000 });
  await expect(territory.locator('[data-feature="authority"] dd')).toHaveText('0.41');
  await expect(territory.locator('[data-feature="elected-executive"] dd')).toHaveText('—');
  await page.getByRole('button', { name: 'Network', exact: true }).click();
  await expect(graph.getByRole('heading', { name: label })).toBeVisible();
  await expect(graph.locator('[data-feature="elected-executive"] dd')).toHaveText('—');
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText('Original source value').locator('..')).toHaveText('Original source value · 1.00');

  await openAtlas(page, '?year=2026&view=network&node=ref:HUN&feature=economic');
  await expect(graph.locator('[data-feature="economic"] dd')).toHaveText('-0.75');
  await expect(graph.locator('[data-feature="authority"] dd')).toHaveText(/^≈/);
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(territory.locator('.compass-numbers strong').first()).toHaveText('-0.75');
  await expect(territory.locator('.compass-numbers strong').nth(1)).toHaveText(/^≈/);
});

test('shows Portugal’s first elected chamber and the Liberal Wars reference in both views', async ({ page }) => {
  test.setTimeout(110_000);
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  const chamber = '[data-feature="elected-legislature"] dd';
  await openAtlas(page, '?year=1820&view=network&node=gw:235&feature=elected-legislature');
  await expect(graph.getByRole('heading', { name: 'Portuguese provisional government after the Liberal Revolution' })).toBeVisible({ timeout: 35_000 });
  await expect(graph.locator(chamber)).toHaveText('—');
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText('Original source value · 1.00')).toBeVisible();
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(territory.locator(chamber)).toHaveText('—');
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText('Original source value · 1.00')).toBeVisible();
  await yearField(page).press('ArrowRight');
  await expect(yearField(page)).toHaveValue('1821');
  await expect(territory.locator(chamber)).toHaveText('1.00');

  await openAtlas(page, '?year=1833&view=network&node=ref:PRT&feature=authority');
  await expect(graph.getByRole('heading', { name: 'Portugal during the Liberal Wars' })).toBeVisible({ timeout: 35_000 });
  await expect(graph.getByText('Land neighbors (0)', { exact: true })).toBeVisible();
  await expect(graph.locator('[data-feature="authority"] dd')).toHaveText('0.61');
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(territory.locator('.compass-numbers > div').filter({ hasText: 'Liberty–authority' }).locator('strong')).toHaveText('+0.61');
  await expect(territory.getByText('Present-day geographic reference', { exact: true })).toBeVisible();
});

test('shows Portugal’s comparable cabinet readings and present programme in both views', async ({ page }) => {
  test.setTimeout(120_000);
  const graph = governmentEvidence(page);
  const territory = evidence(page);
  const economic = territory.locator('.compass-numbers > div').filter({ hasText: 'Economic left–right' }).locator('strong');
  const authority = territory.locator('.compass-numbers > div').filter({ hasText: 'Liberty–authority' }).locator('strong');
  await openAtlas(page, '?year=2020&view=network&node=ref:PRT&feature=economic');
  await expect(graph.getByRole('heading', { name: 'Portuguese Republic under the 1976 Constitution' })).toBeVisible({ timeout: 35_000 });
  await expect(graph.locator('[data-feature="economic"] dd')).toHaveText('-0.15');
  await graph.getByText('Territory review', { exact: true }).click();
  await expect(graph.getByText(/Alternative economic reading.*António Costa/)).toBeVisible();
  await expect(graph.getByText(/Alternative economic reading.*de Sousa/)).toBeVisible();
  await page.getByRole('button', { name: 'Territory', exact: true }).click();
  await expect(economic).toHaveText('-0.15');
  await territory.getByText('Territory review', { exact: true }).click();
  await expect(territory.getByText(/Alternative economic reading.*António Costa/)).toBeVisible();
  await expect(territory.getByText(/Alternative economic reading.*de Sousa/)).toBeVisible();

  await yearField(page).press('ArrowRight');
  await expect(yearField(page)).toHaveValue('2021');
  await expect(economic).toHaveText('-0.15');
  await expect(territory.getByText(/Alternative economic reading.*António Costa/)).toBeVisible();
  await expect(territory.getByText('Alternative economic reading', { exact: true })).toHaveCount(1);

  await yearField(page).fill('2024');
  await yearField(page).press('Enter');
  await expect(economic).toHaveText('0.00');
  await yearField(page).fill('2026');
  await yearField(page).press('Enter');
  await expect(territory.getByText('Reviewed government programme · 6 December 2026')).toBeVisible();
  await expect(economic).toHaveText('-0.38');
  await expect(authority).toHaveText('≈-0.74');
  await territory.getByText('Liberty–authority evidence', { exact: true }).click();
  await expect(territory.getByText('Reviewed extrapolation within the same scope', { exact: true })).toBeVisible();
  await page.getByLabel('Color by').selectOption('authority');
  await page.getByRole('button', { name: 'Network', exact: true }).click();
  await expect(graph.getByRole('heading', { name: 'Portuguese Republic under the second Montenegro cabinet' })).toBeVisible();
  await expect(graph.locator('[data-feature="authority"] dd')).toHaveText('≈-0.74');
  await expect(graph.locator('[data-feature="legislative-checks"] dd')).toHaveText('—');
});

test('keeps Korea’s 1910 territorial status conflict available in both views', async ({ page }) => {
  await openAtlas(page, '?year=1910&view=network&node=gw:730&feature=sovereignty');
  const government = governmentEvidence(page);
  const territory = evidence(page);
  for (const [mode, panel] of [['Network', government], ['Territory', territory]] as const) {
    await page.getByRole('button', { name: mode, exact: true }).click();
    await expect(panel.getByRole('heading', { name: 'Korea under Japanese colonial rule', exact: true })).toBeVisible();
    await expect(panel.locator('[data-feature="sovereignty"] dd')).toHaveText('—');
    await panel.getByText('Territory review', { exact: true }).click();
    await expect(panel.getByText('Original source value').locator('..')).toHaveText('Original source value · 1.00');
    await expect(panel.getByText(/29 August 1910 publication and declarations/)).toBeVisible();
  }
});

test('shows Korea’s southern 1947 legislative evidence and the separate 1948 Republic', async ({ page }) => {
  await openAtlas(page, '?year=1947&view=network&node=gw:732&feature=elected-legislature');
  const government = governmentEvidence(page);
  const territory = evidence(page);
  const legislature = '[data-feature="elected-legislature"] dd';
  for (const [mode, panel] of [['Network', government], ['Territory', territory]] as const) {
    await page.getByRole('button', { name: mode, exact: true }).click();
    await expect(panel.getByRole('heading', { name: 'Southern Korea under U.S. military administration', exact: true })).toBeVisible();
    await expect(panel.locator(legislature)).toHaveText('—');
    await expect(panel.locator('[data-feature="authority"] dd')).toHaveText('0.56');
    await panel.getByText('Territory review', { exact: true }).click();
    await expect(panel.getByText('Original source value').locator('..')).toHaveText('Original source value · 0.00');
    await expect(panel.getByText(/Public Act No. 5 signed by the deputy governor/)).toBeVisible();
  }
  await yearField(page).press('ArrowRight');
  await expect(territory.locator(legislature)).toHaveText('1.00');
  await expect(territory.locator('[data-feature="economic"] dd')).toHaveText('0.75');
  await page.getByRole('button', { name: 'Network', exact: true }).click();
  await expect(government.getByRole('heading', { name: 'First Republic of Korea at proclamation', exact: true })).toBeVisible();
  await expect(government.locator('[data-feature="economic"] dd')).toHaveText('0.75');
});

test('shows Korea’s 2026 programme alongside a separate regional authority estimate', async ({ page }) => {
  await openAtlas(page, '?year=2026&view=network&node=ref:KOR&feature=authority');
  const government = governmentEvidence(page);
  const territory = evidence(page);
  await expect(government.locator('[data-feature="economic"] dd')).toHaveText('-0.38');
  await expect(government.locator('[data-feature="authority"] dd')).toHaveText(/^≈\s*0.15$/);
  for (const [mode, panel] of [['Network', government], ['Territory', territory]] as const) {
    await page.getByRole('button', { name: mode, exact: true }).click();
    await panel.getByText('Territory review', { exact: true }).click();
    await expect(panel.getByText(/new cases and changed review powers/)).toBeVisible();
  }
  await expect(territory.locator('.compass-numbers strong').first()).toHaveText('-0.38');
  await expect(territory.locator('.compass-numbers strong').nth(1)).toHaveText(/^≈\s*\+0.15$/);
});

test('joins Serbia and Yugoslavia observations only to the matching geographic scopes', async ({ request }) => {
  const years = [1878, 1879, 1917, 1918, 1942, 1945, 1999, 2006, 2008, 2020];
  const frames = await Promise.all(years.map(async (year) => {
    const response = await request.get(`data/network/${year}.json`);
    expect(response.ok()).toBeTruthy();
    return (await response.json()) as NetworkFrame;
  }));
  const node = (frame: number, id: string) => frames[frame].nodes.find((record) => record.id === id);
  expect(node(0, 'ref:SRB')?.label).toContain('international recognition');
  expect(node(1, 'gw:340')?.label).toBe('Independent Principality of Serbia');
  expect(node(2, 'gw:340')?.seriesNote?.[0]).toContain('occupation zones');
  expect(node(3, 'gw:345')?.evidence).toMatchObject({ vdem: { record: '198' }, lied: { scope: 'Yugoslavia' } });
  expect(node(4, 'gw:345')?.evidence).toEqual({ lied: { record: '345/198', scope: 'Yugoslavia' } });
  expect(node(4, 'ref:SRB')?.evidence).toEqual({ vdem: { record: '198', scope: 'Serbia' } });
  expect(frames[4].links.some(([left, right]) => left === 'gw:345' || right === 'gw:345')).toBe(true);
  expect(frames[4].links.some(([left, right]) => left === 'ref:SRB' || right === 'ref:SRB')).toBe(false);
  expect(node(5, 'gw:345')?.vector.slice(0, 2)).toEqual([-0.75, 0.732]);
  expect(node(6, 'gw:345')?.evidence.lied.scope).toBe('Serbia-Montenegro');
  expect(node(6, 'ref:KOS')?.evidence.vdem.record).toBe('43');
  expect(node(6, 'ref:SRB')?.evidence.vdem.record).toBe('198');
  expect(node(7, 'gw:340')?.evidence).toEqual({});
  expect(node(7, 'ref:SRB')?.vector.slice(0, 2)).toEqual([0.75, -0.64]);
  expect(node(8, 'gw:347')?.unit).toBe('KOS');
  expect(node(8, 'gw:347')?.evidence).toMatchObject({ vdem: { record: '43' }, lied: { record: '347/43' } });
  expect(node(9, 'ref:KOS')?.vector[1]).toBe(-0.406);
  expect(node(9, 'ref:SRB')?.vector[1]).toBe(-0.14);
});
