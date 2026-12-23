/* Shared family tree engine. Each tree folder has its own family.js
   (the people and photos) and loads this file. Edit family.js, not this. */
(() => {
  const F = window.FAMILY || {};
  const people = Array.isArray(F.people) ? F.people : [];
  document.body.insertAdjacentHTML('afterbegin', `
<header>
  <div>
    <a class="back" href="../">All family trees</a>
    <h1 id="ttl"></h1>
    <p class="sub" id="sub" hidden></p>
    <p><span id="meta"></span><span id="fnote"></span></p>
  </div>
  <label class="search">
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 16l4.5 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
    <input id="q" type="search" list="names" placeholder="Find a person" autocomplete="off" aria-label="Find a person">
  </label>
  <button class="hide" id="hide" aria-label="Hide the title bar" title="Hide the title bar (H)"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 15l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
</header>

<main id="stage" aria-label="Family tree. Drag to move, scroll or pinch to zoom.">
  <div id="world"><svg id="lines" aria-hidden="true"></svg></div>
  <button class="showhead ui" id="showhead" aria-label="Show the title bar" title="Show the title bar (H)"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg><span id="ttl2"></span></button>
  <p class="hint ui" id="hint"><span class="mouse">Drag to move · Scroll or pinch to zoom · Click anyone for their photos</span><span class="tap">Drag to move · Pinch to zoom · Tap anyone for photos</span></p>
  <div class="zoom ui">
    <button id="zin" aria-label="Zoom in"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>
    <button id="zout" aria-label="Zoom out"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 12h14" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>
    <button id="fit" aria-label="Show the whole tree"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    <span id="pct">100%</span>
  </div>
</main>

<aside id="panel" aria-labelledby="pname" inert>
  <div class="ptop">
    <div><h2 id="pname"></h2><p id="pyrs"></p></div>
    <button class="nav" id="close" aria-label="Close"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg></button>
  </div>
  <div class="car">
    <div id="track" tabindex="0" aria-label="Photos"></div>
    <span id="count">Photo 1 of 1</span>
    <div class="over">
      <button class="nav" id="prev" aria-label="Previous photo"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <button class="nav" id="next" aria-label="Next photo"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    </div>
  </div>
  <div class="dots" id="dots"></div>
  <p id="pnote"></p>
  <div id="rel"></div>
</aside>
<datalist id="names"></datalist>
`);
  document.title = F.title ? F.title + ' family tree' : 'Family tree';
  document.querySelector('#ttl').textContent = F.title || 'Family tree';
  document.querySelector('#ttl2').textContent = F.title || 'Family tree';
  if (F.subtitle) { const s = document.querySelector('#sub'); s.textContent = F.subtitle; s.hidden = false; }
  document.querySelector('#fnote').textContent = F.note ? ' · ' + F.note : '';
  if (location.protocol === 'file:') document.querySelector('.back').href = '../index.html';
  if (!people.length) {
    document.querySelector('#stage').insertAdjacentHTML('beforeend', '<p class="empty">No people yet. Add them to family.js in this folder.</p>');
    document.querySelector('#hide').hidden = true;
    return;
  }
  // The title bar can be hidden to give the tree more room; the choice is remembered.
  try { if (localStorage.getItem('ftHead') === 'off') document.body.classList.add('head-off'); } catch {}

  /* ---------- helpers ---------- */
  const $ = s => document.querySelector(s);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const avg = a => a.reduce((s, v) => s + v, 0) / a.length;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wideMQ = matchMedia('(min-width: 761px)');
  // birthday: 'MM-DD' (no year), shown as "July 4" ("Jul 4" on the small cards); joined with the years when known too.
  const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const bday = (p, short) => { const m = /^(\d{2})-(\d{2})$/.exec(p.birthday || ''); const mo = m && MONTHS[+m[1] - 1]; return mo ? `${short ? mo.slice(0, 3) : mo} ${+m[2]}` : ''; };
  const yrs = (p, short) => {
    const b = bday(p, short);
    if (p.born != null && p.died != null) return `${b ? b + ', ' : ''}${p.born} – ${p.died}`;
    if (p.born != null) return `Born ${b ? b + ', ' : ''}${p.born}`;
    if (p.died != null) return b ? `Birthday ${b} · Died ${p.died}` : `Died ${p.died}`;
    return b ? `Birthday ${b}` : '';
  };

  /* ---------- family links ---------- */
  const byId = new Map(people.map(p => [p.id, p]));
  for (const p of people) {
    p.parents = (p.parents || []).filter(id => byId.has(id));
    p.kids = [];
    if (p.spouse && !byId.has(p.spouse)) delete p.spouse;
  }
  for (const p of people) if (p.spouse) { const s = byId.get(p.spouse); if (!s.spouse) s.spouse = p.id; }
  for (const p of people) for (const id of p.parents) byId.get(id).kids.push(p.id);

  /* ---------- drawn sample photos ---------- */
  function rng(str) {
    let h = 1779033703 ^ str.length;
    for (let i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; }
    return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; };
  }
  const pick = (r, a) => a[Math.floor(r() * a.length)];
  const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
  // A person's drawn look. family.js can set it (look: {skin, hair, style: short|long|bun|curly, shirt, glasses});
  // otherwise it is picked from the id, with hair styles that suit anyone.
  const look = q => q.look ||= (r => ({skin: pick(r, ['#e3b08a', '#d39b74', '#c68863']), hair: pick(r, ['#1e1916', '#2a211c', '#3d2b20']), style: pick(r, ['short', 'curly']), shirt: pick(r, ['#2e6db4', '#c2475e', '#2c7a7b', '#7c5d8c', '#9a6b2f', '#4f7a3a'])}))(rng(q.id));
  const lin = (id, a, b) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`;
  const sky = (a, b) => lin('sk', a, b) + '<rect width="400" height="300" fill="url(#sk)"/>';
  const dots = (r, n, cols, rmax) => { let s = ''; for (let i = 0; i < n; i++) s += `<circle cx="${(r() * 400).toFixed(0)}" cy="${(r() * 300).toFixed(0)}" r="${(1.2 + r() * rmax).toFixed(1)}" fill="${pick(r, cols)}"/>`; return s; };
  const room = r => `<rect width="400" height="300" fill="${pick(r, ['#f2e3cd', '#e3ebe2', '#efe0e4'])}"/>` + lin('wn', '#9fd3ef', '#e6f4fb') +
    `<rect x="34" y="36" width="128" height="112" fill="url(#wn)"/><path d="M34,36h128v112h-128Z M98,36V148 M34,92H162" stroke="#fff" stroke-width="7" fill="none"/>` +
    `<rect x="250" y="96" width="124" height="6" fill="#a8825a"/><rect x="262" y="70" width="20" height="26" rx="3" fill="#d98c5f"/><rect x="292" y="62" width="18" height="34" rx="3" fill="#6f9fb7"/><rect x="320" y="74" width="24" height="22" rx="3" fill="#e6c25a"/>`;

  const SC = {
    portrait: {back: r => { const [a, b] = pick(r, [['#d3e3ea', '#7d9cad'], ['#efdcd2', '#a9806d'], ['#e4e9d3', '#8d9b6d'], ['#e6dcef', '#8f7ca8'], ['#f1e2c6', '#a98b5a']]);
      return `<defs><radialGradient id="st" cx=".5" cy=".38" r=".8"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient></defs><rect width="400" height="300" fill="url(#st)"/>`; }},
    wedding: {back: r => { let f = ''; for (let i = 0; i <= 14; i++) { const a = Math.PI + i / 14 * Math.PI; f += `<circle cx="${(200 + 150 * Math.cos(a)).toFixed(1)}" cy="${(150 + 150 * Math.sin(a)).toFixed(1)}" r="${(8 + r() * 5).toFixed(1)}" fill="${pick(r, ['#f4b6c2', '#ffffff', '#f7d3a1', '#e88fa3'])}"/>`; }
      return sky('#f6e7e1', '#fdf8f3') + '<rect y="252" width="400" height="48" fill="#eadccd"/><path d="M50,300V150A150,150 0 0 1 350,150V300" fill="none" stroke="#fffaf5" stroke-width="20"/><path d="M50,300V150A150,150 0 0 1 350,150V300" fill="none" stroke="#e2d1c2" stroke-width="2"/>' + f; },
      front: r => dots(r, 26, ['#f4b6c2', '#ffffff', '#f7d3a1'], 2.6)},
    beach: {back: () => sky('#8fd0ee', '#e8f6fc') + '<circle cx="330" cy="62" r="26" fill="#ffd76e"/><rect y="150" width="400" height="70" fill="#2c88ad"/><path d="M0,170Q50,164 100,170T200,170T300,170T400,170" stroke="#7cc3dc" stroke-width="3" fill="none"/><path d="M0,192Q50,186 100,192T200,192T300,192T400,192" stroke="#5fb0cf" stroke-width="3" fill="none"/><path d="M0,214Q120,198 260,210T400,204V300H0Z" fill="#efd6a2"/>'},
    garden: {back: r => { let pl = ''; for (let i = 0; i < 9; i++) { const x = 20 + i * 46 + r() * 10, y = 168 + r() * 14;
        pl += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="18" ry="24" fill="#4f8a45"/><circle cx="${(x - 6).toFixed(0)}" cy="${(y - 5).toFixed(0)}" r="5" fill="#d9483b"/><circle cx="${(x + 7).toFixed(0)}" cy="${(y + 6).toFixed(0)}" r="5" fill="${pick(r, ['#d9483b', '#f08a5d', '#f4b6c2'])}"/>`; }
      return sky('#cbe7f2', '#f1f8ee') + '<path d="M0,150Q120,110 240,140T400,130V300H0Z" fill="#a8c88e"/><path d="M0,190Q140,170 260,188T400,182V300H0Z" fill="#78a75f"/>' + pl; }},
    home: {back: room},
    kitchen: {back: room, front: () => '<rect y="262" width="400" height="38" fill="#b7855a"/><rect y="258" width="400" height="7" fill="#cfa074"/><ellipse cx="90" cy="281" rx="36" ry="9" fill="#fff"/><ellipse cx="310" cy="281" rx="36" ry="9" fill="#fff"/><ellipse cx="200" cy="284" rx="44" ry="11" fill="#e9dfcf"/>'},
    birthday: {back: () => { const c = ['#e4573d', '#f2b134', '#3f8fb3', '#7c5d8c']; let b = '<rect width="400" height="300" fill="#fde5d3"/><path d="M-10,26Q200,74 410,26" stroke="#8a6d5a" stroke-width="2" fill="none"/>';
        for (let i = 0; i < 10; i++) { const t = (i + .5) / 10, x = -10 + 420 * t, y = 26 + 96 * t * (1 - t); b += `<path d="M${(x - 14).toFixed(0)},${y.toFixed(0)}L${(x + 14).toFixed(0)},${y.toFixed(0)}L${x.toFixed(0)},${(y + 28).toFixed(0)}Z" fill="${c[i % 4]}"/>`; }
        return b; },
      front: (r, n, s) => { const cx = Math.round(n % 2 ? 200 + 61 * s : 200); let c = `<rect y="270" width="400" height="30" fill="#f6efe6"/><rect x="${cx - 46}" y="236" width="92" height="42" rx="6" fill="#fffaf3"/><rect x="${cx - 46}" y="236" width="92" height="13" rx="6" fill="#f29bb0"/>`;
        for (let i = 0; i < 3; i++) c += `<rect x="${cx - 24 + i * 20}" y="220" width="6" height="17" rx="2" fill="#7fb3d5"/><ellipse cx="${cx - 21 + i * 20}" cy="214" rx="4" ry="7" fill="#ffb52e"/>`;
        return c; }},
    graduation: {back: () => { let f = ''; for (let i = 0; i < 10; i++) f += `<path d="M${i * 44 + 10},0V300" stroke="#ffffff" stroke-opacity=".06" stroke-width="16"/>`; return lin('gd', '#2d3a57', '#4a5d84') + '<rect width="400" height="300" fill="url(#gd)"/>' + f; }},
    park: {back: r => { let t = ''; for (let i = 0; i < 4; i++) { const x = Math.round(30 + i * 110 + r() * 30); t += `<rect x="${x - 5}" y="120" width="10" height="90" fill="#7a5a3c"/><circle cx="${x}" cy="112" r="40" fill="#5f9a55"/><circle cx="${x + 18}" cy="98" r="27" fill="#78b066"/>`; }
      return sky('#bfe1f2', '#eef8f1') + '<path d="M0,195Q200,175 400,195V300H0Z" fill="#9cc47f"/>' + t; }},
    snow: {back: r => { let t = ''; for (let i = 0; i < 6; i++) { const x = Math.round(20 + i * 72 + r() * 20), y = 175; t += `<path d="M${x},${y - 64}L${x + 24},${y}L${x - 24},${y}Z" fill="#4c7565"/><path d="M${x},${y - 64}L${x + 9},${y - 40}L${x - 9},${y - 40}Z" fill="#f4f8fb"/>`; }
      return sky('#c6d4e2', '#eef3f8') + '<path d="M0,175Q100,150 200,170T400,160V300H0Z" fill="#e8eff6"/>' + t + '<path d="M0,215Q150,195 300,212T400,205V300H0Z" fill="#fbfdff"/>'; },
      front: r => dots(r, 40, ['#ffffff'], 2.4)},
    city: {back: r => { let b = '', x = -10; while (x < 410) { const w = 40 + r() * 34, h = 90 + r() * 120; b += `<rect x="${x.toFixed(0)}" y="${(300 - h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="${pick(r, ['#3a3d62', '#474b77', '#2f3252'])}"/>`;
        for (let wy = 300 - h + 12; wy < 290; wy += 18) for (let wx = x + 8; wx < x + w - 10; wx += 14) if (r() > .45) b += `<rect x="${wx.toFixed(0)}" y="${wy.toFixed(0)}" width="6" height="8" fill="#ffd98a" opacity=".85"/>`;
        x += w + 4; }
      return sky('#f2a679', '#6a66a3') + b; }},
    boat: {back: () => sky('#a6dbf2', '#ecf8fd') + '<rect y="185" width="400" height="115" fill="#2a80a7"/><path d="M330,30V200H390Z" fill="#ffffff"/><path d="M322,60V200H272Z" fill="#f4efe6"/><path d="M326,24V210" stroke="#6b5844" stroke-width="4"/>',
      front: () => '<path d="M10,258H390L360,300H40Z" fill="#b5523b"/><rect x="10" y="252" width="380" height="9" fill="#e8dcc8"/>'},
  };

  function hairTop(st, x, cy, k, c) {
    const cap = `<path d="M${x - k(31)},${cy + k(2)}C${x - k(35)},${cy - k(48)} ${x + k(35)},${cy - k(48)} ${x + k(31)},${cy + k(2)}C${x + k(27)},${cy - k(20)} ${x + k(8)},${cy - k(26)} ${x - k(6)},${cy - k(22)}C${x - k(18)},${cy - k(20)} ${x - k(27)},${cy - k(12)} ${x - k(31)},${cy + k(2)}Z" fill="${c}"/>`;
    if (st === 'bun') return cap + `<circle cx="${x}" cy="${cy - k(42)}" r="${k(14)}" fill="${c}"/>`;
    if (st === 'curly') { let s = `<circle cx="${x}" cy="${cy - k(26)}" r="${k(16)}" fill="${c}"/>`;
      for (let i = 0; i < 9; i++) { const a = Math.PI * (1.02 + i * .12); s += `<circle cx="${(x + Math.cos(a) * k(30)).toFixed(1)}" cy="${(cy - k(6) + Math.sin(a) * k(30)).toFixed(1)}" r="${k(12)}" fill="${c}"/>`; }
      return s; }
    return cap;
  }

  function figure(x, b, s, q, age, o) {
    const L = look(q), k = v => +(v * s).toFixed(1), cy = +(b - k(125)).toFixed(1);
    const hair = age >= 60 ? '#d8d3ca' : age >= 52 ? mix(L.hair, '#d8d3ca', .45) : L.hair;
    const shirt = o.cap ? '#222a3c' : L.shirt, skin = L.skin;
    let h = '';
    if (L.style === 'long') h += `<path d="M${x - k(36)},${cy - k(4)}C${x - k(42)},${cy - k(54)} ${x + k(42)},${cy - k(54)} ${x + k(36)},${cy - k(4)}L${x + k(42)},${cy + k(52)}Q${x},${cy + k(64)} ${x - k(42)},${cy + k(52)}Z" fill="${hair}"/>`;
    h += `<path d="M${x - k(64)},${b + 2}C${x - k(62)},${b - k(54)} ${x - k(44)},${b - k(76)} ${x},${b - k(78)}C${x + k(44)},${b - k(76)} ${x + k(62)},${b - k(54)} ${x + k(64)},${b + 2}Z" fill="${shirt}"/>`;
    h += `<path d="M${x + k(8)},${b - k(77)}C${x + k(44)},${b - k(72)} ${x + k(60)},${b - k(50)} ${x + k(62)},${b + 2}H${x + k(30)}Z" fill="#000" opacity=".1"/>`;
    h += `<rect x="${x - k(10)}" y="${cy + k(20)}" width="${k(20)}" height="${k(32)}" rx="${k(7)}" fill="${skin}"/>`;
    h += `<path d="M${x - k(15)},${b - k(77)}L${x},${b - k(60)}L${x + k(15)},${b - k(77)}Z" fill="${skin}"/>`;
    h += `<rect x="${x - k(10)}" y="${cy + k(28)}" width="${k(20)}" height="${k(8)}" fill="#000" opacity=".1"/>`;
    h += `<ellipse cx="${x - k(29)}" cy="${cy + k(4)}" rx="${k(6)}" ry="${k(9)}" fill="${skin}"/><ellipse cx="${x + k(29)}" cy="${cy + k(4)}" rx="${k(6)}" ry="${k(9)}" fill="${skin}"/>`;
    h += `<ellipse cx="${x}" cy="${cy}" rx="${k(29)}" ry="${k(35)}" fill="${skin}"/>`;
    h += `<path d="M${x + k(6)},${cy - k(35)}C${x + k(36)},${cy - k(30)} ${x + k(36)},${cy + k(30)} ${x + k(4)},${cy + k(35)}C${x + k(24)},${cy + k(18)} ${x + k(24)},${cy - k(18)} ${x + k(6)},${cy - k(35)}Z" fill="#000" opacity=".07"/>`;
    h += hairTop(L.style, x, cy, k, hair);
    h += `<circle cx="${x - k(11)}" cy="${cy + k(3)}" r="${k(2.8)}" fill="#2a211c"/><circle cx="${x + k(11)}" cy="${cy + k(3)}" r="${k(2.8)}" fill="#2a211c"/>`;
    h += `<path d="M${x - k(9)},${cy + k(16)}Q${x},${cy + k(23)} ${x + k(9)},${cy + k(16)}" stroke="#7b3b2c" stroke-width="${k(2.4)}" fill="none" stroke-linecap="round"/>`;
    h += `<circle cx="${x - k(17)}" cy="${cy + k(13)}" r="${k(5)}" fill="#e0675a" opacity=".22"/><circle cx="${x + k(17)}" cy="${cy + k(13)}" r="${k(5)}" fill="#e0675a" opacity=".22"/>`;
    if (L.glasses && age >= 35) h += `<g fill="none" stroke="#2b2b2b" stroke-width="${k(2)}"><circle cx="${x - k(11)}" cy="${cy + k(3)}" r="${k(8)}"/><circle cx="${x + k(11)}" cy="${cy + k(3)}" r="${k(8)}"/><path d="M${x - k(3)},${cy + k(3)}H${x + k(3)}"/></g>`;
    if (o.scarf) h += `<rect x="${x - k(18)}" y="${cy + k(30)}" width="${k(36)}" height="${k(14)}" rx="${k(7)}" fill="${o.scarf}"/><rect x="${x + k(4)}" y="${cy + k(38)}" width="${k(11)}" height="${k(36)}" rx="${k(4)}" fill="${o.scarf}"/>`;
    if (o.cap) h += `<path d="M${x - k(44)},${cy - k(34)}L${x},${cy - k(50)}L${x + k(44)},${cy - k(34)}L${x},${cy - k(20)}Z" fill="#1a1f2b"/><path d="M${x - k(24)},${cy - k(30)}V${cy - k(18)}Q${x},${cy - k(8)} ${x + k(24)},${cy - k(18)}V${cy - k(30)}" fill="#1a1f2b"/><path d="M${x},${cy - k(35)}L${x + k(34)},${cy - k(30)}V${cy - k(8)}" stroke="#e8b931" stroke-width="${k(2.4)}" fill="none"/>`;
    return h;
  }

  function bundle(x, b, s, baby) {
    const bx = Math.round(x + 18 * s), by = Math.round(b - 48 * s), k = v => +(v * s).toFixed(1);
    return `<g transform="rotate(-18 ${bx} ${by})"><ellipse cx="${bx}" cy="${by}" rx="${k(42)}" ry="${k(22)}" fill="#f6f1e7"/><ellipse cx="${bx - k(6)}" cy="${by + k(5)}" rx="${k(30)}" ry="${k(13)}" fill="#e7dfcf"/></g><circle cx="${bx + k(30)}" cy="${by - k(14)}" r="${k(14)}" fill="${look(baby).skin}"/><path d="M${bx + k(18)},${by - k(22)}Q${bx + k(30)},${by - k(34)} ${bx + k(42)},${by - k(22)}" fill="${look(baby).hair}"/>`;
  }

  function era(t) {
    const S = [.393, .769, .189, 0, .04, .349, .686, .168, 0, .03, .272, .534, .131, 0, .01, 0, 0, 0, 1, 0];
    const I = [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0];
    return I.map((v, i) => (v * (1 - t) + S[i] * t).toFixed(3)).join(' ');
  }

  function draw(p, ph) {
    const r = rng(p.id + ph.scene + ph.year), sc = SC[ph.scene] || SC.portrait, por = sc === SC.portrait;
    const group = [p, ...(ph.with || []).map(id => byId.get(id)).filter(Boolean)], n = group.length;
    const base = por ? 1.3 : [1.15, .95, .82, .72, .64][Math.min(n, 5) - 1], sp = 122 * base;
    const scarves = ['#c0392b', '#2e6db4', '#e0a100', '#7c5d8c'];
    let figs = '';
    group.forEach((q, i) => {
      const age = ph.year - q.born;
      const f = por ? (age < 12 ? .9 : 1) : age < 2 ? .5 : age < 6 ? .6 : age < 12 ? .74 : age < 16 ? .88 : 1;
      figs += figure(Math.round(200 + (i - (n - 1) / 2) * sp), 300, base * f, q, age, {cap: ph.scene === 'graduation' && i === 0, scarf: ph.scene === 'snow' ? scarves[i % 4] : ''});
    });
    const baby = ph.baby && byId.get(ph.baby);
    if (baby) figs += bundle(200 - (n - 1) / 2 * sp, 300, base, baby);
    const t = ph.year < 1966 ? .85 : ph.year < 1992 ? .38 : 0;
    const defs = t ? `<defs><filter id="era"><feColorMatrix type="matrix" values="${era(t)}"/></filter><radialGradient id="vg" r=".72"><stop offset=".5" stop-color="#3b2a16" stop-opacity="0"/><stop offset="1" stop-color="#3b2a16" stop-opacity="${(t * .5).toFixed(2)}"/></radialGradient></defs>` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">${defs}<g${t ? ' filter="url(#era)"' : ''}>${sc.back(r)}${figs}${sc.front ? sc.front(r, n, base) : ''}</g>${t ? '<rect width="400" height="300" fill="url(#vg)"/>' : ''}</svg>`;
  }
  const uri = svg => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  for (const p of people) p.pics = (p.photos || []).map(ph => ({src: ph.src || uri(draw(p, ph)), caption: ph.caption || ''}));
  // No photo: a drawn portrait. Age comes from the birth year, or else from the generation (grey hair at the top).
  const ageOf = q => q.born != null ? (q.died ?? new Date().getFullYear()) - q.born : 8 + 27 * (G - 1 - gen.get(q.id));
  const avatar = q => q.avatar ||= uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="400" height="300">${SC.portrait.back(rng(q.id + '/avatar'))}${figure(200, 300, ageOf(q) < 12 ? 1.17 : 1.3, q, ageOf(q), {})}</svg>`);
  const face = p => `<img src="${esc(p.pics.length ? p.pics[0].src : avatar(p))}" alt="" draggable="false">`;

  /* ---------- tree layout ---------- */
  const CW = 160, CH = 204, CG = 40, GAP = 36, FGAP = 90, ROW = 300, PY = 64, PAD = 64;
  const gen = new Map(people.map(p => [p.id, 0]));
  for (let it = 0, changed = true; changed && it < people.length * 3 + 10; it++) {
    changed = false;
    const lift = (q, v) => { if (v > gen.get(q.id)) { gen.set(q.id, v); changed = true; } };
    for (const p of people) {
      for (const id of p.parents) lift(p, gen.get(id) + 1);
      if (p.spouse) { const sp = byId.get(p.spouse); lift(p, gen.get(sp.id)); lift(sp, gen.get(p.id)); }
      if (p.kids.length) { const hi = Math.max(...p.kids.map(id => gen.get(id))); for (const id of p.kids) lift(byId.get(id), hi); }
      if (p.kids.length) lift(p, Math.min(...p.kids.map(id => gen.get(id))) - 1);
    }
  }
  const g0 = Math.min(...gen.values());
  for (const [k, v] of gen) gen.set(k, v - g0);
  const G = Math.max(...gen.values()) + 1;
  const labels = Array.from({length: G}, (_, g) => { const bs = people.filter(q => gen.get(q.id) === g && q.born != null).map(q => q.born); if (!bs.length) return ''; const lo = Math.min(...bs), hi = Math.max(...bs); return lo === hi ? String(lo) : lo + '–' + hi; });
  const LEFT = labels.some(Boolean) ? 170 : 0;
  const rows = Array.from({length: G}, () => []);
  const unitOf = new Map();
  for (const p of people) {
    if (unitOf.has(p.id)) continue;
    const s = p.spouse && byId.get(p.spouse);
    const m = s && !unitOf.has(s.id) && gen.get(s.id) === gen.get(p.id) ? [p, s] : [p];
    const u = {m, x: 0, w: m.length * CW + (m.length - 1) * CG, f: [...new Set(m.filter(q => q.parents.length).map(q => [...q.parents].sort().join()))]};
    m.forEach(q => unitOf.set(q.id, u));
    rows[gen.get(p.id)].push(u);
  }
  const off = (u, q) => u.m.length < 2 ? 0 : (u.m[0] === q ? -.5 : .5) * (CW + CG);
  const X = q => { const u = unitOf.get(q.id); return u.x + off(u, q); };
  const pc = q => q.parents.length ? avg(q.parents.map(id => X(byId.get(id)))) : null;
  // Someone who married in and sits apart from their partner's own pair (a second or third partner) stays beside that partner.
  const mate = u => { if (u.m.some(q => q.parents.length)) return null; const v = u.m.filter(q => q.spouse && unitOf.get(q.spouse) !== u).map(q => X(byId.get(q.spouse))); return v.length ? avg(v) : null; };
  const sep = (a, b) => (a.w + b.w) / 2 + (a.f.some(k => b.f.includes(k)) ? GAP : FGAP);
  function resolve(us, want) {
    const n = us.length, a = [], b = [];
    for (let i = 0; i < n; i++) a[i] = i ? Math.max(want[i], a[i - 1] + sep(us[i - 1], us[i])) : want[i];
    for (let i = n - 1; i >= 0; i--) b[i] = i < n - 1 ? Math.min(want[i], b[i + 1] - sep(us[i], us[i + 1])) : want[i];
    us.forEach((u, i) => { u.x = (a[i] + b[i]) / 2; });
  }
  const down = g => resolve(rows[g], rows[g].map(u => { const v = u.m.filter(q => q.parents.length).map(q => pc(q) - off(u, q)); return v.length ? avg(v) : mate(u) ?? u.x; }));
  const up = g => resolve(rows[g], rows[g].map(u => { const k = [...new Set(u.m.flatMap(q => q.kids))]; return k.length ? avg(k.map(id => X(byId.get(id)))) : u.x; }));

  rows.forEach(row => { let run = 0; row.forEach(u => { u.x = run + u.w / 2; run += u.w + FGAP; }); });
  const parX = u => { const v = u.m.filter(q => q.parents.length).map(pc); return v.length ? avg(v) : mate(u); };
  const kidX = u => { const k = [...new Set(u.m.flatMap(q => q.kids))]; return k.length ? avg(k.map(id => X(byId.get(id)))) : null; };
  function order(row, keyOf) {
    row.forEach(u => { const k = keyOf(u); u.key = k == null ? u.x : k; u.by = Math.min(...u.m.map(q => q.born ?? 9999)); });
    row.sort((a, b) => a.key - b.key || a.by - b.by);
    row.forEach((u, i) => {
      if (u.m.length < 2) return;
      const [a, b] = u.m, pa = pc(a), pb = pc(b);
      if (pa != null && pb != null) { if (pa > pb) u.m.reverse(); return; }
      if (pa == null && pb == null) return;
      const bl = pa != null ? a : b, inl = bl === a ? b : a;
      const sib = q => q !== bl && q.parents.some(id => bl.parents.includes(id));
      let L = 0, R = 0;
      row.forEach((v, j) => { if (j !== i && v.m.some(sib)) { if (j < i) L++; else R++; } });
      u.m = (R > L || (R === L && i < row.length / 2)) ? [inl, bl] : [bl, inl];
    });
    // A second or third partner goes right beside the person they were with, on that person's side of their pair.
    const mates = new Map();
    for (const u of row) {
      if (mate(u) == null) continue;
      const q = u.m.find(q => q.spouse && unitOf.get(q.spouse) !== u), t = unitOf.get(q.spouse);
      if (!row.includes(t)) continue;
      if (!mates.has(t)) mates.set(t, {left: t.m.length > 1 && t.m[0].id === q.spouse, us: []});
      mates.get(t).us.push(u);
    }
    for (const [t, {left, us}] of mates) {
      us.forEach(u => { row.splice(row.indexOf(u), 1); u.key = t.key; });
      const j = row.indexOf(t);
      row.splice(left ? j : j + 1, 0, ...us);
    }
    resolve(row, row.map(u => u.key));
  }
  for (let pass = 0; pass < 6; pass++) {
    for (let g = 1; g < G; g++) order(rows[g], parX);
    for (let g = G - 2; g >= 0; g--) order(rows[g], kidX);
  }
  for (let it = 0; it < 8; it++) { for (let g = G - 2; g >= 0; g--) up(g); for (let g = 1; g < G; g++) down(g); }

  const P = new Map();
  let minX = Infinity, maxX = -Infinity;
  for (const q of people) { const x = X(q); minX = Math.min(minX, x); maxX = Math.max(maxX, x); }
  const shift = PAD + LEFT + CW / 2 - minX;
  for (const q of people) P.set(q.id, {x: Math.round(X(q) + shift), y: PAD + gen.get(q.id) * ROW});
  const WW = Math.round(maxX - minX + CW + LEFT + PAD * 2), WH = PAD * 2 + (G - 1) * ROW + CH;

  /* ---------- draw the tree ---------- */
  const stage = $('#stage'), world = $('#world'), lines = $('#lines');
  let s = '';
  for (let g = 0; g < G; g++) {
    const top = PAD + g * ROW;
    s += `<rect class="band" x="${PAD / 2}" y="${top - 26}" width="${WW - PAD}" height="${CH + 52}" rx="30"/>`;
    if (labels[g]) s += `<text class="g1" x="${PAD / 2 + 26}" y="${top + CH / 2 - 8}">Born</text><text class="g2" x="${PAD / 2 + 26}" y="${top + CH / 2 + 20}">${labels[g]}</text>`;
  }
  for (const c of people) {
    if (!c.parents.length) continue;
    const ps = c.parents.map(id => byId.get(id)), pp = ps.map(q => P.get(q.id)), cp = P.get(c.id);
    const together = ps.length === 2 && ps[0].spouse === ps[1].id;
    const x1 = Math.round(avg(pp.map(v => v.x))), top = Math.max(...pp.map(v => v.y));
    const y0 = together ? top + PY : top + CH, y1 = top + CH + 20, ym = Math.round((y1 + cp.y) / 2);
    s += `<path class="ln" d="M${x1},${y0}V${y1}C${x1},${ym} ${cp.x},${ym} ${cp.x},${cp.y - 4}"/>`;
  }
  for (const row of rows) for (const u of row) if (u.m.length === 2) {
    const a = P.get(u.m[0].id), b = P.get(u.m[1].id), y = a.y + PY;
    s += `<path class="cl" d="M${a.x + 58},${y}H${b.x - 58}"/><circle class="un" cx="${(a.x + b.x) / 2}" cy="${y}" r="7"/>`;
  }
  lines.setAttribute('width', WW); lines.setAttribute('height', WH); lines.setAttribute('viewBox', `0 0 ${WW} ${WH}`);
  lines.innerHTML = s;
  world.style.width = WW + 'px'; world.style.height = WH + 'px';
  world.insertAdjacentHTML('beforeend', people.map(q => { const {x, y} = P.get(q.id);
    return `<button class="card" data-id="${esc(q.id)}" style="left:${x - CW / 2}px;top:${y}px" aria-label="${esc(q.name + (yrs(q) ? ', ' + yrs(q) : ''))}"><span class="ph">${face(q)}</span><span class="nm">${esc(q.name)}</span><span class="yr">${esc(yrs(q, true))}</span></button>`; }).join(''));
  $('#meta').textContent = `${G} generations, ${people.length} people`;
  $('#names').innerHTML = people.map(q => `<option value="${esc(q.name)}"></option>`).join('');

  /* ---------- zoom and move ---------- */
  const KMAX = 3, M = 90;
  const view = {x: 0, y: 0, k: 1};
  const panel = $('#panel'), pct = $('#pct'), hint = $('#hint');
  let sr = stage.getBoundingClientRect(), raf = 0, sel = null;
  const isOpen = () => panel.classList.contains('open');
  const visW = () => isOpen() && wideMQ.matches ? Math.max(200, sr.width - panel.offsetWidth) : sr.width;
  const visH = () => isOpen() && !wideMQ.matches ? clamp(innerHeight - panel.offsetHeight - sr.top, 100, sr.height) : sr.height;
  // Smallest zoom: 15%, or less when a big tree needs it to fit whole on the screen.
  const kmin = () => Math.min(.15, (visW() - 48) / WW, (visH() - 48) / WH);
  function apply() {
    view.k = clamp(view.k, kmin(), KMAX);
    view.x = clamp(view.x, M - WW * view.k, sr.width - M);
    view.y = clamp(view.y, M - WH * view.k, sr.height - M);
    world.style.transform = `translate(${view.x}px,${view.y}px) scale(${view.k})`;
    const g = 26 * view.k * (view.k < .5 ? 2 : 1);
    stage.style.backgroundSize = `${g}px ${g}px`;
    stage.style.backgroundPosition = `${view.x}px ${view.y}px`;
    pct.textContent = Math.round(view.k * 100) + '%';
  }
  const zoomAt = (v, px, py, nk) => { nk = clamp(nk, kmin(), KMAX); return {k: nk, x: px - (px - v.x) * nk / v.k, y: py - (py - v.y) * nk / v.k}; };
  function fitView(minK = 0) {
    const w = visW(), h = visH();
    const k = clamp(Math.max(Math.min((w - 48) / WW, (h - 48) / WH), minK), kmin(), 1.25);
    return {k, x: (w - WW * k) / 2, y: WH * k + 32 > h ? 16 : (h - WH * k) / 2};
  }
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  function animateTo(t, ms = 480) {
    stop();
    if (reduce) { Object.assign(view, t); apply(); return; }
    const s0 = {...view}, cx = sr.width / 2, cy = sr.height / 2, t0 = performance.now();
    const a = {x: (cx - s0.x) / s0.k, y: (cy - s0.y) / s0.k}, b = {x: (cx - t.x) / t.k, y: (cy - t.y) / t.k};
    const step = now => {
      const p = Math.min(1, (now - t0) / ms), e = 1 - (1 - p) ** 3, k = s0.k * (t.k / s0.k) ** e;
      view.k = k; view.x = cx - (a.x + (b.x - a.x) * e) * k; view.y = cy - (a.y + (b.y - a.y) * e) * k;
      apply();
      raf = p < 1 ? requestAnimationFrame(step) : 0;
    };
    raf = requestAnimationFrame(step);
  }
  const zoomBy = f => animateTo(zoomAt(view, visW() / 2, visH() / 2, view.k * f), 260);
  const hintOff = () => hint.classList.add('off');
  function flyTo(id) {
    const c = P.get(id), w = visW(), h = visH();
    const k = wideMQ.matches ? clamp(Math.max(view.k, .9), .9, 1.6) : clamp((h - 24) / (CH + 30), .4, .85);
    animateTo({k, x: w / 2 - c.x * k, y: h / 2 - (c.y + CH / 2) * k});
  }

  const pts = new Map();
  let moved = false, start = null, lastPtr = 0;
  stage.addEventListener('pointerdown', e => {
    lastPtr = performance.now();
    if (e.target.closest('.ui') || (e.pointerType === 'mouse' && e.button !== 0)) return;
    if (e.pointerType === 'mouse') pts.clear();
    stop(); hintOff();
    pts.set(e.pointerId, {x: e.clientX, y: e.clientY});
    if (pts.size === 1) { moved = false; start = {x: e.clientX, y: e.clientY}; }
  });
  stage.addEventListener('pointermove', e => {
    const p = pts.get(e.pointerId);
    if (!p) return;
    if (pts.size === 1) {
      if (!moved && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 6) { moved = true; try { stage.setPointerCapture(e.pointerId); } catch {} stage.classList.add('grab'); }
      if (moved) { view.x += e.clientX - p.x; view.y += e.clientY - p.y; apply(); }
    } else if (pts.size === 2) {
      const [a0, b0] = [...pts.values()].map(v => ({...v}));
      p.x = e.clientX; p.y = e.clientY;
      const [a1, b1] = [...pts.values()];
      const d0 = Math.hypot(a0.x - b0.x, a0.y - b0.y) || 1, d1 = Math.hypot(a1.x - b1.x, a1.y - b1.y) || 1;
      const m0x = (a0.x + b0.x) / 2 - sr.left, m0y = (a0.y + b0.y) / 2 - sr.top, m1x = (a1.x + b1.x) / 2 - sr.left, m1y = (a1.y + b1.y) / 2 - sr.top;
      const nk = clamp(view.k * d1 / d0, kmin(), KMAX), wx = (m0x - view.x) / view.k, wy = (m0y - view.y) / view.k;
      view.k = nk; view.x = m1x - wx * nk; view.y = m1y - wy * nk; moved = true; apply();
    }
    p.x = e.clientX; p.y = e.clientY;
  });
  const endPtr = e => { pts.delete(e.pointerId); if (!pts.size) stage.classList.remove('grab'); };
  addEventListener('pointerup', endPtr);
  addEventListener('pointercancel', endPtr);
  stage.addEventListener('wheel', e => {
    if (e.target.closest('.ui')) return;
    e.preventDefault(); stop(); hintOff();
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? sr.height : 1;
    if (!e.ctrlKey && Math.abs(e.deltaX) > Math.abs(e.deltaY)) { view.x -= e.deltaX * unit; apply(); return; }
    const d = clamp(e.deltaY * unit, -150, 150);
    Object.assign(view, zoomAt(view, e.clientX - sr.left, e.clientY - sr.top, view.k * Math.exp(-d * (e.ctrlKey ? .012 : .0024))));
    apply();
  }, {passive: false});
  stage.addEventListener('dblclick', e => {
    if (e.target.closest('.card,.ui')) return;
    animateTo(zoomAt(view, e.clientX - sr.left, e.clientY - sr.top, view.k * 1.8), 320);
  });
  world.addEventListener('click', e => {
    const c = e.target.closest('.card');
    if (!c || (moved && e.detail !== 0)) return;
    open(c.dataset.id);
  });
  world.addEventListener('focusin', e => {
    const c = e.target.closest('.card');
    if (!c || performance.now() - lastPtr < 500) return;
    const p = P.get(c.dataset.id), w = visW(), h = visH(), px = view.x + p.x * view.k, py = view.y + (p.y + CH / 2) * view.k;
    if (px < 60 || px > w - 60 || py < 60 || py > h - 60) animateTo({k: view.k, x: w / 2 - p.x * view.k, y: h / 2 - (p.y + CH / 2) * view.k}, 300);
  });
  $('#zin').addEventListener('click', () => { hintOff(); zoomBy(1.35); });
  $('#zout').addEventListener('click', () => { hintOff(); zoomBy(1 / 1.35); });
  $('#fit').addEventListener('click', () => animateTo(fitView()));
  const sro = new ResizeObserver(() => { sr = stage.getBoundingClientRect(); apply(); });
  sro.observe(stage);

  /* ---------- hide or show the title bar ---------- */
  const hideBtn = $('#hide'), showBtn = $('#showhead');
  function setHead(off, focus) {
    const same = f => Math.abs(view.k - f.k) < .002 && Math.abs(view.x - f.x) < 2 && Math.abs(view.y - f.y) < 2;
    const minK = [0, .45].find(m => same(fitView(m)));
    document.body.classList.toggle('head-off', off);
    try { localStorage.setItem('ftHead', off ? 'off' : 'on'); } catch {}
    sr = stage.getBoundingClientRect();
    // Whole tree on screen: fit it again to the new size. Otherwise the tree moves with the edge of the screen.
    if (minK !== undefined) animateTo(fitView(minK), 320); else apply();
    if (focus) (off ? showBtn : hideBtn).focus();
  }
  hideBtn.addEventListener('click', e => setHead(true, e.detail === 0));
  showBtn.addEventListener('click', e => setHead(false, e.detail === 0));

  /* ---------- person panel and photo carousel ---------- */
  const track = $('#track'), dotsEl = $('#dots'), count = $('#count'), prev = $('#prev'), next = $('#next'), rel = $('#rel');
  let idx = 0;
  function sync() {
    const n = track.children.length;
    count.textContent = `Photo ${idx + 1} of ${n}`;
    count.hidden = !track.querySelector('img:not(.avatar)');
    prev.disabled = idx <= 0; next.disabled = idx >= n - 1;
    [...dotsEl.children].forEach((d, i) => d.setAttribute('aria-current', i === idx ? 'true' : 'false'));
  }
  function go(i) {
    idx = clamp(i, 0, track.children.length - 1);
    track.scrollTo({left: idx * track.clientWidth, behavior: reduce ? 'auto' : 'smooth'});
    sync();
  }
  track.addEventListener('scroll', () => { const i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth)); if (i !== idx) { idx = i; sync(); } }, {passive: true});
  const tro = new ResizeObserver(() => { track.scrollLeft = idx * track.clientWidth; });
  tro.observe(track);
  prev.addEventListener('click', () => go(idx - 1));
  next.addEventListener('click', () => go(idx + 1));
  dotsEl.addEventListener('click', e => { const d = e.target.closest('button'); if (d) go(+d.dataset.i); });
  rel.addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) open(c.dataset.id); });
  $('#close').addEventListener('click', () => close());

  function renderPanel(p) {
    $('#pname').textContent = p.name;
    $('#pyrs').textContent = yrs(p);
    const note = $('#pnote'); note.textContent = p.note || ''; note.hidden = !p.note;
    track.innerHTML = p.pics.length ? p.pics.map(ph => `<figure class="slide"><img src="${esc(ph.src)}" alt="${esc(ph.caption || p.name)}" draggable="false"><figcaption>${esc(ph.caption)}</figcaption></figure>`).join('')
      : `<figure class="slide"><img class="avatar" src="${esc(avatar(p))}" alt="" draggable="false"><figcaption>No photos yet</figcaption></figure>`;
    dotsEl.innerHTML = p.pics.length > 1 ? p.pics.map((_, i) => `<button data-i="${i}" aria-label="Photo ${i + 1}"></button>`).join('') : '';
    track.scrollLeft = 0; idx = 0; sync();
    const sibs = people.filter(q => q !== p && q.parents.some(id => p.parents.includes(id)));
    const groups = [['Parents', p.parents.map(id => byId.get(id))], ['Partner', p.spouse ? [byId.get(p.spouse)] : []], ['Brothers and sisters', sibs], ['Children', p.kids.map(id => byId.get(id))]];
    rel.innerHTML = groups.filter(g => g[1].length).map(([t, list]) => `<h3>${t}</h3><div class="chips">${list.map(q => `<button class="chip" data-id="${esc(q.id)}">${face(q)}<span>${esc(q.name)}</span></button>`).join('')}</div>`).join('');
  }
  const cardOf = id => world.querySelector(`.card[data-id="${CSS.escape(id)}"]`);
  function open(id) {
    const p = byId.get(id);
    if (!p) return;
    world.querySelector('.card.on')?.classList.remove('on');
    cardOf(id)?.classList.add('on');
    sel = id;
    renderPanel(p);
    panel.inert = false; panel.classList.add('open'); document.body.classList.add('has-panel');
    panel.scrollTop = 0;
    sr = stage.getBoundingClientRect();
    flyTo(id);
    try { history.replaceState(null, '', '#' + id); } catch {}
  }
  function close() {
    if (!sel) return;
    const id = sel; sel = null;
    panel.classList.remove('open'); panel.inert = true; document.body.classList.remove('has-panel');
    world.querySelector('.card.on')?.classList.remove('on');
    try { history.replaceState(null, '', location.pathname + location.search); } catch {}
    cardOf(id)?.focus({preventScroll: true});
  }
  addEventListener('hashchange', () => { const id = decodeURIComponent(location.hash.slice(1)); if (byId.has(id) && id !== sel) open(id); else if (!id) close(); });

  /* ---------- keyboard and search ---------- */
  addEventListener('keydown', e => {
    if (e.target.matches?.('input,textarea')) { if (e.key === 'Escape') e.target.blur(); return; }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'Escape' && isOpen()) close();
    else if (isOpen() && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) go(idx + (e.key === 'ArrowRight' ? 1 : -1));
    else if (e.key === '+' || e.key === '=') zoomBy(1.35);
    else if (e.key === '-' || e.key === '_') zoomBy(1 / 1.35);
    else if (e.key === '0') animateTo(fitView());
    else if (e.key === 'h' || e.key === 'H') setHead(!document.body.classList.contains('head-off'));
    else if (e.key.startsWith('Arrow')) { stop(); const d = 90; view.x += e.key === 'ArrowLeft' ? d : e.key === 'ArrowRight' ? -d : 0; view.y += e.key === 'ArrowUp' ? d : e.key === 'ArrowDown' ? -d : 0; apply(); }
    else return;
    e.preventDefault();
  });
  const q = $('#q');
  function find() {
    const v = q.value.trim().toLowerCase();
    if (!v) return;
    const p = people.find(x => x.name.toLowerCase() === v) || people.find(x => x.name.toLowerCase().includes(v));
    if (p) { if (p.id !== sel) open(p.id); q.blur(); }
    else { q.parentElement.classList.add('miss'); setTimeout(() => q.parentElement.classList.remove('miss'), 900); }
  }
  q.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); find(); } });
  q.addEventListener('change', () => { if (people.some(x => x.name === q.value)) find(); });

  /* ---------- start ---------- */
  Object.assign(view, fitView(sr.width < 700 ? .45 : 0));
  apply();
  const startId = decodeURIComponent(location.hash.slice(1));
  if (byId.has(startId)) open(startId);
})();
