// Template editor, shared by the editor screen and the option sheets that open over it.
window.editorScreen = ({ extra = '', atStyle = false, stamp = 'surveyCard' } = {}) => {
  const f = (label, on, value = '', x = 'expand') => `<gl-row label="${label}" check="${on}" ${value ? `value="${value}"` : ''} ${x}></gl-row>`;
  const r = (label, value, x = '') => `<gl-row label="${label}" value="${value}" ${x} arrow></gl-row>`;
  return `<main class="screen"><gl-status></gl-status><gl-app-bar title="${stampNames[stamp]}"></gl-app-bar><div class="previewPane" data-photo><gl-stamp template="${stamp}"></gl-stamp></div><div class="scroll">
    <div class="section">Fields</div><div class="card">${[
      f('Map', 'on', 'Street'), '<gl-row label="Short address" note="Always on" check="locked"></gl-row>', f('Country flag', 'on', '', ''), f('Full address', 'on'),
      '<gl-row label="Coordinates" note="Always on" value="Degrees" check="locked" expand></gl-row>', f('Plus code', ''), f('Date and time', 'on', 'Thu, 31 Dec'), f('Time zone', 'on', 'GMT +01:00'), f('Logo', ''),
      f('Note', 'on', 'Foundation check'), f('Numbering', ''), f('Person name', ''), f('Contact number', ''), f('Temperature', 'on', '°C'), f('Compass', '', '', ''), f('Magnetic field', '', '', ''), f('Wind', 'on', 'km/h'),
      f('Humidity', '', '', ''), f('Pressure', '', 'hPa'), f('Altitude', '', 'm'), f('Accuracy', '', 'm'), '<gl-row label="Sound level" note="Needs the microphone" check=""></gl-row>'].join('')}</div>
    <div ${atStyle ? 'data-scroll-to="start"' : ''}><div class="section">Style</div><div class="card">${r('Font', 'Manrope')}${r('Colours', 'Standard', 'pro')}${r('Size', 'Medium')}${r('Position', 'Bottom')}${r('Map side', 'End')}${r('Map scale', '100%')}</div></div><div style="height:24px"></div>
  </div><gl-ad format="banner"></gl-ad>${extra}</main>`;
};
