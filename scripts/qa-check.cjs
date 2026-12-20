#!/usr/bin/env node
'use strict';

/*
 * Dependency-free source QA for the static CV site.
 * Run from the repository root: node scripts/qa-check.cjs
 * This validates source/data contracts; it is not a substitute for live browser QA.
 */
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const root = process.cwd();
const htmlPath = path.join(root, 'index.html');
const contentPath = path.join(root, 'content.md');
const html = fs.readFileSync(htmlPath, 'utf8');
const markdown = fs.readFileSync(contentPath, 'utf8');
const results = [];
const check = (name, fn) => {
  try {
    fn();
    results.push({ name, ok: true });
  } catch (error) {
    results.push({ name, ok: false, error: error.message });
  }
};
const section = (sections, key, lang) =>
  sections.find((item) => item.key === key && item.lang === lang)?.rows ?? [];
const norm = (value) => String(value ?? '').trim().toLowerCase();
const duplicateValues = (values) => values.filter((value, i) => value && values.indexOf(value) !== i);

const inlineScript = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(inlineScript, 'Could not find the inline page script');
const parserStart = inlineScript.indexOf('function splitRow');
const parserEnd = inlineScript.indexOf('var LANG=');
assert.ok(parserStart >= 0 && parserEnd > parserStart, 'Could not locate the page Markdown parser');
const parseMD = new Function(inlineScript.slice(parserStart, parserEnd) + '\nreturn parseMD;')();
const sections = parseMD(markdown);

for (const lang of ['ru', 'en']) {
  const projects = section(sections, 'projects', lang);
  const resultsRows = section(sections, 'results', lang);
  const images = section(sections, 'images', lang);

  check(lang.toUpperCase() + ': 23 projects / results / images', () => {
    assert.equal(projects.length, 23);
    assert.equal(resultsRows.length, 23);
    assert.equal(images.length, 23);
  });

  check(lang.toUpperCase() + ': unique project names and IDs', () => {
    const names = projects.map((row) => norm(row['проект']));
    const ids = projects.map((row) => norm(row['№']));
    assert.deepEqual(duplicateValues(names), []);
    assert.deepEqual(duplicateValues(ids), []);
  });

  check(lang.toUpperCase() + ': commercial / personal split 15 / 8', () => {
    const commercial = projects.filter((row) => /^(коммерческие|commercial)$/i.test(row['коллекция'] || ''));
    const personal = projects.filter((row) => /^(собственные|personal)$/i.test(row['коллекция'] || ''));
    assert.equal(commercial.length, 15);
    assert.equal(personal.length, 8);
  });

  check(lang.toUpperCase() + ': every project has a result row', () => {
    const resultNames = new Set(resultsRows.map((row) => norm(row['проект'])));
    const aliases = {
      'space troopers td': 'hero defence',
      'zoo swat': 'zooswat',
      'girand: in lost city': 'girand'
    };
    const missing = projects
      .map((row) => norm(row['проект']))
      .filter((name) => !resultNames.has(name) && !resultNames.has(aliases[name] || ''));
    assert.deepEqual(missing, []);
  });

  check(lang.toUpperCase() + ': every project has an image mapping', () => {
    const imageNames = new Set(images.map((row) => norm(row['проект'])));
    const aliases = { 'zoo swat': 'zooswat' };
    const missing = projects
      .map((row) => norm(row['проект']))
      .filter((name) => !imageNames.has(name) && !imageNames.has(aliases[name] || ''));
    assert.deepEqual(missing, []);
  });

  check(lang.toUpperCase() + ': all local image files exist', () => {
    const missing = images
      .map((row) => String(row['изображение'] || '').trim())
      .filter((source) => source && !/^https?:\/\//i.test(source))
      .filter((source) => !fs.existsSync(path.resolve(root, source)));
    assert.deepEqual(missing, []);
  });
}

check('results wrapper shares the outer .wrap, not the inner table width', () => {
  assert.match(html, /<div class="wrap">\s*<div id="projTable" class="tbl-wrap tbl-projects"><\/div>\s*<\/div>/);
  assert.match(html, /table\.wide\{width:1440px;min-width:1440px;max-width:1440px;table-layout:fixed;margin:0 auto\}/);
  assert.match(html, /table\.wide\.personal-results\{width:100%;min-width:1050px;max-width:none\}/);
  assert.match(html, /#projTable\{background:transparent\}/);
});

check('commercial 1440px grid and responsive personal 100% grid', () => {
  const readWidths = (name, unit) => {
    const match = html.match(new RegExp('var ' + name + '=\\[([^\\]]+)\\]'));
    assert.ok(match, 'Missing ' + name);
    const expression = unit === 'px' ? /(\d+(?:\.\d+)?)px/g : /(\d+(?:\.\d+)?)%/g;
    return [...match[1].matchAll(expression)].map((value) => Number.parseFloat(value[1]));
  };
  const commercial = readWidths('RESULT_TABLE_COLUMN_WIDTHS', 'px');
  const personal = readWidths('PERSONAL_RESULTS_COLUMN_WIDTHS', '%');
  assert.equal(commercial.length, 8);
  assert.equal(commercial.reduce((a, b) => a + b, 0), 1440);
  assert.equal(personal.length, 3);
  assert.ok(Math.abs(personal.reduce((a, b) => a + b, 0) - 100) < 0.001);
});

check('Manrope faces 400 / 600 / 700 / 800 and pinned font versions', () => {
  for (const weight of [400, 600, 700, 800]) {
    assert.ok(html.includes('font-weight:' + weight + ';font-display:swap;src:url('), 'Missing Manrope ' + weight);
  }
  assert.equal((html.match(/manrope@5\.3\.2/g) || []).length, 8);
  assert.equal((html.match(/russo-one@5\.3\.1/g) || []).length, 2);
  assert.ok(!html.includes('manrope@latest'));
  assert.ok(!html.includes('russo-one@latest'));
});

check('table status and artifact link layout contracts are present', () => {
  assert.match(html, /\.badge\{[^}]*flex-direction:column;[^}]*align-items:center;[^}]*justify-content:center;[^}]*margin-top:8px/s);
  assert.match(html, /\.cellink\{[^}]*width:fit-content;[^}]*max-width:100%;[^}]*margin:0 auto;/s);
  assert.match(html, /\.rl-chip\{display:flex;justify-content:center/);
});

check('active navigation picks the last section that crossed its marker', () => {
  const start = inlineScript.indexOf('function updateActiveNav(){');
  const end = inlineScript.indexOf('function initSectionNav(){', start);
  assert.ok(start >= 0 && end > start, 'Could not find updateActiveNav');
  const navSource = inlineScript.slice(start, end);
  const ids = ['projects', 'skills', 'exp', 'edu', 'contacts'];

  function activeFor(rects, atBottom = false) {
    const active = {};
    const aria = {};
    const elements = Object.fromEntries(ids.map((id) => [id, {
      getBoundingClientRect: () => rects[id]
    }]));
    const anchors = ids.map((id) => ({
      getAttribute: () => '#' + id,
      classList: { toggle: (name, value) => { if (name === 'active') active[id] = value; } },
      setAttribute: (name, value) => { aria[id] = value; },
      removeAttribute: (name) => { delete aria[id]; }
    }));
    const dollar = (selector) => selector === '.nav' ? { offsetHeight: 72 } : null;
    const dollarAll = () => anchors;
    const documentMock = {
      getElementById: (id) => elements[id],
      documentElement: { scrollHeight: 10000 }
    };
    const windowMock = { innerHeight: 900, scrollY: atBottom ? 9100 : 0 };
    const update = new Function('$', '$$', 'document', 'window', navSource + '\nreturn updateActiveNav;')(
      dollar, dollarAll, documentMock, windowMock
    );
    update();
    const activeIds = ids.filter((id) => active[id]);
    const ariaIds = ids.filter((id) => aria[id] === 'location');
    assert.deepEqual(ariaIds, activeIds);
    assert.equal(activeIds.length, 1);
    return activeIds[0];
  }

  const base = {
    projects: { top: -900, bottom: -100 },
    skills: { top: 500, bottom: 900 },
    exp: { top: 1200, bottom: 1800 },
    edu: { top: 2200, bottom: 2800 },
    contacts: { top: 3200, bottom: 3800 }
  };
  assert.equal(activeFor({ ...base, projects: { top: 50, bottom: 400 } }), 'projects');
  assert.equal(activeFor({ ...base, projects: { top: -300, bottom: -20 } }), 'projects');
  assert.equal(activeFor({ ...base, skills: { top: 90, bottom: 900 } }), 'skills');
  assert.equal(activeFor({ ...base, skills: { top: -500, bottom: -20 }, exp: { top: 80, bottom: 900 } }), 'exp');
  assert.equal(activeFor(base, true), 'contacts');
});

const passed = results.filter((item) => item.ok).length;
for (const result of results) {
  process.stdout.write((result.ok ? 'PASS' : 'FAIL') + '  ' + result.name + (result.error ? ' — ' + result.error : '') + '\n');
}
process.stdout.write('\n' + passed + '/' + results.length + ' checks passed\n');
if (passed !== results.length) process.exitCode = 1;
