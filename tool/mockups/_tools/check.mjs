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
  assert.equal(screens.flatMap(s => s.states).length, 129);
});
test('the mockups folder holds only PNG images', () => {
  const others = readdirSync(OUT, { recursive: true, withFileTypes: true }).filter(e => e.isFile() && !e.name.endsWith('.png'));
  assert.deepEqual(others.map(e => join(e.parentPath, e.name).slice(OUT.length + 1)), []);
});
test('contact sheet lists every image and loads them', async () => {
  for (const theme of ['light', 'dark']) assert.deepEqual(await evaluate('contact_sheet', theme, 'default', 'glSheet()'), { images: 129, broken: [] });
});
test('unknown state fails', async () => {
  await assert.rejects(renderOne('splash', 'light', 'nope'), /unknown state: nope/);
});
test('missing icon or stamp inside a component fails', async () => {
  await assert.rejects(renderOne('_fixture_missing_icon', 'light', 'default'), /icon not found: not_an_icon/);
  await assert.rejects(renderOne('_fixture_missing_icon', 'light', 'stamp'), /unknown stamp: not_a_stamp/);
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

if (want('language')) test('language: Arabic mirrors the page and holds only languages', async () => {
  const r = await evaluate('language', 'light', 'rtl', "({ dir: getComputedStyle(document.body).direction, back: document.querySelector('[aria-label=Back]').getBoundingClientRect().left > innerWidth / 2, rows: document.querySelectorAll('gl-row').length })");
  assert.deepEqual(r, { dir: 'rtl', back: true, rows: 21 });
});
for (const [id, state, count] of [['camera', 'default', 1], ['camera', 'offline', 1], ['stamp_options', 'coordinates', 7], ['address_editor', 'default', 1]]) if (want(id))
  test(`right to left: coordinates keep their order on ${id}/${state}`, async () => {
    const r = await evaluate(id, 'light', state, "(document.documentElement.dir = 'rtl', glCoordinateOrder())");
    assert.equal(r.length, count);
    assert.deepEqual(r.filter(x => !x[1]), []);
  });

const labels = (id, state, sel = '.scroll .label') => evaluate(id, 'light', state, `[...document.querySelectorAll('${sel}')].map(e => e.textContent)`);
for (const [id, state, need] of [['template_editor', 'business', ['Brand details']], ['template_editor', 'bearing', ['Bearing', 'Orientation label', 'Air quality']], ['stamp_options', 'tag', ['Reporting tag']]]) if (want(id))
  test(`editor fields: ${id}/${state}`, async () => {
    const got = await labels(id, state);
    assert.deepEqual(need.filter(n => !got.includes(n)), []);
  });
if (want('template_editor')) test('editor: the map is on only when the stamp shows one', async () => {
  for (const st of ['default', 'business', 'bearing']) assert.equal(await evaluate('template_editor', 'light', st, "document.querySelector('gl-row[label=Map]').getAttribute('check') === 'on' === !!document.querySelector('gl-stamp img')"), true, st);
});
if (want('stamp_options')) test('date sheet: 24 presets and the builder', async () => {
  const got = await labels('stamp_options', 'date_time', '.sheet .label');
  assert.equal(new Set(got).size, 25);
  assert.equal(got.at(-1), 'Build your own');
});
for (const id of ['saved_addresses', 'notes']) if (want(id)) test(`${id}: every saved entry can be edited and deleted`, async () => {
  assert.deepEqual(await evaluate(id, 'light', 'row_menu', "[...document.querySelectorAll('.menu .label')].map(e => e.textContent)"), ['Edit', 'Delete']);
  assert.equal(await evaluate(id, 'light', 'default', "document.querySelectorAll('gl-row[more]').length === document.querySelectorAll('[data-saved] gl-row').length && document.querySelectorAll('gl-row[more]').length > 0"), true);
});
if (want('before_after')) test('before and after: Preview needs both photos in every group', async () => {
  assert.equal((await evaluate('before_after', 'light', 'filled', "document.querySelector('.pair').closest('.scroll').textContent")).includes('Add photo'), false);
});
if (want('file_name')) test('file name: nothing Pro is switched on for a free user', async () => {
  for (const st of ['default', 'expanded']) assert.deepEqual(await evaluate('file_name', 'light', st, "[...document.querySelectorAll('gl-row[pro][check=on]')].map(e => e.getAttribute('label'))"), []);
});
if (want('media_viewer')) test('viewer: a video is shown at 16:9', async () => {
  const r = await evaluate('media_viewer', 'light', 'video', "(b => b.width / b.height)(document.querySelector('.ph').getBoundingClientRect())");
  assert.ok(Math.abs(r - 9 / 16) < .01, `ratio ${r}`);
});
if (want('legal')) test('privacy policy names every service', async () => {
  const t = await evaluate('legal', 'light', 'default', 'document.body.innerText');
  assert.deepEqual(['AdMob', 'Geoapify', 'OpenWeather', 'Cloudflare'].filter(n => !t.includes(n)), []);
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
