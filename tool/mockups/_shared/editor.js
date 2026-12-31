// Template editor, shared by the editor screen and the option sheets that open over it.
window.editorScreen = ({ extra = '', atStyle = false, stamp = 'surveyCard' } = {}) => {
  const f = (label, on, value = '', x = 'expand') => `<gl-row label="${label}" check="${on}" ${value ? `value="${value}"` : ''} ${x}></gl-row>`;
  const r = (label, value, x = '') => `<gl-row label="${label}" value="${value}" ${x} arrow></gl-row>`;
  const lock = (label, value = '', x = 'expand') => `<gl-row label="${label}" note="Always on" check="locked" ${value ? `value="${value}"` : ''} ${x}></gl-row>`;
  const F = {
    map: f('Map', 'on', 'Street'), short: lock('Short address', '', ''), flag: f('Country flag', 'on', '', ''), full: f('Full address', 'on'), coords: lock('Coordinates', 'Degrees'), plus: f('Plus code', ''),
    date: f('Date and time', 'on', 'Thu, 31 Dec'), zone: f('Time zone', 'on', 'GMT +01:00'), logo: f('Logo', ''), note: f('Note', 'on', 'Foundation check'), number: f('Numbering', ''), person: f('Person name', ''), contact: f('Contact number', ''),
    temp: f('Temperature', 'on', '°C'), compass: f('Compass', '', '', ''), magnet: f('Magnetic field', '', '', ''), wind: f('Wind', 'on', 'km/h'), humidity: f('Humidity', '', '', ''), pressure: f('Pressure', '', 'hPa'), altitude: f('Altitude', '', 'm'),
    accuracy: f('Accuracy', '', 'm'), sound: '<gl-row label="Sound level" note="Needs the microphone" check=""></gl-row>',
  };
  const noMap = f('Map', '', 'Street');
  const all = Object.values(F).join(''), pick = names => names.split(' ').map(n => F[n]).join('');
  // Which fields each template offers. The same table is in plan 02, task 7. A template's own field comes first.
  const fields = {
    surveyCard: all, strip: all,
    clock: lock('Date and time', 'Thu, 31 Dec') + noMap + pick('short flag full coords logo note person contact temp altitude'),
    business: lock('Brand details', 'Northline', 'arrow') + noMap + pick('short flag full coords date zone note'),
    scan: lock('QR code', '', '') + pick('short flag full coords date note'),
    checkpoint: lock('Reporting tag', 'Arrived') + all.replace(F.number, f('Numbering', 'on', '0042')),
    bearing: f('Bearing', 'on', '48°', '') + f('Orientation label', 'on', 'North-east', '') + f('Air quality', '', '', '') + lock('Compass', '', '') + all.replace(F.compass, '').replace(F.date, lock('Date and time', 'Thu, 31 Dec')).replace(F.map, noMap).replace(F.wind, f('Wind', '', 'km/h')).replace(F.humidity, f('Humidity', 'on', '', '')),
  }[stamp];
  return `<main class="screen"><gl-status></gl-status><gl-app-bar title="${stampNames[stamp]}"></gl-app-bar><div class="previewPane" data-photo><gl-stamp template="${stamp}"></gl-stamp></div><div class="scroll">
    <div class="section">Fields</div><div class="card">${fields}</div>
    <div ${atStyle ? 'data-scroll-to="start"' : ''}><div class="section">Style</div><div class="card">${r('Font', 'Manrope')}${r('Colours', 'Standard', 'pro')}${r('Size', 'Medium')}${r('Position', 'Bottom')}${stamp === 'scan' ? '' : r('Map side', 'End') + r('Map scale', '100%')}</div></div><div style="height:24px"></div>
  </div><gl-ad format="banner"></gl-ad>${extra}</main>`;
};
