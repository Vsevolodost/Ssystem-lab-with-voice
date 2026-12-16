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
      const nav = page.getByRole('navigation', { name: 'Подготовка к собеседованию' });
      await page.goto(origin + '/');
      const tabLoads = documentLoads;
      await nav.getByRole('link', { name: 'База знаний', exact: true }).click();
      assert(await page.getByRole('heading', { name: 'База знаний', exact: true }).isVisible());
      assert.equal(await page.locator('.knowledge-topic').count(), 8);
      await page.locator('.knowledge-topic[data-knowledge-topic=events]').click();
      assert((await page.locator('.knowledge-reference').innerText()).includes('Kafka'));
      assert(await page.locator('.knowledge-example').isVisible());
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Knowledge no horizontal overflow');
      await nav.getByRole('link', { name: 'Тренировка', exact: true }).click();
      assert((await page.locator('.interview-practice-card .overline').innerText()).includes('1 из 5'));
      const originalQuestion = await page.locator('#interview-practice-question').innerText();
      const draftText = 'черновик-для-проверки-123';
      await page.locator('#interview-practice-draft').fill(draftText);
      await page.locator('.interview-practice-answer summary').click();
      assert(await page.locator('.interview-practice-answer p').first().isVisible());
      await page.getByRole('button', { name: 'Повторить', exact: true }).click();
      await page.getByRole('button', { name: 'Следующий вопрос', exact: true }).click();
      assert.equal(await page.locator('#interview-practice-draft').inputValue(), '');
      assert.equal(await page.evaluate(value => Object.values(localStorage).some(text => text.includes(value)), draftText), false);
      await page.getByRole('button', { name: 'Завершить тренировку', exact: true }).click();
      assert(await page.getByRole('heading', { name: 'Итог тренировки', exact: true }).isVisible());
      assert(await page.locator('.interview-practice-weak-list').getByText(originalQuestion, { exact: true }).isVisible());
      assert.equal(documentLoads, tabLoads, 'Switching platform sections must not reload the document');
      await page.goBack();
      assert(await page.getByRole('heading', { name: 'База знаний', exact: true }).isVisible());
      await page.goto(origin + '/index.html?view=practice');
      assert(await page.locator('#interview-practice-repeat').isEnabled(), 'Weak topics persist after reload');
      await page.locator('#interview-practice-repeat').click();
      assert.equal(await page.locator('#interview-practice-question').innerText(), originalQuestion);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Practice no horizontal overflow');
      if (process.env.SYSTEM_LAB_SCREENSHOTS) await page.screenshot({path: process.env.SYSTEM_LAB_SCREENSHOTS + '/practice-' + label + '.png'});
      await nav.getByRole('link', { name: 'Мой прогресс', exact: true }).click();
      assert(await page.getByRole('heading', { name: 'Моё обучение', exact: true }).isVisible());
      await page.goto(origin + '/course.html?skill=kafka');
      assert(await page.locator('.lesson-brief').isVisible(), 'Legacy lesson still works');
      await page.locator('[data-state=understood]').click();
      await page.reload();
      assert.equal(await page.locator('[data-state=understood]').getAttribute('aria-pressed'), 'true');
      assert.deepEqual(errors, [], 'No page errors');
      console.log(label + ': Q&A, knowledge, practice/repeat and privacy, no tab reload, bookmarks, theme, progress: OK');
    } finally {
      await page.close();
    }
  }
} finally {
  await browser?.close();
  server.close();
}
