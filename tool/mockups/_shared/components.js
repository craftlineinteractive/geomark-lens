(() => {
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  window.esc = esc;
  const def = (name, render) => customElements.define(name, class extends HTMLElement {
    connectedCallback() {
      if (this.done) return;
      this.done = true;
      const a = k => this.getAttribute(k), has = k => this.hasAttribute(k), inner = this.innerHTML;
      this.innerHTML = render({ a, has, inner });
      this.removeAttribute('title');
    }
  });
  window.iconButton = (name, label, cls = '') => `<button class="iconBtn ${cls}" aria-label="${esc(label)}">${icon(name)}</button>`;

  def('gl-status', () => `<div class="status"><span>10:30</span><svg width="44" height="14" viewBox="0 0 44 14" fill="currentColor" aria-hidden="true"><path d="M0 12L14 1v11z"/><rect x="20" y="1" width="20" height="11" rx="3" fill="none" stroke="currentColor" stroke-width="1.500"/><rect x="22.500" y="3.500" width="12" height="6" rx="1"/><rect x="41.500" y="4.500" width="2" height="4" rx="1"/></svg></div>`);
  def('gl-app-bar', ({ a, has }) => `<header class="bar">${has('close') ? iconButton('close', 'Close') : has('noback') ? '' : iconButton('back', 'Back', 'flipRtl')}<h1 class="ellipsis">${esc(a('title'))}</h1>${
    (a('actions') ?? '').split(',').filter(Boolean).map(x => { const [i, l] = x.split(':'); return iconButton(i, l); }).join('')}${a('text') ? `<button class="btn text">${esc(a('text'))}</button>` : ''}</header>`);
  def('gl-row', ({ a, has, inner }) => {
    const tick = v => `<span class="tick ${v}">${v === 'on' ? icon('check', 16) : v === 'locked' ? icon('lock', 13) : ''}</span>`;
    return `<button class="glRow ${has('danger') ? 'danger' : ''}">${has('drag') ? icon('drag', 20) : ''}${has('check') ? tick(a('check')) : ''}${a('icon') ? icon(a('icon')) : ''}<span class="grow"><span class="label">${esc(a('label'))}</span>${
      a('note') ? `<br><span class="note ${/^10[.°0].*20/.test(a('note')) ? 'ltr' : ''}">${esc(a('note'))}</span>` : ''}</span>${inner}${has('pro') ? '<span class="pro">Pro</span>' : ''}${
      a('value') ? `<span class="value ellipsis">${esc(a('value'))}</span>` : ''}${has('switch') ? `<span class="switch ${a('switch')}"></span>` : ''}${has('radio') ? tick(a('radio')) : ''}${
      has('arrow') ? `<span class="flipRtl secondary">${icon('next', 18)}</span>` : ''}${has('expand') ? `<span class="secondary">${icon(a('expand') || 'down', 20)}</span>` : ''}</button>${has('more') ? iconButton('more', `Options for ${a('label')}`) : ''}`;
  });
  def('gl-chip', ({ a, has }) => `<button class="chip ${has('selected') ? 'on' : ''}"><span>${a('icon') ? icon(a('icon'), 18) : ''}${esc(a('label'))}</span></button>`);
  def('gl-button', ({ a, has }) => `<button class="btn ${a('kind') ?? 'primary'} ${has('full') ? 'full' : ''} ${has('disabled') ? 'off' : ''}">${a('icon') ? icon(a('icon'), 20) : ''}${esc(a('label'))}</button>`);
  def('gl-sheet', ({ a, inner }) => `<div class="scrim"></div><section class="sheet"><div class="grab"></div>${a('title') ? `<h2>${esc(a('title'))}</h2>` : ''}${inner}</section>`);
  def('gl-dialog', ({ a, inner }) => `<div class="scrim"></div><section class="dialog"><h2>${esc(a('title'))}</h2><p class="secondary">${esc(a('body'))}</p><div class="actions">${inner}</div></section>`);
  def('gl-empty', ({ a, inner }) => `<div class="empty"><div class="art">${icon(a('icon'), 40)}</div><h2>${esc(a('title'))}</h2><p class="secondary">${esc(a('body'))}</p>${a('action') ? `<gl-button label="${esc(a('action'))}"></gl-button>` : ''}${inner}</div>`);
  def('gl-ad', ({ a }) => `<div class="ad ${a('format')}"><b>Ad</b></div>`);
  def('gl-field', ({ a, has }) => `<div class="field ${has('focus') ? 'focus' : ''} ${a('error') ? 'bad' : ''}" data-tap><label>${esc(a('label'))}</label>${a('value') ? esc(a('value')) : '<br>'}${has('focus') ? '<span style="border-inline-end:2px solid var(--primary);margin-inline-start:1px"></span>' : ''}</div>${a('error') ? `<p class="fieldError">${esc(a('error'))}</p>` : ''}`);
})();
(() => {
  window.keyboard = () => `<div class="keyboard" data-decor aria-hidden="true">${['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map(r => `<div>${[...r].map(c => `<i>${c}</i>`).join('')}</div>`).join('')}<div><i class="mid">123</i><i class="wide">space</i><i class="mid">Done</i></div></div>`;
  window.swatches = (list, on = 0) => list.map((c, i) => `<button class="swatchTap ${i === on ? 'on' : ''}" aria-label="Colour ${c}"><span class="swatch" style="background:${c}"></span></button>`).join('');
  window.radios = (list, on = 0) => list.map((l, i) => { const [a, n] = [].concat(l); return `<gl-row label="${a}" ${n ? `note="${n}"` : ''} radio="${i === on ? 'on' : ''}"></gl-row>`; }).join('');
  // The menu behind a row's three dots.
  window.rowMenu = top => `<div class="scrim" style="background:rgba(6,12,10,.3)"></div><div class="menu" style="top:${top}px;inset-inline-end:28px"><gl-row icon="edit" label="Edit"></gl-row><gl-row icon="trash" label="Delete" danger></gl-row></div>`;
  window.plansSheet = (title, body) => `<gl-sheet title="${title}"><p class="secondary" style="padding:0 20px 16px">${body}</p><div class="pad stack" style="padding-bottom:0"><gl-button full label="See the plans"></gl-button><gl-button full kind="text" label="Not now"></gl-button></div></gl-sheet>`;
})();
(() => {
  const P = ['scene', 'p1', 'p3', 'p6', 'p4', 'p5', 'p2'];
  window.photo = i => `../_shared/art/${P[i % P.length]}.svg`;
  // sel: undefined for no selection mode, else a list of chosen positions.
  window.photoGrid = (n, cols, { sel, videos = [], start = 0 } = {}) => `<div class="gridP" style="grid-template-columns:repeat(${cols},1fr)">${Array.from({ length: n }, (_, i) => `<button class="${sel?.includes(i) ? 'picked' : ''}" aria-label="${videos.includes(i) ? 'Video' : 'Photo'} ${i + 1}"><img alt="" src="${photo(i + start)}">${videos.includes(i) ? '<span class="len">00:42</span>' : ''}${sel ? `<span class="sel ${sel.includes(i) ? 'on' : ''}">${sel.includes(i) ? icon('check', 14) : ''}</span>` : ''}</button>`).join('')}</div>`;
  window.credit = () => '<span class="credit ltr">© OpenStreetMap contributors · Geoapify</span>';
  window.mapImg = (s = 'light') => `<img alt="Map" src="../_shared/art/map_${s}.svg">`;
  window.themeMap = () => document.documentElement.dataset.theme;
})();
