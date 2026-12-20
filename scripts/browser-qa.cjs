#!/usr/bin/env node
'use strict';

/*
 * Headless browser smoke test for the static CV site.
 * The workflow installs Playwright outside the repository and provides PLAYWRIGHT_MODULE.
 * This is a local-checkout browser test, not a test of the public GitHub Pages deployment.
 */
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const root = process.cwd();
const artifactsDir = path.join(root, 'qa-artifacts');
fs.mkdirSync(artifactsDir, { recursive: true });
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp'
};

function startServer() {
  const server = http.createServer((request, response) => {
    let pathname;
    try {
      pathname = decodeURIComponent(new URL(request.url, 'http://127.0.0.1').pathname);
    } catch {
      response.writeHead(400).end('Bad request');
      return;
    }
    if (pathname === '/') pathname = '/index.html';
    const filename = path.resolve(root, '.' + pathname);
    if (!filename.startsWith(root + path.sep)) {
      response.writeHead(403).end('Forbidden');
      return;
    }
    fs.readFile(filename, (error, buffer) => {
      if (error) {
        response.writeHead(error.code === 'ENOENT' ? 404 : 500).end('Not found');
        return;
      }
      response.writeHead(200, {
        'Content-Type': mime[path.extname(filename).toLowerCase()] || 'application/octet-stream',
        'Cache-Control': 'no-store'
      });
      response.end(buffer);
    });
  });
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      resolve({ server, url: 'http://127.0.0.1:' + address.port });
    });
  });
}

async function waitForRows(page, count) {
  await page.waitForFunction(
    (expected) => document.querySelectorAll('#projTable tbody tr').length === expected,
    count,
    { timeout: 10000 }
  );
}

async function main() {
  const { server, url } = await startServer();
  let browser;
  const pageErrors = [];
  let checks = 0;
  const pass = (name) => {
    checks += 1;
    process.stdout.write('PASS  ' + name + '\n');
  };

  try {
    browser = await chromium.launch({ headless: true });
    const page = await browser.newPage({
      viewport: { width: 1600, height: 1000 },
      deviceScaleFactor: 1
    });
    page.on('pageerror', (error) => pageErrors.push(error.message));

    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() =>
      document.querySelectorAll('#nav a').length >= 5 &&
      document.querySelectorAll('#pages .card').length > 0,
      undefined,
      { timeout: 15000 }
    );
    await page.waitForTimeout(250);
    assert.equal(await page.locator('#err').isVisible(), false, 'Initial render exposed the hidden error fallback');
    assert.equal(await page.locator('#pages .card').count() > 0, true);
    pass('initial RU render, content fetch, gallery and navigation');

    const initialCarouselOffset = await page.locator('#pages').evaluate((element) => element.scrollLeft);
    await page.locator('#slNext').click();
    await page.waitForFunction((initial) => {
      const element = document.querySelector('#pages');
      return element && element.scrollLeft > initial + 5;
    }, initialCarouselOffset, { timeout: 5000 });
    await page.locator('#slPrev').click();
    await page.waitForFunction((initial) => {
      const element = document.querySelector('#pages');
      return element && Math.abs(element.scrollLeft - initial) <= 5;
    }, initialCarouselOffset, { timeout: 7000 });
    pass('frozen carousel: next and previous arrows move and return to the original page');

    await page.locator('#vTable').click();
    await waitForRows(page, 15);
    let dimensions = await page.evaluate(() => {
      const frame = document.querySelector('#projTable');
      const skills = document.querySelector('#skillsTable');
      const table = frame.querySelector('table');
      const a = frame.getBoundingClientRect();
      const b = skills.getBoundingClientRect();
      return {
        tableWidth: table.getBoundingClientRect().width,
        frameLeft: a.left,
        frameRight: a.right,
        skillsLeft: b.left,
        skillsRight: b.right,
        background: getComputedStyle(frame).backgroundColor,
        tableColumns: table.tHead.rows[0].cells.length
      };
    });
    assert.equal(dimensions.tableWidth, 1440);
    assert.equal(dimensions.tableColumns, 8);
    assert.ok(Math.abs(dimensions.frameLeft - dimensions.skillsLeft) <= 1);
    assert.ok(Math.abs(dimensions.frameRight - dimensions.skillsRight) <= 1);
    assert.equal(dimensions.background, 'rgba(0, 0, 0, 0)');
    pass('commercial results: 1440px / 8 columns, shared outer edges, transparent side fill');

    await page.locator('#trackIndependent').click();
    await waitForRows(page, 8);
    dimensions = await page.evaluate(() => {
      const frame = document.querySelector('#projTable');
      const table = frame.querySelector('table');
      const tableRect = table.getBoundingClientRect();
      const frameRect = frame.getBoundingClientRect();
      return {
        tableWidth: tableRect.width,
        frameClientWidth: frame.clientWidth,
        tableLeft: tableRect.left,
        frameContentLeft: frameRect.left + frame.clientLeft,
        columns: table.tHead.rows[0].cells.length
      };
    });
    assert.ok(dimensions.tableWidth >= 1050, 'Personal results fell below 1050px minimum');
    assert.ok(Math.abs(dimensions.tableWidth - dimensions.frameClientWidth) <= 1,
      'Personal table does not fill the available frame: ' + JSON.stringify(dimensions));
    assert.ok(Math.abs(dimensions.tableLeft - dimensions.frameContentLeft) <= 1,
      'Personal table has an unexpected left side gap: ' + JSON.stringify(dimensions));
    assert.equal(dimensions.columns, 3);
    pass('personal results: fill available desktop frame, minimum 1050px / 3 columns');

    await page.locator('#trackProfessional').click();
    await waitForRows(page, 15);
    await page.locator('#projTable th[data-key="title"]').click();
    await page.waitForFunction(() => {
      const header = document.querySelector('#projTable th[data-key="title"]');
      return header && (header.classList.contains('asc') || header.classList.contains('desc'));
    });
    assert.equal(await page.locator('#projTable tbody tr').count(), 15);
    pass('results sorting keeps the commercial row set intact');

    await page.locator('#langBtn').click();
    await page.waitForFunction(() => document.documentElement.lang === 'en');
    await waitForRows(page, 15);
    const englishHeader = await page.locator('#projTable thead th').first().textContent();
    assert.match(englishHeader, /Project/i);
    await page.locator('#trackIndependent').click();
    await waitForRows(page, 8);
    await page.locator('#trackProfessional').click();
    await waitForRows(page, 15);
    pass('EN localization and both collections render');

    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(150);
    const mobileCommercial = await page.evaluate(() => {
      const frame = document.querySelector('#projTable');
      return {
        viewport: window.innerWidth,
        document: document.documentElement.scrollWidth,
        client: frame.clientWidth,
        content: frame.scrollWidth,
        table: frame.querySelector('table').getBoundingClientRect().width
      };
    });
    assert.ok(mobileCommercial.document <= mobileCommercial.viewport + 1,
      'Commercial table creates page-level horizontal overflow: ' + JSON.stringify(mobileCommercial));
    assert.ok(mobileCommercial.content > mobileCommercial.client,
      'Commercial results must scroll inside #projTable');
    await page.locator('#trackIndependent').click();
    await waitForRows(page, 8);
    const mobilePersonal = await page.evaluate(() => {
      const frame = document.querySelector('#projTable');
      return {
        viewport: window.innerWidth,
        document: document.documentElement.scrollWidth,
        client: frame.clientWidth,
        content: frame.scrollWidth,
        table: frame.querySelector('table').getBoundingClientRect().width
      };
    });
    assert.ok(mobilePersonal.document <= mobilePersonal.viewport + 1,
      'Personal table creates page-level horizontal overflow: ' + JSON.stringify(mobilePersonal));
    assert.ok(mobilePersonal.content > mobilePersonal.client,
      'Personal results must scroll inside #projTable');
    pass('mobile 390px: both tables scroll locally without page-level overflow');

    await page.setViewportSize({ width: 2285, height: 1080 });
    await page.waitForTimeout(150);
    const wide = await page.evaluate(() => ({
      viewport: window.innerWidth,
      document: document.documentElement.scrollWidth,
      frame: document.querySelector('#projTable').getBoundingClientRect().toJSON(),
      skills: document.querySelector('#skillsTable').getBoundingClientRect().toJSON()
    }));
    assert.ok(wide.document <= wide.viewport + 1, 'Wide viewport creates page-level horizontal overflow');
    assert.ok(Math.abs(wide.frame.left - wide.skills.left) <= 1);
    assert.ok(Math.abs(wide.frame.right - wide.skills.right) <= 1);
    pass('wide CSS viewport (~70% desktop zoom equivalent): aligned outer edges and no page overflow');

    await page.evaluate(() => {
      document.getElementById('skills').scrollIntoView({ block: 'start', behavior: 'instant' });
    });
    await page.waitForFunction(() =>
      document.querySelector('#nav a[href="#skills"]')?.getAttribute('aria-current') === 'location'
    );
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForFunction(() =>
      document.querySelector('#nav a[href="#contacts"]')?.getAttribute('aria-current') === 'location'
    );
    pass('browser scroll updates active navigation and bottom Contacts override');

    assert.deepEqual(pageErrors, [], 'Browser page errors: ' + pageErrors.join('; '));
    assert.equal(await page.locator('#err').isVisible(), false, 'Render error box is visible');
    pass('no uncaught page errors or Render error');

    const liveUrl = process.env.LIVE_CV_URL;
    if (liveUrl) {
      const livePage = await browser.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1 });
      const liveErrors = [];
      livePage.on('pageerror', (error) => liveErrors.push(error.message));
      let liveResponse = null;
      try {
        liveResponse = await livePage.goto(liveUrl, { waitUntil: 'domcontentloaded', timeout: 20000 });
      } catch (error) {
        process.stdout.write('SKIP  live Pages URL not reachable from this runner: ' + error.message + '\\n');
      }
      if (liveResponse) {
        assert.equal(liveResponse.status(), 200, 'Live Pages HTTP status');
        await livePage.waitForFunction(() => document.querySelectorAll('#nav a').length >= 5 && document.querySelectorAll('#pages .card').length > 0, undefined, { timeout: 20000 });
        assert.equal(await livePage.locator('#err').isVisible(), false, 'Live RU page shows error box');
        await livePage.screenshot({ path: path.join(artifactsDir, 'live-gallery-ru-desktop.png') });
        pass('live GitHub Pages: HTTP 200 and initial RU render');
        await livePage.locator('#vTable').click();
        await livePage.waitForFunction((expected) => document.querySelectorAll('#projTable tbody tr').length === expected, 15, { timeout: 15000 });
        const liveWidth = await livePage.locator('#projTable table').evaluate((element) => element.getBoundingClientRect().width);
        assert.equal(liveWidth, 1440, 'Live commercial table width');
        await livePage.locator('#projTable').screenshot({ path: path.join(artifactsDir, 'live-commercial-results-desktop.png') });
        pass('live GitHub Pages: commercial results render at 1440px');
        await livePage.locator('#langBtn').click();
        await livePage.waitForFunction(() => document.documentElement.lang === 'en', undefined, { timeout: 15000 });
        await livePage.waitForFunction((expected) => document.querySelectorAll('#projTable tbody tr').length === expected, 15, { timeout: 15000 });
        const liveEnglishHeader = await livePage.locator('#projTable thead th').first().textContent();
        assert.match(liveEnglishHeader, /Project/i);
        assert.deepEqual(liveErrors, [], 'Live page errors: ' + liveErrors.join('; '));
        assert.equal(await livePage.locator('#err').isVisible(), false, 'Live EN page shows error box');
        pass('live GitHub Pages: EN localization and no runtime errors');

        await livePage.locator('#trackIndependent').click();
        await livePage.waitForFunction((expected) => document.querySelectorAll('#projTable tbody tr').length === expected, 8, { timeout: 15000 });
        const livePersonal = await livePage.locator('#projTable table').evaluate((element) => {
          const frame = document.querySelector('#projTable');
          const tableRect = element.getBoundingClientRect();
          const frameRect = frame.getBoundingClientRect();
          return {
            width: tableRect.width,
            frameClientWidth: frame.clientWidth,
            leftGap: tableRect.left - (frameRect.left + frame.clientLeft),
            columns: element.tHead.rows[0].cells.length
          };
        });
        assert.ok(livePersonal.width >= 1050, 'Live personal table fell below 1050px minimum');
        assert.ok(Math.abs(livePersonal.width - livePersonal.frameClientWidth) <= 1,
          'Live personal table leaves side space: ' + JSON.stringify(livePersonal));
        assert.ok(Math.abs(livePersonal.leftGap) <= 1,
          'Live personal table has a left side gap: ' + JSON.stringify(livePersonal));
        assert.equal(livePersonal.columns, 3, 'Live personal table column count');
        await livePage.locator('#projTable').screenshot({ path: path.join(artifactsDir, 'live-personal-results-desktop.png') });
        pass('live GitHub Pages: Personal table fills its desktop frame, minimum 1050px / 3 columns');

        await livePage.setViewportSize({ width: 390, height: 844 });
        await livePage.waitForTimeout(120);
        const liveMobilePersonal = await livePage.evaluate(() => ({
          viewport: window.innerWidth,
          document: document.documentElement.scrollWidth,
          client: document.querySelector('#projTable').clientWidth,
          content: document.querySelector('#projTable').scrollWidth
        }));
        assert.ok(liveMobilePersonal.document <= liveMobilePersonal.viewport + 1,
          'Live Personal table causes page-level overflow: ' + JSON.stringify(liveMobilePersonal));
        assert.ok(liveMobilePersonal.content > liveMobilePersonal.client,
          'Live Personal table is not locally scrollable');
        await livePage.locator('#projTable').screenshot({ path: path.join(artifactsDir, 'live-personal-results-mobile.png') });
        pass('live GitHub Pages: Personal results stay in local scroll on 390px viewport');

        await livePage.locator('#trackProfessional').click();
        await livePage.waitForFunction((expected) => document.querySelectorAll('#projTable tbody tr').length === expected, 15, { timeout: 15000 });
        const liveMobileCommercial = await livePage.evaluate(() => ({
          viewport: window.innerWidth,
          document: document.documentElement.scrollWidth,
          client: document.querySelector('#projTable').clientWidth,
          content: document.querySelector('#projTable').scrollWidth
        }));
        assert.ok(liveMobileCommercial.document <= liveMobileCommercial.viewport + 1,
          'Live Commercial table causes page-level overflow: ' + JSON.stringify(liveMobileCommercial));
        assert.ok(liveMobileCommercial.content > liveMobileCommercial.client,
          'Live Commercial table is not locally scrollable');
        await livePage.locator('#projTable').screenshot({ path: path.join(artifactsDir, 'live-commercial-results-mobile.png') });
        pass('live GitHub Pages: Commercial results stay in local scroll on 390px viewport');
      }
      await livePage.close();
    }

    process.stdout.write('\\n' + checks + '/' + checks + ' browser checks passed\\n');
  } finally {
    if (browser) await browser.close();
    await new Promise((resolve) => server.close(resolve));
  }
}

main().catch((error) => {
  process.stderr.write((error && error.stack) || String(error));
  process.exitCode = 1;
});
