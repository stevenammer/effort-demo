// Synthetic isolated browser regression, including a deliberately unsafe UI variant.
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { createDemoServer } from './serve.mjs';
const { chromium } = await import(process.env.PLAYWRIGHT_DIR ? pathToFileURL(`${process.env.PLAYWRIGHT_DIR}/index.mjs`) : 'playwright');
const server = createDemoServer(); await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox'] });
async function check(width, mutant = false) {
  const context = await browser.newContext({ viewport: { width, height: 800 }, serviceWorkers: 'block' });
  const errors = [], external = [];
  await context.route('**/*', async route => {
    const url = route.request().url();
    if (!url.startsWith(base + '/')) { external.push(url); return route.abort(); }
    if (mutant && url.endsWith('/public/app.js')) {
      const response = await route.fetch(); let code = await response.text();
      const needle = "$('now-done').onclick = () => {";
      assert.ok(code.includes(needle));
      code = code.replace(needle, "$('now-done').onclick = async () => { state = await store.complete(state.now); render(); return;");
      return route.fulfill({ response, body: code });
    }
    return route.continue();
  });
  try {
    const page = await context.newPage(); page.on('pageerror', e => errors.push(e.message));
    await page.goto(base + '/public/'); await page.locator('#now-done:visible').waitFor(); await page.waitForFunction(() => document.querySelector('#now-title').textContent.length > 0);
    const quote = await page.locator('#now-title').textContent();
    const receipts = () => page.evaluate(async () => {
      const dbs = await indexedDB.databases(); const db = await new Promise((resolve, reject) => { const r = indexedDB.open(dbs[0].name); r.onsuccess = () => resolve(r.result); r.onerror = () => reject(r.error); });
      const events = await new Promise((resolve, reject) => { const r = db.transaction('intentEvents').objectStore('intentEvents').getAll(); r.onsuccess = () => resolve(r.result); r.onerror = () => reject(r.error); }); db.close(); return events.filter(e => e.state === 'COMPLETE');
    });
    const checkProofCount = async expected => {
      await page.locator('[data-view="spans"]').first().click();
      const card = page.locator('#span-list .span-card').filter({ has: page.getByRole('link', { name: 'Proof', exact: true }) });
      assert.equal(await card.locator('p').filter({ hasText: /^\d+ completion receipts?$/ }).textContent(), expected);
      await page.locator('[data-view="home"]').first().click();
    };
    await checkProofCount('0 completion receipts');
    await page.locator('#now-done').click();
    assert.equal(await page.locator('#complete-dialog').evaluate(d => d.open), true, 'Done must open confirmation');
    assert.equal(await page.locator('#complete-quote').textContent(), quote);
    assert.equal(await page.evaluate(() => document.activeElement.id), 'complete-cancel');
    assert.equal((await receipts()).length, 0);
    await page.locator('#complete-cancel').click(); assert.equal(await page.evaluate(() => document.activeElement.id), 'now-done');
    await page.reload(); await page.waitForFunction(() => document.querySelector('#now-title').textContent.length > 0); await page.locator('#now-done:visible').waitFor(); assert.equal(await page.locator('#now-title').textContent(), quote); assert.equal((await receipts()).length, 0);
    await page.locator('#now-done').click(); await page.keyboard.press('Escape'); assert.equal((await receipts()).length, 0);
    await page.locator('#now-done').click(); await page.locator('#complete-confirm').click(); await page.locator('#now-done').waitFor({state:'hidden'}); assert.equal((await receipts()).length, 1);
    await page.reload(); await page.waitForFunction(() => document.querySelector('#now-title').textContent.length > 0); await page.locator('#now-done').waitFor({state:'hidden'}); assert.equal((await receipts()).length, 1);
    await checkProofCount('1 completion receipt');
    assert.deepEqual(errors, []); assert.deepEqual(external, []);
  } finally { await context.close(); }
}
try {
  for (const width of [320, 390]) await check(width);
  await assert.rejects(check(320, true), /Done must open confirmation/);
  console.log('Completion confirmation: 320px and 390px passed; unsafe single-tap variant rejected.');
} finally { await browser.close(); await new Promise(r => server.close(r)); }
