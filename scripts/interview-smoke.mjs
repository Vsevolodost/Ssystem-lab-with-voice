import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { resolve, relative, isAbsolute, sep, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = fileURLToPath(new URL('../', import.meta.url));
const types = { '.html': 'text/html;charset=utf-8', '.js': 'application/javascript;charset=utf-8',
  '.css': 'text/css;charset=utf-8', '.webp': 'image/webp', '.png': 'image/png' };
const server = createServer(async (req, res) => {
  try {
    const { pathname } = new URL(req.url, 'http://127.0.0.1');
    const file = resolve(root, '.' + decodeURIComponent(pathname === '/' ? '/index.html' : pathname));
    const rel = relative(root, file);
    const ext = types[extname(file)];
    if (!rel || rel === '..' || rel.startsWith('..' + sep) || isAbsolute(rel) || !ext ||
        rel.split(sep).some(part => part.startsWith('.'))) {
      res.writeHead(404).end();
      return;
    }
    const data = await readFile(file);
    res.writeHead(200, { 'content-type': ext }).end(data);
  } catch {
    res.writeHead(404).end();
  }
});
server.listen(0, '127.0.0.1');
await once(server, 'listening');
const origin = 'http://127.0.0.1:' + server.address().port;
let browser;
try {
  const executablePath = process.env.SYSTEM_LAB_BROWSER_PATH;
  browser = await chromium.launch(executablePath ? { executablePath } : {});
  for (const [label, viewport] of [
    ['desktop', { width: 1366, height: 800 }],
    ['mobile', { width: 390, height: 844 }]
  ]) {
    const page = await browser.newPage({ viewport, colorScheme: 'light' });
    page.setDefaultTimeout(7500);
    const errors = [];
    let documentLoads = 0;
    page.on('pageerror', error => errors.push(error.message));
    page.on('request', request => {
      if (request.isNavigationRequest() && request.frame() === page.mainFrame()) documentLoads++;
    });
    try {
      const response = await page.goto(origin + '/', { waitUntil: 'domcontentloaded' });
      assert.equal(response.status(), 200);
      const guide = page.locator('.interview-guide');
      assert(await guide.getByRole('heading', { name: 'Собеседование системного аналитика', exact: true }).isVisible());
      assert(await page.locator('#q-core-types .interview-guide-answer').isVisible(), 'A ready answer is visible without clicks');
      const search = guide.getByRole('searchbox', { name: 'Найти вопрос' });
      await search.fill('кафка');
      assert(await page.locator('#q-core-kafka .interview-guide-answer').isVisible(), 'Russian search opens the Kafka answer');
      assert(await page.locator('#q-core-types').isHidden());
      await search.fill('явно-несуществующий-запрос-000');
      assert(await page.getByText('Ничего не найдено.', { exact: false }).isVisible());
      await search.fill('');
      await page.locator('#interview-guide-category').selectOption('requirements');
      assert(await page.locator('#q-core-types').isVisible());
      assert(await page.locator('#q-core-kafka').isHidden());
      assert.equal(documentLoads, 1, 'Search and topic filtering must not navigate');
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'No horizontal overflow');
      await page.locator('#theme-toggle').click();
      assert.equal(await page.locator('html').getAttribute('data-theme'), 'dark');
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'No horizontal overflow in dark theme');
      await page.goto(origin + '/index.html#q-core-design-review');
      await page.locator('#q-core-design-review .interview-guide-answer').waitFor();
      await guide.getByRole('link', { name: 'Мой прогресс', exact: true }).click();
      assert(await page.getByRole('heading', { name: 'Моё обучение', exact: true }).isVisible());
      await page.goto(origin + '/course.html?skill=kafka');
      assert(await page.locator('.lesson-brief').isVisible(), 'Legacy lesson still works');
      await page.locator('[data-state=understood]').click();
      await page.reload();
      assert.equal(await page.locator('[data-state=understood]').getAttribute('aria-pressed'), 'true');
      assert.deepEqual(errors, [], 'No page errors');
      console.log(label + ': answers, search, topic filter, bookmark, theme, progress: OK');
    } finally {
      await page.close();
    }
  }
} finally {
  await browser?.close();
  server.close();
}
