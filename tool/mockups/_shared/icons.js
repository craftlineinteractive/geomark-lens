// Original line icons on a 24 grid. icon('back') returns an <svg>.
// The browser hides an error thrown while a component is drawn, so it is kept here and page.js stops the render.
window.glFail = message => { window.glError ??= message; return new Error(message); };
(() => {
  const P = {
    back: 'M15 5l-7 7 7 7', next: 'M9 5l7 7-7 7', down: 'M5 9l7 7 7-7', up: 'M5 15l7-7 7 7', close: 'M6 6l12 12M18 6L6 18', check: 'M5 12.5l4.5 4.5L19 7.5',
    plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', more: 'M12 5v.01M12 12v.01M12 19v.01', search: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5L20 20',
    tune: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.5v5M9 14.5v5', gear: 'M12 2.8l7.8 4.6v9.2L12 21.2l-7.8-4.6V7.4zM12 8.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4z',
    flash: 'M13 3L6 13.5h5L10 21l8-11h-5.5z', flashOff: 'M13 3L9.7 8M6 13.5h5L10 21l3.2-4.4M15.5 13.4L18 10h-3.2M4 4l16 16', flashAuto: 'M11 3L4 13.5h5L8 21l5-7M15 12l3-8 3 8M16 9.5h4', torch: 'M8 3h8v4l-2.5 3.5V21h-3V10.500L8 7zM12 13v2',
    fileName: 'M14 3H6v18h12V7zM14 3v4h4M9 12h6M9 16h4', map: 'M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2zM9 4v14M15 6v14', flip: 'M4 9a8 8 0 0 1 14-3l2 2M20 4v4h-4M20 15a8 8 0 0 1-14 3l-2-2M4 20v-4h4',
    pin: 'M12 21s7-6.300 7-11.500a7 7 0 0 0-14 0C5 14.700 12 21 12 21zM12 7a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z', pinOff: 'M7 5a7 7 0 0 1 12 4.500c0 1.700-.8 3.500-1.800 5.200M15 17.800c-1.600 1.900-3 3.200-3 3.200s-7-6.300-7-11.500c0-.7.1-1.300.3-2M4 4l16 16',
    folder: 'M3 6h6l2 2.500h10V19H3z', layers: 'M12 3l9 5-9 5-9-5zM3 12.500l9 5 9-5M3 16.500l9 5 9-5', edit: 'M4 20l1-4.500L16 4.500l3.500 3.500L8.500 19zM14 6.500l3.500 3.500',
    camera: 'M3 7h4.500L9 4.500h6L16.500 7H21v12H3zM12 9a3.700 3.700 0 1 0 0 7.400A3.700 3.700 0 0 0 12 9z', cameraOff: 'M9 4.500h6L16.500 7H21v11M17 19H3V7h3.500M9.600 10.300a3.700 3.700 0 0 0 5.200 5.200M4 4l16 16',
    video: 'M3 6.500h12v11H3zM15 10.500l6-3.500v10l-6-3.500', image: 'M4 5h16v14H4zM4 16l5-5 4 4 2.500-2.500L20 17M15.500 8v.01', grid: 'M4 4h16v16H4zM9.300 4v16M14.700 4v16M4 9.300h16M4 14.700h16',
    timer: 'M12 6a7.500 7.500 0 1 0 0 15 7.500 7.500 0 0 0 0-15zM12 10v3.500l2.500 1.500M9.500 3h5', focus: 'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', mirror: 'M12 3v18M9 7L3 18h6zM15 7l6 11h-6z',
    sound: 'M4 9.500h3.500L12 6v12l-4.500-3.500H4zM15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11', soundOff: 'M4 9.500h3.500L12 6v12l-4.500-3.500H4zM16 9.500l5 5M21 9.500l-5 5', balance: 'M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M18.400 5.600L17 7M7 17l-1.400 1.400M12 8a4 4 0 1 0 0 8zM12 8a4 4 0 0 1 0 8',
    level: 'M3 9h18v6H3zM9.500 9v6M14.500 9v6M12 11.500v.01', text: 'M5 6V4.500h14V6M12 4.500v15M9.500 19.500h5', mic: 'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21', micOff: 'M15 9V6a3 3 0 0 0-5.700-1.300M9 9v2a3 3 0 0 0 4.500 2.600M5.500 11a6.500 6.500 0 0 0 10 5.500M18.500 11c0 1-.2 1.900-.6 2.700M12 17.500V21M4 4l16 16',
    ratio: 'M5 3.500h14v17H5zM8.500 10V7h3M15.500 14v3h-3', share: 'M12 15V4M8 7.500L12 3.500l4 4M5 12v8h14v-8', play: 'M8 5l11 7-11 7z', pause: 'M8.500 5v14M15.500 5v14', trash: 'M4.500 7h15M9 7V4h6v3M6.500 7l1 13h9l1-13M10 11v5M14 11v5',
    globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3.500 6 3.500 9s-.5 6-3.500 9c-3-3-3.500-6-3.500-9S9 6 12 3z', info: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v5.500M12 7.500v.01', help: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.400-1 .8-1 1.700M12 16.700v.01',
    lock: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3', wifiOff: 'M3 9.500a14 14 0 0 1 4.500-2.800M11 5.600A14 14 0 0 1 21 9.500M6.500 13a8.500 8.500 0 0 1 4-2.200M15.500 11.700c.7.4 1.400.8 2 1.400M9.700 16.300a3.500 3.500 0 0 1 4.600 0M12 19.500v.01M4 4l16 16',
    qr: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2.500v2.500H14zM20 14v2.500M14 20h2.500M20 19.500v.5', copy: 'M8 8h12v12H8zM16 8V4H4v12h4', mail: 'M3 5.500h18v13H3zM3.500 6.500L12 13l8.500-6.500', star: 'M12 3.500l2.600 5.500 6 .8-4.400 4.200 1.100 6L12 17l-5.300 3 1.100-6L3.400 9.800l6-.8z',
    crosshair: 'M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM12 2v5M12 17v5M2 12h5M17 12h5', drag: 'M5 9h14M5 15h14', user: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4.500 20.500c.7-4 3.700-6 7.500-6s6.800 2 7.500 6', phone: 'M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4c0 .600-.4 1-1 1A15 15 0 0 1 4 5c0-.6.4-1 1-1z',
    pdf: 'M14 3H6v18h12V7zM14 3v4h4M9 17v-5h1.800a1.600 1.600 0 0 1 0 3.200H9', compare: 'M12 3v18M3.500 6H9v12H3.500M15 6h5.500v12H15', route: 'M6 4a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM18 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM6 8v5a4 4 0 0 0 4 4h6', history: 'M4 12a8 8 0 1 0 2.500-5.800L4 8.500M4 4v4.500h4.500M12 8v4.500l3 2',
    print: 'M7 9V3.500h10V9M7 17H3.500V9h17v8H17M7 14h10v6.500H7z', move: 'M3 6h6l2 2.500h10V19H3zM9 13.700h6M12.700 11l2.700 2.700-2.700 2.700', wallpaper: 'M7 3h10v18H7zM10.500 18h3', calendar: 'M4 5.500h16V20H4zM4 10h16M8 3.500v4M16 3.500v4', compass: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.500 8.500l-2 5-5 2 2-5z',
    filter: 'M4 5h16l-6 7.500V19l-4 1.500v-8z', undo: 'M8 5L4 9l4 4M4 9h10a5.500 5.500 0 0 1 0 11H9', bold: 'M7 4.500h6a3.700 3.700 0 0 1 0 7.400H7zM7 11.900h7a3.800 3.800 0 0 1 0 7.600H7z', italic: 'M10 4.500h7M7 19.500h7M13.500 4.500l-3 15', underline: 'M7 4v7a5 5 0 0 0 10 0V4M5 20.500h14',
    alignStart: 'M4 6h16M4 12h10M4 18h13', alignCenter: 'M4 6h16M7 12h10M5.500 18h13', alignEnd: 'M4 6h16M10 12h10M7 18h13', external: 'M13 4h7v7M20 4l-9 9M18 14v6H4V6h6', palette: 'M12 3a9 9 0 0 0 0 18c1.500 0 2-1 1.500-2.200-.6-1.400.3-2.800 2-2.800H18a3 3 0 0 0 3-3c0-5.500-4-10-9-10zM7.500 12v.01M9.500 8v.01M14 7.500v.01M17 10.500v.01',
    download: 'M12 4v11M8 11.500l4 4 4-4M5 19.500h14', eye: 'M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', expand: 'M4 9V4h5M20 15v5h-5M4 4l6 6M20 20l-6-6',
  };
  window.icon = (name, size = 24) => {
    if (!P[name]) throw glFail(`icon not found: ${name}`);
    return `<svg class="icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${name === 'more' ? 3 : 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[name]}"/></svg>`;
  };
  window.iconNames = Object.keys(P);
  // App mark: a map pin whose head is a camera aperture.
  // Each blade line runs along one side of a hexagon and on to the rim.
  const blades = Array.from({ length: 6 }, (_, i) => `<path d="M21.250 15.240H33.500" transform="rotate(${i * 60} 24 20)" stroke="var(--markBlade, #EEF3F0)" stroke-width="2" stroke-linecap="butt"/>`).join('');
  window.mark = (size = 48, color = 'var(--primary)') => `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path d="M24 46C24 46 41 31 41 19.500A17 17 0 0 0 7 19.500C7 31 24 46 24 46z" fill="${color}"/><circle cx="24" cy="20" r="11.500" stroke="var(--markBlade, #EEF3F0)" stroke-width="2.200"/>${blades}</svg>`;
})();
