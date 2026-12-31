// Run: node tool/mockups/_tools/render.mjs --only=splash,camera
// Uses the installed Chrome. No npm packages.
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
// Only images go here. All source stays under ROOT.
export const OUT = process.env.MOCKUPS_OUT ?? resolve(ROOT, '../../geomarklens_mockups');
export const screens = JSON.parse(readFileSync(join(ROOT, '_tools/screens.json'), 'utf8'));
export const only = (process.argv.find(a => a.startsWith('--only=')) ?? '--only=').slice(7).split(',').filter(Boolean);

const CHROME = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const WIDTH = 412, HEIGHT = 915, SCALE = 2;
const EXTRA = { contact_sheet: '.', components: '00_components', stamps: '00_stamps', _fixture_missing_icon: '_tools/fixtures/missing_icon', _fixture_missing_font: '_tools/fixtures/missing_font' };
const folderOf = id => {
  const s = screens.find(s => s.id === id);
  return s ? `${s.no}_${s.id}` : EXTRA[id];
};

let browser;
async function launch() {
  const profile = mkdtempSync(join(tmpdir(), 'gl-mockups-'));
  const proc = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`,
    '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  const url = await new Promise((ok, no) => {
    let log = '';
    const timer = setTimeout(() => no(new Error('Chrome did not start: ' + log)), 20000);
    proc.stderr.on('data', d => {
      log += d;
      const m = log.match(/DevTools listening on (ws:\S+)/);
      if (m) { clearTimeout(timer); ok(m[1]); }
    });
    proc.on('error', no);
  });
  const ws = new WebSocket(url);
  await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
  let next = 0;
  const waiting = new Map();
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    const w = waiting.get(m.id);
    if (!w) return;
    waiting.delete(m.id);
    m.error ? w.no(new Error(m.error.message)) : w.ok(m.result);
  };
  const send = (method, params = {}, sessionId) => new Promise((ok, no) => {
    waiting.set(++next, { ok, no });
    ws.send(JSON.stringify({ id: next, method, params, sessionId }));
  });
  return { proc, profile, send };
}

export async function closeBrowser() {
  if (!browser) return;
  const b = await browser;
  browser = undefined;
  const gone = new Promise(ok => b.proc.once('exit', ok));
  b.send('Browser.close').catch(() => {});
  await gone;
  try { rmSync(b.profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { /* temp folder */ }
}

async function withPage(id, theme, state, { full = false, width = WIDTH, screenHeight = HEIGHT } = {}, use) {
  const file = join(ROOT, folderOf(id) ?? '', 'index.html');
  if (!folderOf(id) || !existsSync(file)) throw new Error(`no page for ${id}`);
  const { send } = await (browser ??= launch());
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  try {
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    const size = height => send('Emulation.setDeviceMetricsOverride',
      { width, height, deviceScaleFactor: SCALE, mobile: false }, sessionId);
    const run = async expression => {
      const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }, sessionId);
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
      return r.result.value;
    };
    await size(screenHeight);
    await send('Page.navigate', { url: `${pathToFileURL(file)}?theme=${theme}&state=${state}` }, sessionId);
    const end = Date.now() + 15000;
    for (;;) {
      const d = await run('({ ...document.documentElement.dataset })').catch(() => ({}));
      if (d.error) throw new Error(`${id}/${theme}/${state}: ${d.error}`);
      if (d.ready) break;
      if (Date.now() > end) throw new Error(`${id}/${theme}/${state}: page never became ready`);
      await new Promise(r => setTimeout(r, 40));
    }
    if (full) await size(await run('glFullHeight()'));
    return await use({ send, sessionId, run });
  } finally {
    await send('Target.closeTarget', { targetId });
  }
}

export const evaluate = (id, theme, state, expression, options) =>
  withPage(id, theme, state, options, p => p.run(expression));

export const renderOne = (id, theme, state, options) => withPage(id, theme, state, options, async p => {
  if (options?.prep) await p.run(options.prep);
  return Buffer.from((await p.send('Page.captureScreenshot', { format: 'png' }, p.sessionId)).data, 'base64');
});

export async function renderAll(ids = []) {
  // A page opened with a double click cannot read JSON, so the contact sheet gets the list as a script.
  writeFileSync(join(ROOT, '_shared/screens.js'), `// Written by _tools/render.mjs from screens.json. Do not edit.\nwindow.SCREENS = ${JSON.stringify(screens)};\n`);
  const jobs = [];
  const add = (id, theme, state, full, name = state) => jobs.push(async () => {
    const inSpec = screens.some(s => s.id === id);
    const out = join(inSpec ? OUT : join(ROOT, '_preview'), folderOf(id), theme, `${name}.png`);
    const png = await renderOne(id, theme, state, { full });
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, png);
    console.log(relative(resolve(ROOT, '../..'), out));
  });
  for (const theme of ['light', 'dark']) {
    for (const s of screens.filter(s => !ids.length || ids.includes(s.id))) {
      for (const st of s.states) add(s.id, theme, st, false);
      if (await evaluate(s.id, theme, 'default', 'glFullHeight() > innerHeight')) add(s.id, theme, 'default', true, 'default_full');
    }
    for (const id of ['components', 'stamps']) if (!ids.length || ids.includes(id)) add(id, theme, 'default', true);
  }
  await Promise.all(Array.from({ length: 4 }, async () => { for (let j; (j = jobs.shift());) await j(); }));
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { await renderAll(only); } finally { await closeBrowser(); }
}
