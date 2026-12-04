import { expect, test } from '@playwright/test';

test('home uses the official logo and exposes all service and news links', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Warehousing and freight, from Edmonton.' })).toBeVisible();
  const logo = page.getByRole('link', { name: 'Transwest Express home' }).locator('img');
  await expect(logo).toHaveAttribute('src', '/images/logo.webp');
  await expect.poll(() => logo.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  await expect(page.getByRole('link', { name: 'Explore Services', exact: true })).toHaveAttribute('href', '#services');
  for (const service of ['Warehousing', 'Long-Haul Trucking', 'Refrigerated Freight', 'Specialized Transportation']) {
    await expect(page.getByRole('link', { name: `Explore ${service}`, exact: true })).toBeVisible();
  }
  await page.getByRole('link', { name: 'Read the announcement' }).click();
  await expect(page.getByRole('heading', { name: 'Transwest Express joins Guardium Group of Companies' })).toBeVisible();
});

test('a service CTA selects that service and shows the relevant prompt', async ({ page }) => {
  await page.goto('/services/refrigerated-freight');
  await page.getByRole('main').getByRole('link', { name: 'Get a Quote' }).first().click();
  await expect(page).toHaveURL(/\/contact\?service=refrigerated-freight#quote$/);
  await expect(page.getByRole('radio', { name: 'Refrigerated Freight' })).toBeChecked();
  await expect(page.getByText('Include the freight type, required temperature, route, and timing.')).toBeVisible();
  await page.getByText('Warehousing', { exact: true }).filter({ visible: true }).and(page.locator('.pill span')).click();
  await expect(page.getByRole('radio', { name: 'Warehousing' })).toBeChecked();
});

test('mobile navigation is keyboard dismissible and has no horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open navigation' }).click();
  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  await expect(nav.getByRole('link', { name: 'About Us' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(nav).toBeHidden();
  await expect(page.getByRole('button', { name: 'Open navigation' })).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('public routes, sitemap and missing-page behavior are served', async ({ request }) => {
  for (const route of ['/about', '/services', '/services/warehousing', '/services/long-haul-trucking', '/services/refrigerated-freight', '/services/specialized-transportation', '/news', '/news/transwest-express-joins-guardium-group', '/contact', '/robots.txt']) {
    expect((await request.get(route)).status(), route).toBe(200);
  }
  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).toContain('https://transwestexpress.ca/services/warehousing');
  expect((await request.get('/services/unknown')).status()).toBe(404);
});

test('a quote retry keeps its request ID when verification refreshes', async ({ page }) => {
  test.skip(!process.env.TEST_WITH_QUOTE_WIDGET, 'Start the test site with NEXT_PUBLIC_TURNSTILE_SITE_KEY set.');
  const attempts: { requestId: string; token: string }[] = [];
  await page.setViewportSize({ width: 320, height: 800 });
  await page.route('https://challenges.cloudflare.com/turnstile/v0/api.js*', (route) => route.fulfill({
    contentType: 'application/javascript',
    body: `let refresh;
      window.turnstile = {
        render(element, options) {
          let run = 0;
          const hidden = document.createElement('input');
          hidden.name = 'cf-turnstile-response';
          hidden.type = 'hidden';
          if (options['response-field'] !== false) element.appendChild(hidden);
          refresh = () => { hidden.value = 'verified-' + ++run; options.callback(hidden.value); };
          setTimeout(refresh, 0);
          return 'test-widget';
        }, reset() { setTimeout(refresh, 0); }, remove() {}
      };
      window.onloadTurnstileCallback?.();`,
  }));
  await page.route('**/api/quote', async (route) => {
    attempts.push(route.request().postDataJSON());
    await route.fulfill(attempts.length === 1
      ? { status: 502, json: { message: 'Please try submitting again.' } }
      : { status: 200, json: { ok: true } });
  });
  await page.goto('/contact?service=warehousing');
  await page.getByLabel('Full name').fill('Avery Smith');
  await page.getByLabel('Work email').fill('avery@example.com');
  await page.getByLabel('Request details').fill('Space for 12 pallets.');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  const send = page.getByRole('button', { name: 'Send Quote Request' });
  await send.click();
  await expect(page.getByRole('alert').filter({ hasText: 'Please try submitting again.' })).toBeVisible();
  await send.click();
  await expect(page.getByRole('status')).toContainText('Quote request submitted');
  expect(attempts.map(({ token }) => token)).toEqual(['verified-1', 'verified-2']);
  expect(attempts[1].requestId).toBe(attempts[0].requestId);
});

test('quote submission offers dispatch email when JavaScript is disabled', async ({ browser }) => {
  test.skip(!process.env.TEST_WITH_QUOTE_WIDGET, 'Start the test site with NEXT_PUBLIC_TURNSTILE_SITE_KEY set.');
  const context = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto(`${process.env.SITE_TEST_URL ?? 'http://127.0.0.1:3000'}/contact`);
    await expect(page.getByRole('button', { name: 'Send Quote Request' })).toBeDisabled();
    await expect(page.getByRole('link', { name: 'email dispatch', exact: true })).toHaveAttribute('href', 'mailto:dispatch@transwestexpress.ca');
  } finally {
    await context.close();
  }
});
