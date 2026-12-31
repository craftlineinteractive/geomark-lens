// Camera frame, shared by the camera screen and the tools that open over it.
(() => {
  const tool = (ic, label, inner) => `<button class="tool">${inner ?? icon(ic, 26)}<span>${label}</span></button>`;
  const thumb = '<img class="thumb" alt="" src="../_shared/art/scene.svg">';
  window.cameraScreen = ({ mode = 'photo', scene = 'scene', stamp = 'surveyCard', data = 'full', rec, paused, viewExtra = '', after = '', noView = '', banner = false, flash = 'flashOff', zoom = '1x', disabled = false } = {}) => {
    const wide = mode === 'video' || rec;
    const top = rec
      ? `<header class="bar" style="justify-content:flex-end">${iconButton(flash, 'Flash')}</header>`
      : `<header class="bar">${iconButton('tune', 'Quick settings')}${iconButton(flash, 'Flash')}${iconButton('fileName', 'File name')}${iconButton('map', 'Photo map')}${iconButton('flip', 'Switch camera')}${iconButton('gear', 'Settings')}</header>`;
    const view = noView || `<div class="view ${wide ? 'wide' : ''}" data-photo><img alt="Camera preview" src="../_shared/art/${scene}.svg">${stamp ? `<div class="stampAt ${stamp === 'strip' ? 'edge' : ''}"><gl-stamp template="${stamp}" data="${data}"></gl-stamp></div>` : ''}${viewExtra}</div>`;
    const modes = [['share', 'Share'], ['photo', 'Photo'], ['video', 'Video'], ['reports', 'Reports']];
    const dock = rec
      ? `<div class="dock"><span></span><button class="round" aria-label="${paused ? 'Resume' : 'Pause'} recording">${icon(paused ? 'play' : 'pause')}</button><button class="shutter rec" aria-label="Stop recording"><i></i></button><button class="round" aria-label="Take a photo">${icon('camera')}</button><span></span></div>`
      : `<div class="dock">${tool('', 'Gallery', thumb)}${tool('pin', 'Address')}<button class="shutter ${disabled ? 'disabled' : ''} ${mode === 'video' ? 'video' : ''}" aria-label="${mode === 'video' ? 'Start recording' : 'Take photo'}"><i>${mode === 'share' ? icon('share', 26) : ''}</i></button>${tool('folder', 'Site A')}${tool('layers', 'Template')}</div>`;
    return `<main class="screen cam"><gl-status></gl-status>${top}${view}
      <div class="zoom">${noView ? '' : ['1x', '2x'].map(z => `<button class="${z === zoom ? 'on' : ''}"><span>${z}</span></button>`).join('')}</div>
      <nav class="modes ${rec ? 'off' : ''}">${modes.map(([k, l]) => `<button class="${k === mode ? 'on' : ''}">${l}</button>`).join('')}</nav>${dock}
      ${banner ? '<gl-ad class="bannerGap" format="banner"></gl-ad>' : ''}${after}</main>`;
  };
})();
