// Shared by every mockup page. Plain scripts, so a page also opens with a double click.
(() => {
  const q = new URLSearchParams(location.search);
  const root = document.documentElement;
  root.dataset.theme = q.get('theme') === 'dark' ? 'dark' : 'light';

  addEventListener('error', e => { window.glError ??= e.message; });

  window.definePage = async ({ states, always = '' }) => {
    try {
      const state = q.get('state') ?? 'default';
      if (!Object.hasOwn(states, state)) throw new Error(`unknown state: ${state}`);
      const show = () => { document.body.insertAdjacentHTML('beforeend', states[state]() + always); };
      show();
      const font = getComputedStyle(root).getPropertyValue('--fontName').trim();
      for (const w of [400, 500, 600, 700]) {
        const faces = await document.fonts.load(`${w} 16px ${font}`).catch(() => []);
        if (!faces.length) throw new Error(`font not loaded: ${font} ${w}`);
      }
      await Promise.all([...document.images].map(i => i.decode().catch(() => { throw new Error(`image not loaded: ${i.src}`); })));
      for (const s of document.querySelectorAll('[data-scroll-to]')) s.scrollIntoView({ block: s.dataset.scrollTo });
      if (window.glError) throw new Error(window.glError);
      void document.body.offsetHeight; // settle layout; animation frames never fire in a background tab
      root.dataset.ready = 'true';
    } catch (e) { root.dataset.error = e.message; }
  };

  window.glFullHeight = () => {
    const s = document.querySelector('.scroll');
    return Math.ceil(s ? innerHeight + s.scrollHeight - s.clientHeight : root.scrollHeight);
  };

  const rgba = s => { const m = s.match(/[\d.]+/g).map(Number); return m.length < 4 ? [...m, 1] : m; };
  const over = (a, b) => a.slice(0, 3).map((v, i) => v * a[3] + b[i] * (1 - a[3]));
  const lum = c => { const [r, g, b] = c.map(v => v / 255).map(v => v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
  // Colour behind an element. Over a photo the worst case, white, is assumed.
  const backdrop = el => {
    const layers = [];
    for (let e = el; e; e = e.parentElement) {
      const c = rgba(getComputedStyle(e).backgroundColor);
      if (c[3] > 0) layers.push(c);
      if (c[3] === 1) break;
      if (e.hasAttribute('data-photo')) break;
    }
    let base = [255, 255, 255];
    for (const l of layers.reverse()) base = over(l, base);
    return base;
  };

  const texts = scope => {
    const out = [];
    const walk = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
    for (let n; (n = walk.nextNode());) {
      if (!n.data.trim() || n.parentElement.closest('script,style,svg,[data-decor]')) continue;
      const el = n.parentElement, r = document.createRange();
      r.selectNodeContents(n);
      let b = r.getBoundingClientRect();
      const box = el.getBoundingClientRect(), cs = getComputedStyle(el);
      // Some fonts have a tall font box. Measure the line instead, so tight headings do not count as overlapping.
      const lines = r.getClientRects(), spare = lines.length ? Math.max(0, (lines[0].height - parseFloat(cs.lineHeight) * (el.currentCSSZoom ?? 1)) / 2) : 0;
      b = new DOMRect(b.x, b.y + spare, b.width, b.height - 2 * spare);
      const clip = el.closest('.c1,.c2,.c3')?.getBoundingClientRect() ?? (cs.textOverflow === 'ellipsis' ? box : null);
      if (clip) b = new DOMRect(b.x, b.y, Math.min(b.width, clip.right - b.x), Math.min(b.height, clip.bottom - b.y));
      const list = el.closest('.scroll')?.getBoundingClientRect(); // a row half scrolled away ends at the edge of its list
      if (list) b = new DOMRect(b.x, Math.max(b.y, list.top), b.width, Math.min(b.bottom, list.bottom) - Math.max(b.y, list.top));
      if (b.width > 0 && b.height > 1) out.push({ el, b, cs, text: n.data.trim().slice(0, 40), clamp: !!clip });
    }
    return out;
  };
  const overlaps = (list, issues) => {
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
      const a = list[i].b, b = list[j].b;
      const w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (w > 2 && h > 4) issues.push(`overlap: "${list[i].text}" / "${list[j].text}"`);
    }
  };

  window.glAudit = () => {
    const issues = [];
    const seen = texts(document.body).filter(t => {
      const x = t.b.x + t.b.width / 2, y = t.b.y + t.b.height / 2;
      if (y < 0 || y > innerHeight) return false;
      const top = document.elementFromPoint(Math.min(Math.max(x, 0), innerWidth - 1), y);
      return !top || top === t.el || t.el.contains(top) || top.contains(t.el);
    });
    for (const t of seen) {
      if (!t.el.closest('.hscroll') && (t.b.left < 0 || t.b.right > innerWidth + .5)) issues.push(`off screen: "${t.text}"`);
      if (!t.clamp && t.el.scrollWidth > t.el.clientWidth + 1 && getComputedStyle(t.el).display !== 'inline') issues.push(`clipped: "${t.text}"`);
      const c = rgba(t.cs.color), bg = backdrop(t.el), size = parseFloat(t.cs.fontSize);
      const need = size >= 24 || (size >= 18.66 && +t.cs.fontWeight >= 700) ? 3 : 4.5;
      const got = ratio(over(c, bg), bg);
      if (got < need) issues.push(`contrast ${got.toFixed(2)}: "${t.text}"`);
      if (size < 10.5) issues.push(`text too small (${size}): "${t.text}"`);
    }
    overlaps(seen, issues);
    for (const t of seen) for (const k of t.el.closest('button')?.querySelectorAll('.tick,.switch') ?? []) if (!k.contains(t.el)) overlaps([t, { b: k.getBoundingClientRect(), text: 'its circle or switch' }], issues);
    overlaps([...document.querySelectorAll('gl-stamp')].map(s => ({ b: s.getBoundingClientRect(), text: `stamp ${s.getAttribute('template')}` })), issues);
    // A wrong tap on an ad is easy when it sits next to a button that is always there.
    if (!document.querySelector('.scrim')) for (const ad of document.querySelectorAll('.ad')) for (const b of document.querySelectorAll('button')) {
      if (b.closest('.scroll') || ad.closest('.scroll')) continue;
      const a = ad.getBoundingClientRect(), r = b.getBoundingClientRect(), gap = Math.max(a.top - r.bottom, r.top - a.bottom);
      if (gap < 23.5) issues.push(`ad ${gap.toFixed(0)} from button: ${b.ariaLabel ?? b.textContent.trim().slice(0, 30)}`);
    }
    for (const b of document.querySelectorAll('button,[data-tap]')) {
      const r = b.getBoundingClientRect();
      if (r.width < 47.5 || r.height < 47.5) issues.push(`tap target ${r.width.toFixed(0)}x${r.height.toFixed(0)}: ${b.ariaLabel ?? b.textContent.trim().slice(0, 30)}`);
      if (!b.closest('.scroll,.hscroll') && (r.top < 0 || r.left < 0 || r.bottom > innerHeight + 1 || r.right > innerWidth + 1)) issues.push(`control off screen: ${b.ariaLabel ?? b.textContent.trim().slice(0, 30)}`);
      if (!b.ariaLabel && !b.textContent.trim()) issues.push('button without a label');
    }
    return issues;
  };

  // Text at 130%, as when a person turns up the phone's text size. The stamp, the report page and the phone's own keyboard and status bar do not follow that setting.
  window.glFit = () => {
    const els = [...document.body.querySelectorAll('*')].filter(e => !e.closest('gl-stamp,.paper,.keyboard,gl-status,svg,script,style,[data-decor]'));
    const sizes = els.map(e => parseFloat(getComputedStyle(e).fontSize));
    els.forEach((e, i) => { e.style.fontSize = `${sizes[i] * 1.3}px`; });
    for (const s of document.querySelectorAll('[data-scroll-to]')) s.scrollIntoView({ block: s.dataset.scrollTo });
    const issues = glAudit().filter(i => !/^(contrast|text too small)/.test(i));
    if (root.scrollWidth > innerWidth) issues.push(`page scrolls sideways: ${root.scrollWidth}`);
    for (const e of document.querySelectorAll('.scroll')) if (e.scrollWidth > e.clientWidth + 1) issues.push(`list scrolls sideways: ${e.scrollWidth} in ${e.clientWidth}`);
    for (const { el, b, text } of texts(document.body)) {
      const box = el.closest('button:not(.photoPin),.sheet,.dialog,.card,.field,.bar,.menu')?.getBoundingClientRect();
      if (box && !el.closest('gl-stamp,.hscroll') && (b.left < box.left - 1 || b.right > box.right + 1 || b.top < box.top - 1 || b.bottom > box.bottom + 1)) issues.push(`text leaves its box: "${text}"`);
    }
    return issues;
  };

  // True for each coordinate pair when the latitude is drawn to the left of the longitude.
  window.glCoordinateOrder = () => {
    const out = [], walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = walk.nextNode());) {
      if (!/^10[.°0].*20/.test(n.data) || n.parentElement.closest('script')) continue;
      const at = i => { const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + 1); return r.getBoundingClientRect().left; };
      out.push([n.data, at(0) < at(n.data.lastIndexOf('20'))]);
    }
    return out;
  };

  window.glStampAudit = () => [...document.querySelectorAll('gl-stamp')].map(s => {
    const issues = [], box = s.firstElementChild.getBoundingClientRect(), list = texts(s);
    for (const e of s.querySelectorAll('*')) {
      if ((e.closest('svg') && e.tagName !== 'svg') || e.parentElement.closest('.c1,.c2,.c3')) continue; // clamped text hides its own tail
      const r = e.getBoundingClientRect();
      if (r.width && (r.left < box.left - 1 || r.right > box.right + 1 || r.top < box.top - 1 || r.bottom > box.bottom + 1))
        issues.push(`outside the stamp: ${e.className?.baseVal ?? e.className} "${e.textContent.trim().slice(0, 30)}"`);
    }
    for (const t of list) for (const m of s.querySelectorAll('img,.qr')) overlaps([t, { b: m.getBoundingClientRect(), text: 'map or QR' }], issues);
    overlaps(list, issues);
    return { name: `${s.getAttribute('template')}/${s.getAttribute('data')}`, issues };
  });
})();
