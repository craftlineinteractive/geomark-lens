// The seven stamp layouts of the spec, section 5. All sample data is invented.
(() => {
  const base = { place: 'Harbour Yard, Sampleton', flag: true, address: '14 Quay Road, Sampleton, North Shire 10002, Exampleland', lat: '10.000000° N', long: '20.000000° E',
    clock: '10:30', half: 'AM', date: '31 Dec 2026', day: 'Thu', tz: 'GMT +01:00', temp: '24 °C', wind: 'Wind 12 km/h', humidity: 'Humidity 61%', note: 'Foundation check, block B', heading: '48° NE', facing: 'Facing north-east', map: true };
  const DATA = {
    full: base,
    minimal: { place: base.place, lat: base.lat, long: base.long, clock: '10:30', half: 'AM', date: '31 Dec 2026', heading: base.heading, map: true },
    long: { ...base, place: 'International Harbour Redevelopment Yard and Eastern Breakwater Access, Sampleton-on-the-Water',
      address: 'Unit 1204, Fourth Floor, Consolidated Shipping and Logistics Building, 14 Upper Quay Road Extension, Eastern Breakwater Industrial Estate, Sampleton-on-the-Water, North Shire 10002, Republic of Exampleland',
      note: 'Second inspection of the foundation, drainage and temporary works for block B' },
    no_gps: { place: 'Finding location…', clock: '10:30', half: 'AM', date: '31 Dec 2026', tz: 'GMT +01:00', note: base.note, heading: base.heading },
    offline: { place: '10.000000° N, 20.000000° E', numericPlace: true, clock: '10:30', half: 'AM', date: '31 Dec 2026', tz: 'GMT +01:00', heading: base.heading, note: base.note, map: 'offline' },
    approximate: { ...base, address: 'Accurate to about 2 km', temp: '24 °C' },
  };
  const src = d => `../_shared/art/map_${d.map === 'offline' ? 'offline' : 'light'}.svg`;
  const flag = '<svg class="flag" width="16" height="11" viewBox="0 0 16 11" aria-hidden="true"><rect width="16" height="11" rx="2" fill="#F2C94C"/><path d="M0 11L16 0v9a2 2 0 0 1-2 2z" fill="#2F80A8"/></svg>';
  const img = d => d.map ? `<img alt="Map of the photo location" src="${src(d)}">` : '';
  const place = (d, c = 'c2') => `<div class="place ${c} ${d.numericPlace ? 'num' : ''}">${d.flag ? d.place.replace(/\S+$/, w => `<span style="white-space:nowrap">${w}${flag}</span>`) : d.place}</div>`;
  const div = (v, c = '') => v ? `<div class="${c}">${v}</div>` : '';
  const coords = d => d.lat ? `<div class="num">${d.lat}, ${d.long}</div>` : '';
  const when = d => div([`${d.day ? d.day + ', ' : ''}${d.date}, ${d.clock} ${d.half}`, d.tz].filter(Boolean).join(' · '));
  const weather = d => div([d.temp, d.wind].filter(Boolean).join(' · '), 'soft');
  const logo = on => on ? `<span class="logo">${mark(14, '#4FC7A4')}Geomark Lens</span>` : '';
  const foot = (d, on, credit = true) => {
    const c = credit && d.map === true ? '<span>© OpenStreetMap contributors · Geoapify</span>' : '';
    return c || on ? `<div class="foot">${c}${logo(on)}</div>` : '';
  };
  // A sample pattern that looks like a QR code. It is not meant to scan.
  const qr = (() => {
    const n = 25; let seed = 11, s = '';
    const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647;
    const eye = (x, y) => { const k = (a, b) => x >= a && x < a + 7 && y >= b && y < b + 7; const o = k(0, 0) ? [0, 0] : k(n - 7, 0) ? [n - 7, 0] : k(0, n - 7) ? [0, n - 7] : null; if (!o) return null; const u = x - o[0], v = y - o[1]; return u === 0 || v === 0 || u === 6 || v === 6 || (u > 1 && u < 5 && v > 1 && v < 5); };
    const near = (x, y) => (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const e = eye(x, y); if (e ?? (!near(x, y) && rnd() > .5)) s += `M${x} ${y}h1v1h-1z`; }
    return `<svg class="qr" width="100" height="100" viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges" role="img" aria-label="QR code"><path d="${s}" fill="#14211C"/></svg>`;
  })();
  const dial = (() => {
    let t = '';
    for (let i = 0; i <= 36; i++) {
      const a = Math.PI * (1 + i / 36), big = i % 6 === 0, r = big ? 74 : 80;
      t += `<path d="M${100 + 86 * Math.cos(a)} ${90 + 86 * Math.sin(a)}L${100 + r * Math.cos(a)} ${90 + r * Math.sin(a)}" stroke="${big ? '#EEF3F0' : '#7E9189'}" stroke-width="${big ? 2.4 : 1.4}"/>`;
    }
    return `<svg width="200" height="92" viewBox="0 0 200 92" fill="none" aria-hidden="true">${t}<path d="M100 14l7 13H93z" fill="#4FC7A4"/></svg>`;
  })();

  const T = {
    surveyCard: (d, l) => `<div class="main"><div class="grow">${place(d)}<div class="rule"></div>${div(d.address, 'c3')}${coords(d)}${when(d)}${weather(d)}${div(d.note, 'soft c1')}</div>${img(d)}</div>${foot(d, l)}`,
    clock: (d, l) => `<div class="top"><div class="time">${d.clock}<small>${d.half}</small></div><span class="date">${d.day ? d.day + ' ' : ''}${d.date}</span></div>${place(d)}${div(d.address, 'c3 soft')}${coords(d)}${div(d.note, 'c1 soft')}${foot(d, l, false)}`,
    business: (d, l) => `<div class="lines">${place(d)}${div(d.address, 'c3 soft')}${coords(d)}${when(d)}${div(d.note, 'c1 soft')}</div><div class="brand"><span class="badge">N</span><span class="grow"><b class="ellipsis">Northline Survey Co.</b><span class="ellipsis">Land and site surveys</span></span>${l ? `<span class="logo" style="font-size:10.5px;--markBlade:#0B6E57">${mark(16, '#EEF3F0')}Geomark Lens</span>` : ''}</div>`,
    scan: (d, l) => `<div class="main">${d.lat || d.numericPlace ? qr : ''}<div class="grow">${place(d)}${div(d.address, 'c3 soft')}${coords(d)}${when(d)}${div(d.note, 'c1 soft')}</div></div>${foot(d, l, false)}`,
    strip: (d, l) => `<div class="main">${img(d)}<div class="cols grow"><div>${place(d)}${div(d.address, 'c3 soft')}</div><div>${d.lat ? `<div class="num">${d.lat}</div><div class="num">${d.long}</div>` : ''}<div>${d.date}</div><div>${d.clock} ${d.half}</div>${div(d.temp, 'soft')}</div></div></div>${foot(d, l)}`,
    checkpoint: (d, l) => `<div class="tab">Arrived<span>No. 0042</span></div><div class="body"><div class="main">${img(d)}<div class="grow">${place(d)}${div(d.address, 'c3 soft')}${coords(d)}${when(d)}${div(d.note, 'c1 soft')}</div></div>${foot(d, l)}</div>`,
    bearing: (d, l) => `<div class="dial">${dial}<div class="head"><b class="num" style="text-align:center">${d.heading}</b>${d.facing ? `<span class="soft">${d.facing}</span>` : ''}</div></div>${place(d)}<div class="cols"><div>${div(d.address, 'c3 soft')}${coords(d)}</div><div>${d.date}, ${d.clock} ${d.half}${div([d.temp, d.humidity].filter(Boolean).join(' · '), 'soft')}${div(d.note, 'c1 soft')}</div></div>${foot(d, l, false)}`,
  };
  window.stampNames = { surveyCard: 'Survey Card', clock: 'Clock', business: 'Business', scan: 'Scan', strip: 'Strip', checkpoint: 'Checkpoint', bearing: 'Bearing' };
  window.stampData = Object.keys(DATA);
  customElements.define('gl-stamp', class extends HTMLElement {
    static observedAttributes = ['template', 'data', 'logo', 'size'];
    connectedCallback() { this.draw(); }
    attributeChangedCallback() { if (this.isConnected) this.draw(); }
    draw() {
      const t = this.getAttribute('template') ?? 'surveyCard', d = DATA[this.getAttribute('data') ?? 'full'];
      if (!T[t] || !d) throw new Error(`unknown stamp: ${t}/${this.getAttribute('data')}`);
      const zoom = { extraSmall: .78, small: .88, medium: 1, large: 1.12 }[this.getAttribute('size') ?? 'medium'];
      this.innerHTML = `<div class="st ${t}" style="zoom:${zoom}">${T[t](d, this.getAttribute('logo') !== 'off')}</div>`;
    }
  });
})();
