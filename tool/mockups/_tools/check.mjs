// Run: node tool/mockups/_tools/check.mjs --only=splash,camera
import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, OUT, screens, only, renderOne, evaluate, closeBrowser } from './render.mjs';

after(closeBrowser);
const want = id => only.length === 0 || only.includes(id);
const pngSize = rel => {
  const b = readFileSync(join(OUT, rel));
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
};

test('manifest matches the spec', () => {
  assert.equal(screens.length, 40);
  assert.equal(screens.flatMap(s => s.states).length, 125);
});
test('the mockups folder holds only PNG images', () => {
  const others = readdirSync(OUT, { recursive: true, withFileTypes: true }).filter(e => e.isFile() && !e.name.endsWith('.png'));
  assert.deepEqual(others.map(e => join(e.parentPath, e.name).slice(OUT.length + 1)), []);
});
test('contact sheet lists every image and loads them', async () => {
  for (const theme of ['light', 'dark']) assert.deepEqual(await evaluate('contact_sheet', theme, 'default', 'glSheet()'), { images: 125, broken: [] });
});
test('unknown state fails', async () => {
  await assert.rejects(renderOne('splash', 'light', 'nope'), /unknown state: nope/);
});
test('missing font fails', async () => {
  await assert.rejects(renderOne('_fixture_missing_font', 'light', 'default'), /font not loaded/);
});

if (want('components')) {
  const lum = hex => {
    const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const contrast = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
    return (x + 0.05) / (y + 0.05);
  };
  for (const theme of ['light', 'dark']) test(`token contrast ${theme}`, () => {
    const css = readFileSync(join(ROOT, '_shared/tokens.css'), 'utf8');
    const block = css.match(new RegExp(`\\[data-theme="${theme}"\\]\\s*\\{([^}]*)\\}`))[1];
    const t = n => block.match(new RegExp(`--${n}:\\s*(#[0-9A-Fa-f]{6})`))[1];
    for (const [fg, bg] of [['textPrimary', 'background'], ['textSecondary', 'surface'], ['textSecondary', 'surfaceAlt'],
      ['onPrimary', 'primary'], ['primary', 'surface'], ['danger', 'surface']])
      assert.ok(contrast(t(fg), t(bg)) >= 4.5, `${fg} on ${bg}: ${contrast(t(fg), t(bg)).toFixed(2)}`);
  });
  for (const theme of ['light', 'dark']) test(`components audit ${theme}`, async () => {
    assert.deepEqual(await evaluate('components', theme, 'default', 'glAudit()', { full: true }), []);
  });
}

if (want('stamps')) test('stamps: 7 templates x 5 data sets', async t => {
  const res = await evaluate('stamps', 'dark', 'default', 'glStampAudit()', { full: true });
  assert.equal(res.length, 35);
  for (const r of res) await t.test(r.name, () => assert.deepEqual(r.issues, []));
});

if (want('language')) test('language: Arabic mirrors the page and keeps coordinates left to right', async () => {
  const r = await evaluate('language', 'light', 'rtl', "({ dir: getComputedStyle(document.body).direction, back: document.querySelector('[aria-label=Back]').getBoundingClientRect().left > innerWidth / 2, coords: getComputedStyle(document.querySelector('[data-coordinates]')).direction })");
  assert.deepEqual(r, { dir: 'rtl', back: true, coords: 'ltr' });
});

if (want('camera')) {
  test('camera: the banner is at least 24 below every button and moves nothing', async () => {
    const at = "[...document.querySelectorAll('.dock button')].map(b => b.getBoundingClientRect().bottom)";
    const before = await evaluate('camera', 'dark', 'default', at), after_ = await evaluate('camera', 'dark', 'with_banner', at);
    const ad = await evaluate('camera', 'dark', 'with_banner', "document.querySelector('.ad').getBoundingClientRect().top");
    assert.deepEqual(after_, before);
    assert.ok(ad - Math.max(...after_) >= 24, `gap is ${ad - Math.max(...after_)}`);
  });
  test('camera: grid lines stay under the stamp', async () => {
    assert.equal(await evaluate('camera', 'dark', 'grid_level', "(() => { const r = document.querySelector('.st').getBoundingClientRect(); return !!document.elementFromPoint(137.3, r.top + 20).closest('gl-stamp'); })()"), true);
  });
}

// Run with --fit: every state on a small phone, 360 x 740, with the text size at 130%.
if (process.argv.includes('--fit')) for (const s of screens.filter(s => want(s.id)))
  for (const st of s.states) test(`fit ${s.no}_${s.id}/${st}`, async () => {
    assert.deepEqual(await evaluate(s.id, 'light', st, 'glFit()', { width: 360, screenHeight: 740 }), []);
  });
else for (const s of screens.filter(s => want(s.id)))
  for (const theme of ['light', 'dark'])
    for (const st of s.states) test(`${s.no}_${s.id}/${theme}/${st}`, async () => {
      assert.deepEqual(pngSize(`${s.no}_${s.id}/${theme}/${st}.png`), [824, 1830]);
      assert.deepEqual(await evaluate(s.id, theme, st, 'glAudit()'), []);
    });
