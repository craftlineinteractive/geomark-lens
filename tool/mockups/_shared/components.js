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
      a('note') ? `<br><span class="note">${esc(a('note'))}</span>` : ''}</span>${inner}${has('pro') ? '<span class="pro">Pro</span>' : ''}${
      a('value') ? `<span class="value ellipsis">${esc(a('value'))}</span>` : ''}${has('switch') ? `<span class="switch ${a('switch')}"></span>` : ''}${has('radio') ? tick(a('radio')) : ''}${
      has('arrow') ? `<span class="flipRtl secondary">${icon('next', 18)}</span>` : ''}${has('expand') ? `<span class="secondary">${icon(a('expand') || 'down', 20)}</span>` : ''}</button>`;
  });
  def('gl-chip', ({ a, has }) => `<button class="chip ${has('selected') ? 'on' : ''}"><span>${a('icon') ? icon(a('icon'), 18) : ''}${esc(a('label'))}</span></button>`);
  def('gl-button', ({ a, has }) => `<button class="btn ${a('kind') ?? 'primary'} ${has('full') ? 'full' : ''} ${has('disabled') ? 'off' : ''}">${a('icon') ? icon(a('icon'), 20) : ''}${esc(a('label'))}</button>`);
  def('gl-sheet', ({ a, inner }) => `<div class="scrim"></div><section class="sheet"><div class="grab"></div>${a('title') ? `<h2>${esc(a('title'))}</h2>` : ''}${inner}</section>`);
  def('gl-dialog', ({ a, inner }) => `<div class="scrim"></div><section class="dialog"><h2>${esc(a('title'))}</h2><p class="secondary">${esc(a('body'))}</p><div class="actions">${inner}</div></section>`);
  def('gl-empty', ({ a, inner }) => `<div class="empty"><div class="art">${icon(a('icon'), 40)}</div><h2>${esc(a('title'))}</h2><p class="secondary">${esc(a('body'))}</p>${a('action') ? `<gl-button label="${esc(a('action'))}"></gl-button>` : ''}${inner}</div>`);
  def('gl-ad', ({ a }) => `<div class="ad ${a('format')}"><b>Ad</b></div>`);
  def('gl-field', ({ a, has }) => `<div class="field ${has('focus') ? 'focus' : ''} ${a('error') ? 'bad' : ''}" data-tap><label>${esc(a('label'))}</label>${a('value') ? esc(a('value')) : '<br>'}${has('focus') ? '<span style="border-inline-end:2px solid var(--primary);margin-inline-start:1px"></span>' : ''}</div>${a('error') ? `<p class="fieldError">${esc(a('error'))}</p>` : ''}`);
})();
