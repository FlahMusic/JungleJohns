// ===== antics: comic-book emote blips over heads, food people throw at each other, and little scenes acted out in the
// store (people walk in, yell, throw stuff, fall over, run off). story steps and side gigs use scenes instead of a text box.

// ---------- emotes: a pixel blip over someone's head ----------
const EMO_PAL = { R: '#e2342a', r: '#a82020', B: '#4aa8ff', b: '#1c5ab8', W: '#ffffff', w: '#d8dde6', Y: '#ffd84a', y: '#d8a020', O: '#ff9a1a', G: '#7ad04a', g: '#3a8a2a', K: '#2a1d22', N: '#7a4a22', n: '#a8703a', P: '#c890ff', p: '#ff9ad0', S: '#c6ccd4', s: '#8a8f98' };
const EMO_ART = {
  anger: ['.RR...RR.', 'RRr...rRR', '.R.....R.', '.........', '.........', '.R.....R.', 'RRr...rRR', '.RR...RR.'],
  sweat: ['..B..', '..B..', '.BBB.', '.BWB.', 'BBWBB', 'BBBBB', 'bBBBb', '.bbb.'],
  shock: ['RR.RR', 'RR.RR', 'RR.RR', 'RR.RR', 'RR.RR', '.....', 'RR.RR', 'RR.RR'],
  q: ['.YYY.', 'YY.YY', '...YY', '..YY.', '..Y..', '.....', '..Y..', '..Y..'],
  heart: ['.pp.pp.', 'pWRRRRR', 'RRRRRRR', 'RRRRRRR', '.RRRRR.', '..RRR..', '...R...'],
  skull: ['.WWWWW.', 'WWWWWWW', 'WKKWKKW', 'WKKWKKW', 'WWWKWWW', '.WWWWW.', '.W.W.W.'],
  zzz: ['....WWW', '.....W.', '....WWW', 'WWWW...', '..W....', '.W.....', 'WWWW...'],
  bulb: ['.YYY.', 'YYWYY', 'YWYYY', 'YYYYY', '.YYY.', '.sss.', '.SSS.', '..s..'],
  note: ['..KKK', '..K.K', '..K.K', '..K..', 'KKK..', 'KKK..'],
  cash: ['..G..', '.GGG.', 'G.G..', '.GGG.', '..G.G', '.GGG.', '..G..'],
  dots: ['.......', '.......', 'W.W.W..', '.......'],
  tears: ['B.....B', 'B.....B', 'BB...BB', '.B...B.', '.B...B.', '.b...b.'],
  fire: ['...O...', '..OYO..', '.OYYO..', '.OYWYO.', 'OYYWYYO', 'ORYYYRO', '.RRRRR.'],
  eyes: ['WWW.WWW', 'WKW.WKW', 'WWW.WWW'],
  poop: ['...N...', '..NnN..', '.NNNNN.', 'NnNNNnN', 'NNNNNNN'],
  cloud: ['..www..', '.wwwww.', 'wwwwwww', '.wwwww.', '.B.B.B.', 'B.B.B..'],
};
function emoteSprite(kind) {
  if (kind === 'swear' || kind === 'lol' || kind === 'wtf') { const txt = { swear: '#$%!', lol: 'LOL', wtf: 'WTF' }[kind], w = pxTextW(txt) + 6;
    return spr('emo_' + kind, w, 11, g => { P(g, 0, 1, w, 9, kind === 'swear' ? '#ffd84a' : '#ffffff'); P(g, 1, 0, w - 2, 11, kind === 'swear' ? '#ffd84a' : '#ffffff'); for (const [x, y] of [[0, 0], [w - 1, 0], [0, 10], [w - 1, 10]]) P(g, x, y, 1, 1, '#e2342a'); pxText(g, txt, 3, 3, kind === 'swear' ? '#a82020' : '#2a1d22'); }, true); }
  const rows = EMO_ART[kind]; if (!rows) return null;
  return spr('emo_' + kind, rows[0].length, rows.length, g => rows.forEach((r, y) => [...r].forEach((ch, x) => { if (EMO_PAL[ch]) P(g, x, y, 1, 1, EMO_PAL[ch]); })), true);
}
// emote(someone, 'anger'): kinds above + 'swear' 'lol' 'wtf' + 'dizzy' (stars circling) 'steam' 'stink' 'puke' (particles)
function emote(e, kind, t = 1.8) { if (!e) return; RT.emotes = (RT.emotes || []).filter(m => m.e !== e); RT.emotes.push({ e, kind, t, t0: t }); }
function posOf(e) { if (e === PL) return [PL.x, PL.y]; if (Array.isArray(e)) return e; if (e.o) return [e.o.x * T + 8, e.o.y * T + 12]; if (e.type === 'staff') return [e.x * T + 8, e.y * T + 12 - (e.cook ? 11 : 0)]; return [e.x, e.y]; }
function headY(e) { return e === PL ? 30 : 26; }
function alive(e) { return e === PL || Array.isArray(e) || RT.custs.includes(e) || (RT.snpcs || []).includes(e) || RT.staff.includes(e) || (e && e.type === 'staff'); }
function drawEmotes() {
  const g = R.g, SC = R.SC;
  for (const m of RT.emotes || []) {
    if (!alive(m.e)) continue; const [x, y] = posOf(m.e); if (!onScreen(x, y)) continue; const hy = y - headY(m.e) - (m.e.z || 0), age = m.t0 - m.t;
    if (m.kind === 'dizzy') { for (let i = 0; i < 3; i++) { const a = R.t * 7 + i * 2.1, px = x + Math.cos(a) * 7, py = hy + 2 + Math.sin(a) * 2.5; g.fillStyle = '#2a1d22'; g.fillRect(sx(px) - SC, sy(py) - SC, 3 * SC, 3 * SC); g.fillStyle = '#ffd84a'; g.fillRect(sx(px) - SC + SC * 0, sy(py) - SC + SC * 0, 2 * SC, 2 * SC); } continue; }
    if (['steam', 'stink', 'puke'].includes(m.kind)) continue; // particles, made in updateAntics
    const s = emoteSprite(m.kind); if (!s) continue; const pop = age < 0.12 ? 1.5 - age * 4 : 1, bob = Math.round(Math.sin(R.t * 8) * 0.8);
    const w = s.width * SC * pop, h = s.height * SC * pop, cx = sx(x + 11), cy = sy(hy + 3 + bob); // beside the head, clear of speech bubbles
    g.drawImage(s, Math.round(cx - w / 2), Math.round(cy - h / 2), Math.round(w), Math.round(h));
  }
  for (const p of RT.projs || []) drawProj(p);
  if (PL.bubble) drawBubble(sx(PL.x), sy(PL.y - 44), PL.bubble);
}

// ---------- things people throw ----------
// item: [main colour, detail colour, spill it leaves (or null)]
const THROWN = { tomato: ['#e2342a', '#2e9a4a', 'salsa'], pie: ['#f6f0e0', '#d89a4a', 'froyo'], egg: ['#fff8ea', '#f2c230', 'milk'], fish: ['#8ab0c8', '#4a6a8a', 'water'], melon: ['#3a9a3e', '#e2342a', 'salsa'],
  shoe: ['#5a3a22', '#f6f6f2', null], baguette: ['#d89a4a', '#a8641a', null], cheese: ['#f2c230', '#d8a020', null], can: ['#c6ccd4', '#e2342a', 'soda'], hotdog: ['#e8b070', '#c8302a', 'salsa'],
  chicken: ['#c87a3a', '#f2d8a0', null], durian: ['#a8a030', '#6a6a20', 'pickle'], drink: ['#ffffff', '#e2342a', 'soda'], cabbage: ['#8ad06a', '#4a8a3a', null], pickle: ['#6a9a2a', '#a8d060', 'pickle'],
  wine: ['#3a1a2a', '#7a2a8a', 'grape'], noodles: ['#f6f0e0', '#f2d880', 'noodles'], pizza: ['#e8a030', '#c8302a', 'pizza'], clipboard: ['#a8703a', '#ffffff', null], phone: ['#2a2a32', '#7fd4ff', null] };
const FOOD_AMMO = ['tomato', 'pie', 'egg', 'melon', 'hotdog', 'cabbage', 'pickle', 'baguette', 'fish', 'noodles', 'pizza', 'drink'];
function itemSprite(item) {
  const [a, b] = THROWN[item] || THROWN.tomato;
  return spr('thr_' + item, 9, 9, g => {
    if (item === 'baguette') { for (let i = 0; i < 7; i++) P(g, 1 + i, 7 - i, 2, 2, a); P(g, 3, 5, 1, 1, b); P(g, 5, 3, 1, 1, b); }
    else if (item === 'fish') { oval(g, 4, 4.5, 3.5, 2, a); P(g, 7, 2, 2, 5, b); P(g, 2, 4, 1, 1, '#2a1d22'); }
    else if (item === 'shoe' || item === 'phone' || item === 'clipboard') { P(g, 2, 1, 5, 7, a); P(g, 3, 2, 3, item === 'shoe' ? 2 : 4, b); if (item === 'shoe') P(g, 2, 6, 7, 2, a); }
    else if (item === 'can' || item === 'drink' || item === 'wine') { P(g, 3, 1, 4, 7, a); P(g, 3, 3, 4, 2, b); if (item === 'drink') P(g, 5, 0, 1, 2, b); if (item === 'wine') P(g, 4, 0, 2, 2, a); }
    else if (item === 'hotdog') { P(g, 1, 3, 7, 3, a); P(g, 1, 4, 7, 1, b); P(g, 2, 3, 1, 1, '#f2d23a'); P(g, 5, 4, 1, 1, '#f2d23a'); }
    else if (item === 'cheese' || item === 'pizza') { for (let i = 0; i < 6; i++) P(g, 1, 1 + i, 7 - i, 1, a); P(g, 2, 2, 1, 1, b); P(g, 4, 3, 1, 1, b); }
    else if (item === 'chicken') { oval(g, 4.5, 4.5, 3.5, 3, a); P(g, 7, 1, 2, 2, b); P(g, 0, 6, 2, 2, b); P(g, 3, 3, 2, 1, shade(a, 0.3)); }
    else if (item === 'pickle') { oval(g, 4.5, 4.5, 2, 4, a); P(g, 4, 2, 1, 1, b); P(g, 5, 5, 1, 1, b); }
    else { disc(g, 4.5, 4.5, 3.6, a); if (item === 'tomato') P(g, 3, 1, 3, 1, b); else if (item === 'melon' || item === 'cabbage') { P(g, 2, 3, 1, 3, b); P(g, 5, 2, 1, 4, b); } else if (item === 'durian') { for (const [x, y] of [[4, 0], [0, 4], [8, 4], [4, 8], [1, 1], [7, 7]]) P(g, x, y, 1, 1, b); } else if (item === 'pie') { disc(g, 4.5, 4.5, 2.2, b); } else P(g, 3, 3, 2, 1, b); }
  }, true);
}
// throw something from one person (or the boss) at another. opt: { spill: chance, hurt: true, onHit }
function throwAt(from, to, item, opt = {}) {
  if (!from || !to) return null; const [x0, y0] = posOf(from), [x1, y1] = posOf(to), d = Math.hypot(x1 - x0, y1 - y0);
  if (from !== PL && from.dir !== undefined && !from.o && from.type !== 'staff') from.dir = Math.abs(x1 - x0) > Math.abs(y1 - y0) ? (x1 > x0 ? 'right' : 'left') : (y1 > y0 ? 'down' : 'up');
  const p = { x0, y0: y0 - 14, last: [x1, y1], to, from, item: item || pick(Math.random, FOOD_AMMO), t: 0, dur: Math.max(0.32, Math.min(1, d / 210)), h: Math.min(34, 8 + d * 0.22), opt, done: false };
  RT.projs = RT.projs || []; RT.projs.push(p); sfxWhoosh(); return p;
}
function sfxWhoosh() { try { if (AU.sfxOn && AU.ctx) tone(320, 0.12, 'sawtooth', 0.04); } catch (e) { } }
function projPos(p) { const k = Math.min(1, p.t / p.dur); const [x1, y1] = p.last; return [p.x0 + (x1 - p.x0) * k, p.y0 + (y1 - 12 - p.y0) * k - Math.sin(k * Math.PI) * p.h, k]; }
function updateProjs(dt) {
  for (const p of RT.projs || []) {
    if (alive(p.to)) p.last = posOf(p.to); p.t += dt; if (p.t < p.dur) continue; p.done = true;
    const [x, y] = p.last, [c1, c2, sp] = THROWN[p.item] || THROWN.tomato;
    for (let i = 0; i < 12; i++) RT.parts.push({ x, y: y - 12, vx: (Math.random() - 0.5) * 90, vy: -Math.random() * 70, t: 0.5, c: Math.random() < 0.6 ? c1 : c2 });
    sfx('bump'); if (alive(p.to)) hitBy(p.to, p, x);
    if (sp && Math.random() < (p.opt.spill ?? 0.45)) spillAt(x, y, sp);
    p.opt.onHit && p.opt.onHit(p);
  }
  if (RT.projs) RT.projs = RT.projs.filter(p => !p.done);
}
function hitBy(e, p, x) {
  const side = Math.sign(x - p.x0) || 1;
  if (e === PL) { PL.vx += side * 70; PL.vy -= 10; floatText(PL.x, PL.y - 44, pick(Math.random, ['SPLAT', 'SPLOOSH', 'BONK', 'THWACK', 'SPLORT']), '#ff6a5a'); emote(PL, pick(Math.random, ['anger', 'swear', 'shock'])); RT.day.splats = (RT.day.splats || 0) + 1; return; }
  if (p.opt.quiet) return; emote(e, pick(Math.random, ['anger', 'shock', 'swear', 'anger'])); if (RT.custs.includes(e)) { moodHit(e, -6); e.stunT = 0.6; e.x += side * 3; }
  if ((RT.snpcs || []).includes(e) && e.state !== 'act') e.x += side * 3;
}
function spillAt(px, py, kind) {
  if (RT.spills.length >= 14) return; const tx = Math.floor(px / T), ty = Math.floor((py - 3) / T);
  const opts = [[tx, ty], [tx + 1, ty], [tx - 1, ty], [tx, ty + 1], [tx, ty - 1]].filter(([x, y]) => inb(x, y) && !W.solid[idx(x, y)] && !W.outdoor[idx(x, y)] && !RT.spills.find(s => s.x === x && s.y === y));
  if (!opts.length) return null; const [x, y] = opts[0], s = { id: RT.nextId++, x, y, kind, hp: 2 }; RT.spills.push(s); return s;
}
function drawProj(p) {
  const [x, y, k] = projPos(p), g = R.g, SC = R.SC, s = itemSprite(p.item); if (!onScreen(x, y)) return;
  const gx = p.x0 + (p.last[0] - p.x0) * k, gy = (p.y0 + 14) + (p.last[1] - p.y0 - 14) * k; g.fillStyle = 'rgba(20,12,16,0.25)'; g.fillRect(sx(gx - 3), sy(gy - 1), 6 * SC, 2 * SC);
  g.save(); g.translate(Math.round(sx(x)), Math.round(sy(y))); g.rotate(p.t * 14); g.drawImage(s, -s.width * SC / 2, -s.height * SC / 2, s.width * SC, s.height * SC); g.restore();
}

// ---------- scenes ----------
// a scene is a list of beats run in order. a beat is [cmd, ...args]; put '&' first to run it without waiting.
// who: 'boss', a story/side NPC id, a staff name ('Gus'), or a person object. scenes with lock:true freeze the boss.
//   ['spawn', id, where, {name, look, idle}]   where: 'boss' (next to you), [tx, ty], 'door', or a zone id
//   ['walk', who, where]   ['face', who, who2]   ['say', who, text, secs]   ['dlg', who, text]   ['emote', who, kind]
//   ['throw', from, to, item]   ['volley', a, b, n]   ['pelt', target, n]   ['crowd', [lines], kind]   ['wait', s]
//   ['spin', who, s]   ['fall', who, s]   ['hop', who]   ['shake', n]   ['flee', who]   ['leave', who]   ['despawn', who]
//   ['spill', who, kind]   ['puke', who]   ['money', n]   ['sfx', name]   ['toast', text]   ['fn', f]   ['elvis', s]
function act(script, done, lock = true) { RT.acts = RT.acts || []; const A = { s: script, i: 0, w: null, done, lock, t: 0, max: 9 }; RT.acts.push(A); return A; }
function acting() { return (RT.acts || []).some(a => a.lock); }
function actor(who) {
  if (!who) return null; if (typeof who === 'object') return alive(who) ? who : null; if (who === 'boss') return PL;
  const n = (RT.snpcs || []).find(n => n.id === who); if (n) return n;
  const sp = speakers().find(s => s.name === who); return sp ? sp.e : null;
}
function nameOf(who) { const e = actor(who); if (e === PL) return 'You'; if (e && e.name) return e.name; if (e && RT.custs.includes(e)) return personaName(e); if (e && e.giver) return e.giver.name; return typeof who === 'string' ? who : '???'; }
function faceOfActor(who) { const e = actor(who); if (!e || e === PL) return null; if (e.look) return { look: e.look }; return faceFor(nameOf(who)); }
function tileNear(px, py, rmin = 1, rmax = 4) { // a free floor tile a little way from a point
  const tx = Math.floor(px / T), ty = Math.floor(py / T); const c = [];
  for (let dy = -rmax; dy <= rmax; dy++) for (let dx = -rmax; dx <= rmax; dx++) { const d = Math.max(Math.abs(dx), Math.abs(dy)); if (d < rmin) continue; const x = tx + dx, y = ty + dy; if (inb(x, y) && !W.solid[idx(x, y)] && !W.outdoor[idx(x, y)]) c.push([x, y]); }
  return c.length ? pick(Math.random, c) : [tx, ty];
}
function placeOf(where, ref) {
  if (Array.isArray(where)) return where; if (where === 'door') return [Math.floor(W.spots.mainDoorIn[0]), Math.floor(W.spots.mainDoorIn[1])];
  if (where === 'boss' || where === 'near') return tileNear(PL.x, PL.y, 2, 3); if (where === 'far') return tileNear(PL.x, PL.y, 5, 7);
  const e = actor(where); if (e) { const [x, y] = posOf(e); return tileNear(x, y, 1, 1); }
  return randomZoneTile([where]) || tileNear(PL.x, PL.y, 2, 4);
}
function spawnActor(id, where, o = {}) {
  RT.snpcs = RT.snpcs || []; let n = RT.snpcs.find(n => n.id === id); const t = placeOf(where);
  const look = o.look || SNPC_LOOKS[id] || (() => { const L = randomLook(mkRng(id.length * 131 + id.charCodeAt(0) * 7), 'adult'); L.key = 'actor_' + id; return L; })();
  if (!n) { n = { id, name: o.name || SNPC_NAMES[id] || id, look, x: (t[0] + 0.5) * T, y: (t[1] + 0.7) * T, dir: 'down', frame: 0, anim: 0, path: null, pi: 0, state: 'act', timer: 3, zones: [], extra: true, idle: o.idle }; RT.snpcs.push(n); }
  else n.state = 'act';
  for (let i = 0; i < 6; i++) RT.parts.push({ x: n.x + (Math.random() - 0.5) * 10, y: n.y - 4, vx: (Math.random() - 0.5) * 30, vy: -10, t: 0.4, c: '#ffffff', dust: true });
  return n;
}
function sayE(e, text, t, kind = 'say') { if (!e) return; if (e === PL) PL.bubble = { text: say(text), t, kind }; else if (RT.custs.includes(e) || (RT.snpcs || []).includes(e)) e.bubble = { text: say(text), t, kind }; else sayStaff(e, text, t); }
function sayTime(text) { return Math.max(1.6, Math.min(4.2, 1 + text.length * 0.045)); }
function exitTile() { const d = pick(Math.random, [W.spots.mainDoorIn, W.spots.exitIn]); return [d[0], d[1]]; }
function crowdNear(x, y, r = 9 * T, n = 3) { return RT.custs.filter(c => !c.hidden && !custOutside(c) && Math.hypot(c.x - x, c.y - y) < r && c.state !== 'gone').sort(() => Math.random() - 0.5).slice(0, n); }
const CROWD_WOO = ['WORLDSTAR', 'oh SHIT', 'get him!', 'not in the cheese shop!', 'somebody film this', 'F', 'i\'m going LIVE', 'this store, man', 'do it again', 'ayy', 'lmaooo', 'my son is watching this', 'best grocery store in ohio'];
function beat(b, A) {
  const [cmd, a1, a2, a3, a4] = b, wait = s => { let t = s; return dt => (t -= dt) <= 0; };
  switch (cmd) {
    case 'spawn': spawnActor(a1, a2 || 'boss', a3 || {}); return wait(0.15);
    case 'walk': { const e = actor(a1); if (!e || e.o || e.type === 'staff' || e.kind === 'cashier') return null; const t = placeOf(a2);
      if (e === PL) { const gx = (t[0] + 0.5) * T, gy = (t[1] + 0.7) * T; return dt => { const dx = gx - PL.x, dy = gy - PL.y, d = Math.hypot(dx, dy); if (d < 2) return true; const s = Math.min(d, 70 * dt); PL.x += dx / d * s; PL.y += dy / d * s; PL.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'); PL.anim += s; return false; }; }
      e.actWalk = true; e.aspd = a3 || 48; goTo(e, t[0] + 0.5, t[1] + 0.7); return () => !e.path || e.pi >= e.path.length; }
    case 'face': { const e = actor(a1), f = actor(a2); if (!e || !f) return null; const [x0, y0] = posOf(e), [x1, y1] = posOf(f); const d = Math.abs(x1 - x0) > Math.abs(y1 - y0) ? (x1 > x0 ? 'right' : 'left') : (y1 > y0 ? 'down' : 'up'); if (e === PL) PL.dir = d; else e.dir = d; return null; }
    case 'say': { const e = actor(a1); if (!e) return null; const t = a3 || sayTime(a2); sayE(e, a2, t + 0.6, a4 || 'say'); return wait(t); }
    case 'yell': { const e = actor(a1); if (!e) return null; const t = a3 || sayTime(a2); sayE(e, a2, t + 0.6, 'mad'); if (!(RT.emotes || []).find(m => m.e === e)) emote(e, 'anger', t); return wait(t); }
    case 'dlg': showDialog(nameOf(a1), a2, null, a3 || null, null, faceOfActor(a1)); return null;
    case 'emote': emote(actor(a1), a2, a3 || 1.8); return wait(0.35);
    case 'throw': { const p = throwAt(actor(a1), actor(a2), a3, a4 || {}); return p ? () => p.done : null; }
    case 'volley': { const x = actor(a1), y = actor(a2); if (!x || !y) return null; let n = a3 || 4, cd = 0, turn = 0; const lines = a4 || [];
      return dt => { if ((cd -= dt) > 0) return false; if (n-- <= 0) return true; const [f, t] = turn++ % 2 ? [y, x] : [x, y]; if (!alive(f) || !alive(t)) return true; throwAt(f, t, pick(Math.random, FOOD_AMMO)); if (lines.length && Math.random() < 0.6) sayE(f, bagPick('volley' + lines.length, lines), 1.6, 'mad'); cd = 0.45 + Math.random() * 0.35; return false; }; }
    case 'pelt': { const tg = actor(a1); if (!tg) return null; let n = a2 || 8, cd = 0; const [tx, ty] = posOf(tg); const who = RT.custs.filter(c => !custOutside(c) && Math.hypot(c.x - tx, c.y - ty) < 12 * T);
      return dt => { if ((cd -= dt) > 0) return false; if (n-- <= 0 || !alive(tg)) return true; const f = who.length ? pick(Math.random, who) : null; if (f) { throwAt(f, tg, a3 ? pick(Math.random, a3) : pick(Math.random, FOOD_AMMO)); if (Math.random() < 0.4) sayE(f, pick(Math.random, a4 || ['BOOOO', 'get outta here!', 'EAT IT', 'loser!']), 1.5, 'mad'); } else { const [x, y] = posOf(tg); throwAt([x + (Math.random() - 0.5) * 120, y + 60], tg, pick(Math.random, FOOD_AMMO)); } cd = 0.18 + Math.random() * 0.2; return false; }; }
    case 'crowd': { const [x, y] = posOf(PL); crowdNear(x, y, 10 * T, a3 || 4).forEach((c, i) => { RT.later = RT.later || []; RT.later.push({ t: 0.2 + i * 0.35, c, text: pick(Math.random, a1 || CROWD_WOO) }); if (a2) setTimeout0(() => emote(c, a2), i * 0.35); }); return wait(0.6); }
    case 'wait': return wait(a1);
    case 'spin': { const e = actor(a1); if (!e) return null; e.spinT = a2 || 1.2; if (e === PL) PL.spinT = a2 || 1.2; emote(e, 'dizzy', (a2 || 1.2) + 0.8); return wait(a2 || 1.2); }
    case 'fall': { const e = actor(a1); if (!e) return null; e.fallT = a2 || 1.6; e.fallDir = Math.random() < 0.5 ? 1 : -1; if (RT.custs.includes(e)) e.stunT = e.fallT; sfx('bump'); for (let i = 0; i < 8; i++) RT.parts.push({ x: posOf(e)[0] + (Math.random() - 0.5) * 16, y: posOf(e)[1], vx: (Math.random() - 0.5) * 40, vy: -20, t: 0.4, c: '#d8d0c0', dust: true }); return wait(0.5); }
    case 'hop': { const e = actor(a1); if (!e) return null; e.hopT = a2 || 0.5; return wait(a2 || 0.5); }
    case 'shake': R.shake = Math.max(R.shake || 0, a1 || 4); return null;
    case 'flee': case 'leave': { const e = actor(a1); if (!e || e === PL) return null; const t = exitTile(); e.actWalk = true; e.aspd = cmd === 'flee' ? 95 : 48; e.leaving = true; goTo(e, t[0], t[1]); if (cmd === 'flee') emote(e, 'sweat', 2); return null; }
    case 'despawn': { const e = actor(a1); if (e) RT.snpcs = RT.snpcs.filter(n => n !== e); return null; }
    case 'spill': { const e = actor(a1); if (e) { const [x, y] = posOf(e); spillAt(x, y + 6, a2 || 'salsa'); } return null; }
    case 'puke': { const e = actor(a1); if (!e) return null; emote(e, 'puke', 1.4); const [x, y] = posOf(e); setTimeout0(() => spillAt(x, y + 8, 'puke'), 0.9); return wait(1.2); }
    case 'money': addMoney(a1, PL.x, PL.y - 40); RT.day.quest += a1; return null;
    case 'sfx': sfx(a1); return null;
    case 'toast': toast(a1, a2 || ''); return null;
    case 'fn': a1(A); return null;
    case 'elvis': RT.elvisT = a1 || 4; sfx('elvis'); return null;
    case 'zoom': return null;
  }
  return null;
}
function setTimeout0(f, s) { RT.timers = RT.timers || []; RT.timers.push({ f, t: s }); } // game-time timers (pause with the game)
function updateActs(dt) {
  for (const A of (RT.acts || []).slice()) {
    if (A.w) { A.t += dt; if (A.w(dt) || A.t > A.max) { A.w = null; } else continue; }
    while (A.i < A.s.length && !A.w && !RT.dialog) { let b = A.s[A.i++]; const nowait = b[0] === '&'; if (nowait) b = b.slice(1); const w = beat(b, A); if (w && !nowait) { A.w = w; A.t = 0; } }
    if (A.i >= A.s.length && !A.w && !RT.dialog) { RT.acts = RT.acts.filter(x => x !== A); A.done && A.done(); }
  }
}

// ---------- every frame: movement for actors, falls, spins, hops, emote particles, timers ----------
function updateAntics(dt) {
  updateActs(dt); updateProjs(dt);
  if (RT.timers) { for (const t of RT.timers) { t.t -= dt; if (t.t <= 0) t.f(); } RT.timers = RT.timers.filter(t => t.t > 0); }
  for (const m of RT.emotes || []) { m.t -= dt; if (!alive(m.e)) { m.t = 0; continue; } const [x, y] = posOf(m.e), hy = y - headY(m.e);
    if (m.kind === 'steam' && Math.random() < dt * 14) RT.parts.push({ x: x + (Math.random() < 0.5 ? -6 : 6), y: hy + 2, vx: (Math.random() - 0.5) * 16, vy: -30, t: 0.5, c: '#ffffff', smoke: true, conf: true });
    if (m.kind === 'stink' && Math.random() < dt * 10) RT.parts.push({ x: x + (Math.random() - 0.5) * 14, y: y - 8, vx: 0, vy: -16, t: 0.9, c: pick(Math.random, ['#9ab83a', '#7a9a2a', '#c0d060']), smoke: true, conf: true });
    if (m.kind === 'puke' && Math.random() < dt * 40) { const s = (m.e.dir === 'left' ? -1 : m.e.dir === 'right' ? 1 : 0); RT.parts.push({ x: x + s * 4, y: hy + 10, vx: s * 40 + (Math.random() - 0.5) * 20, vy: 10 + Math.random() * 20, t: 0.45, c: pick(Math.random, ['#a8c040', '#c8d860', '#8aa030']) }); } }
  RT.emotes = (RT.emotes || []).filter(m => m.t > 0);
  if (PL.bubble) { PL.bubble.t -= dt; if (PL.bubble.t <= 0) PL.bubble = null; }
  if (R.shake > 0) R.shake = Math.max(0, R.shake - dt * 10);
  const ents = (RT.snpcs || []).concat(RT.custs);
  for (const e of ents) {
    if (e.spinT > 0) { e.spinT -= dt; e.dir = ['down', 'left', 'up', 'right'][Math.floor(e.spinT * 14) % 4]; }
    if (e.fallT > 0) e.fallT -= dt; if (e.hopT > 0) { e.hopT -= dt; e.z = Math.abs(Math.sin(e.hopT * 12)) * 5; } else e.z = 0;
  }
  if (PL.fallT > 0) PL.fallT -= dt;
  for (const n of RT.snpcs || []) if (n.actWalk) { if (n.fallT > 0) continue; if (stepPath(n, dt, n.aspd || 48)) { n.actWalk = false; if (n.leaving) RT.snpcs = RT.snpcs.filter(x => x !== n); } }
  updateMischief(dt); ambientEmotes(dt);
}
// moods show up as blips now and then: fuming shoppers steam, people stuck in line sweat or nod off, eaters are in love
function ambientEmotes(dt) {
  if ((RT.ambEmoT = (RT.ambEmoT || 0) - dt) > 0) return; RT.ambEmoT = 0.8;
  const c = pick(Math.random, RT.custs.filter(c => onScreen(c.x, c.y) && !(RT.emotes || []).some(m => m.e === c))); if (!c) return;
  if (c.mood < 22 && Math.random() < 0.5) emote(c, pick(Math.random, ['steam', 'anger', 'swear', 'cloud']), 2.2);
  else if (c.lane && Math.random() < 0.35) emote(c, pick(Math.random, ['zzz', 'sweat', 'skull', 'dots']), 2);
  else if (c.state === 'eat' && Math.random() < 0.4) emote(c, pick(Math.random, ['heart', 'note', 'fire']), 2);
  else if (c.mood > 85 && Math.random() < 0.2) emote(c, pick(Math.random, ['heart', 'note', 'cash']), 1.8);
}

// ---------- the boss can throw stuff too (F). it costs you, and people throw back ----------
const BOSS_AMMO = ['tomato', 'egg', 'pie', 'pickle', 'cabbage', 'baguette', 'fish', 'melon'];
function bossThrow() {
  if (RT.dialog || RT.menu || acting() || (RT.bossThrowT || 0) > RT.dayT) return; RT.bossThrowT = RT.dayT + 0.45;
  const dv = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[PL.dir] || [0, 1];
  let best = null, bs = 1e9; for (const e of RT.custs.concat(RT.snpcs || [], RT.staff)) { if ((e.kind === 'cashier' && !e.x) || e.hidden) continue; const [x, y] = posOf(e), dx = x - PL.x, dy = y - PL.y, d = Math.hypot(dx, dy); if (d < 8 || d > 9 * T) continue; const along = (dx * dv[0] + dy * dv[1]) / d; if (along < 0.55) continue; const sc = d * (2 - along); if (sc < bs) { bs = sc; best = e; } }
  const item = pick(Math.random, BOSS_AMMO); ST.money -= 2; RT.day.thrown = (RT.day.thrown || 0) + 1;
  if (!best) { throwAt(PL, [PL.x + dv[0] * 70, PL.y + dv[1] * 70], item, { spill: 0.7 }); return; }
  throwAt(PL, best, item, { onHit: () => reactToBoss(best) }); addRep(-0.15);
}
const HIT_BACK = ['OH YOU WANNA GO?', 'you\'re DEAD, skates', 'it\'s ON', 'eat THIS, wizard', 'i played softball in college, bitch'];
const HIT_CRY = ['why would you DO that', 'i came here to buy hummus', 'i\'m telling my therapist about this', 'this is my good shirt', 'i\'m gonna cry in the car'];
const HIT_STORM = ['i\'m leaving a ONE STAR review', 'you people are ANIMALS', 'i\'m calling the news', 'my lawyer\'s gonna love this'];
const HIT_STAFF = ['boss what the fuck', 'is this a team building thing?', 'i\'m putting this in my diary', 'i don\'t get paid enough for this', 'HR is gonna hear about— oh wait you\'re HR'];
function reactToBoss(e) {
  if (RT.staff.includes(e)) { sayStaff(e, pick(Math.random, HIT_STAFF), 3); emote(e, 'wtf'); return; }
  if ((RT.snpcs || []).includes(e)) { e.bubble = { text: say(pick(Math.random, ['OW', 'what the hell, man', 'that\'s assault', 'i\'m filing a complaint with myself'])), t: 2.4, kind: 'mad' }; return; }
  if (!e.p) makePersona(e); const r = Math.random();
  if (r < 0.45 && e.type !== 'kid') { act([['yell', e, pick(Math.random, HIT_BACK), 1.4], ['throw', e, 'boss', pick(Math.random, FOOD_AMMO)], ['&', 'crowd', CROWD_WOO, null, 2]], null, false); }
  else if (r < 0.75) { bubble(e, pick(Math.random, HIT_CRY), 3, 'mad'); emote(e, 'tears', 2.5); moodHit(e, -15); }
  else { bubble(e, pick(Math.random, HIT_STORM), 3, 'mad'); emote(e, 'steam', 2.5); moodHit(e, -40); e.list = []; e.hold = null; if (e.lane) { const l = e.lane; l.queue.splice(l.queue.indexOf(e), 1); queueMove(l); e.lane = null; } e.items = 0; leaveStore(e); }
}

// ---------- mischief: random stuff that happens in the store on its own (near you, so you see it) ----------
const FIGHT_TRASH = ['you double-dipped, you ANIMAL', 'that was MY table', 'nice haircut, did you lose a bet', 'my ex has better taste than you and she married a juggler', 'you chew like a cow on ketamine', 'go back to applebee\'s', 'i will END you', 'your kids are ugly', 'you smell like a wet dog\'s dream journal', 'eat SHIT', 'you\'ve got a face like a dropped pie', 'i fucked your fantasy football team', 'i\'ve seen better arms on a fork'];
const SLIP_LINES = ['MY SPINE', 'that\'s a LAWSUIT, buddy', 'i\'m okay! i\'m not okay!', 'i can see my nana', 'i felt that in my teeth', 'who mops this place, a raccoon?', 'i think i shit a little'];
const FART_REACT = ['oh my GOD', 'who did that', 'that came from a DEAD THING', 'i can taste it', 'i\'m gonna be sick', 'sir that is a crime', 'that\'s a biohazard', 'my eyes are WATERING'];
const FARTER = ['wasn\'t me.', 'that\'s the cheese section.', 'you\'re welcome.', 'better out than in.', '...i\'ve been holding that since dayton.', 'smell it and weep.'];
const TANTRUM = ['I WANT THE LION', 'YOU\'RE NOT MY REAL MOM', 'I HATE THIS STORE', 'CANDYYYYYY', 'I\'M GONNA LIVE HERE NOW', 'I\'LL BITE YOU'];
const PARENT_DEAD = ['this is fine.', 'i used to have dreams.', 'go ahead. live here.', 'i\'m not even mad. i\'m tired.', 'his father\'s side.'];
const SHOPLIFT = ['YOINK', 'five finger discount, baby', 'you\'ll never take me alive', 'it\'s not stealing, it\'s REDISTRIBUTION', 'tell my wife i love her', 'PARKOUR'];
function updateMischief(dt) {
  if (ST.phase !== 'day' || RT.stakeout || !isOpen() || acting() || RT.room) return;
  updateShoplifter(dt);
  if ((RT.mischiefT = (RT.mischiefT ?? 25) - dt) > 0) return; RT.mischiefT = 22 + Math.random() * 26;
  const near = RT.custs.filter(c => !custOutside(c) && onScreen(c.x, c.y) && !c.stunT && c.state !== 'run');
  const kinds = ['fight', 'slip', 'fart', 'tantrum', 'shoplift', 'drunk', 'prank', 'cartcrash'];
  for (const k of kinds.sort(() => Math.random() - 0.5)) if (mischief(k, near)) return;
}
function mischief(k, near) {
  const adults = near.filter(c => c.type !== 'kid' && c.state !== 'pay' && !c.lane);
  if (k === 'fight') { // two people near each other go at it with whatever they're holding
    const fc = DEPTS.findIndex(d => d.id === 'foodcourt'); let pair = null;
    for (const a of adults) { for (const b of adults) { if (a !== b && Math.hypot(a.x - b.x, a.y - b.y) < 7 * T) { pair = [a, b]; break; } } if (pair) break; } if (!pair) return false;
    const [a, b] = pair; a.stunT = 6; b.stunT = 6; const food = inb(Math.floor(a.x / T), Math.floor(a.y / T)) && W.zone[idx(Math.floor(a.x / T), Math.floor(a.y / T))] === fc;
    act([['yell', a, pick(Math.random, FIGHT_TRASH), 1.6], ['yell', b, pick(Math.random, FIGHT_TRASH), 1.6], ['&', 'crowd', [food ? 'FOOD FIGHT' : 'FIGHT FIGHT FIGHT', ...CROWD_WOO]], ['volley', a, b, 3 + Math.floor(Math.random() * 4), FIGHT_TRASH],
      ['fn', () => { a.stunT = 0; b.stunT = 0; const loser = Math.random() < 0.5 ? a : b; emote(loser, 'steam', 2.5); bubble(loser, pick(Math.random, ['i\'m going home', 'this isn\'t over', 'i\'m telling everybody at church']), 3, 'mad'); moodHit(loser, -30); }]], null, false);
    return true; }
  if (k === 'slip') { const s = RT.spills[0] && adults.find(c => RT.spills.some(p => Math.hypot((p.x + 0.5) * T - c.x, (p.y + 0.5) * T - c.y) < 2.5 * T)); if (!s) return false;
    act([['spin', s, 0.6], ['fall', s, 2.2], ['emote', s, 'swear', 2], ['say', s, pick(Math.random, SLIP_LINES), 2.2], ['&', 'crowd', ['LMAOOO', 'he\'s down!', 'F', 'mop your floors, wizard', 'i got it on video']]], null, false); moodHit(s, -12); return true; }
  if (k === 'fart') { const q = RT.custs.filter(c => c.lane && onScreen(c.x, c.y)); const f = q[0] && pick(Math.random, q); if (!f) return false; const others = RT.custs.filter(c => c !== f && Math.hypot(c.x - f.x, c.y - f.y) < 4 * T).slice(0, 3);
    emote(f, 'stink', 4); sfx('err'); act([['wait', 0.8], ...others.map((o, i) => [i === 1 ? 'puke' : 'emote', o, i === 1 ? undefined : pick(Math.random, ['wtf', 'shock', 'skull']), 1.6]), ...others.slice(0, 2).map(o => ['&', 'yell', o, pick(Math.random, FART_REACT), 1.8]), ['say', f, pick(Math.random, FARTER), 2]], null, false); return true; }
  if (k === 'tantrum') { const kid = near.find(c => c.type === 'kid' && c.parent && alive(c.parent)); if (!kid) return false;
    act([['fall', kid, 4], ['emote', kid, 'anger', 3], ['yell', kid, pick(Math.random, TANTRUM), 2], ['emote', kid.parent, 'sweat', 3], ['say', kid.parent, pick(Math.random, PARENT_DEAD), 2.4], ['&', 'crowd', ['somebody\'s getting a vasectomy', 'just leave him', 'mood', 'i also want the lion']]], null, false); return true; }
  if (k === 'shoplift') { if (RT.thief || ST.day < 2) return false; const t = tileNear(PL.x, PL.y, 4, 6); const id = 'thief' + RT.nextId++; const n = spawnActor(id, t, { name: pick(Math.random, ['Sticky Rick', 'Lil Pockets', 'Some Guy', 'Discount Dennis']), idle: ['...'] });
    n.look = randomLook(mkRng(RT.nextId * 7), 'adult'); n.look.hat = '#1e1e24'; n.look.style = 'beanie'; n.look.key = 'thief' + RT.nextId; n.loot = 20 + Math.floor(Math.random() * 40);
    RT.thief = { n, t: 16 }; emote(n, 'cash', 16); sayE(n, pick(Math.random, SHOPLIFT), 2.2, 'mad'); const e = exitTile(); n.actWalk = true; n.aspd = 64; n.leaving = true; goTo(n, e[0], e[1]); toast('Shoplifter! Skate into them to get the stuff back.', 'warn'); sfx('alarm'); return true; }
  if (k === 'drunk') { const d = adults.find(c => c.p && ['oblivious', 'chatty', 'tired'].includes(c.p.att)); if (!d) return false;
    act([['spin', d, 1.4], ['emote', d, 'note', 3], ['say', d, pick(Math.random, ['*hic* this wine tasting is FREE?', 'i love you guys. i love all of you. not you.', '*singing* ...i don\'t know the words... *louder*', 'who wants to see me do a cartwheel', 'i\'m not drunk i\'m just tired in a fun way']), 2.6], ['fall', d, 2], ['say', d, 'i meant to do that.', 1.6]], null, false); return true; }
  if (k === 'prank') { const inf = adults.find(c => c.p && c.p.att === 'influencer'); const vic = inf && adults.find(c => c !== inf && Math.hypot(c.x - inf.x, c.y - inf.y) < 8 * T); if (!vic) return false; inf.stunT = 5; vic.stunT = 5;
    act([['say', inf, 'yo chat, watch this', 1.4], ['throw', inf, vic, 'pie'], ['emote', inf, 'lol', 1.6], ['say', inf, 'IT\'S JUST A PRANK BRO', 1.4], ['emote', vic, 'fire', 1.6], ['yell', vic, pick(Math.random, ['a PRANK?', 'i\'ll prank your FACE', 'this is a $90 haircut']), 1.4], ['volley', vic, inf, 3], ['fn', () => { inf.stunT = 0; vic.stunT = 0; emote(inf, 'tears', 2); bubble(inf, 'chat, i\'m being attacked. like and subscribe', 3); }]], null, false); return true; }
  if (k === 'cartcrash') { const d = RT.staff.find(s => s.kind === 'carts' && s.train >= 3 && onScreen(s.x, s.y)); if (!d) return false;
    RT.carts = RT.carts || []; for (let i = 0; i < d.train; i++) RT.carts.push({ x: d.x + (Math.random() - 0.5) * 60, y: d.y + (Math.random() - 0.5) * 40 }); d.train = 0;
    act([['shake', 3], ['emote', d, 'swear', 2], ['fn', () => sayStaff(d, pick(Math.random, ['MOTHERFU— good morning shoppers', 'nobody saw that.', 'the carts have turned on me. as foretold.']), 3)], ['&', 'crowd', ['CART GUY DOWN', 'ten out of ten', 'do it again!']]], null, false); return true; }
  return false;
}
function updateShoplifter(dt) {
  const th = RT.thief; if (!th) return; th.t -= dt; const n = th.n;
  if (!RT.snpcs.includes(n) || th.t <= 0) { if (RT.snpcs.includes(n)) RT.snpcs = RT.snpcs.filter(x => x !== n); RT.thief = null; toast('The shoplifter got away. Somewhere, a guy has free beef jerky.', 'warn'); return; }
  if (Math.hypot(n.x - PL.x, n.y - PL.y) < 18) { RT.thief = null; n.actWalk = false; n.path = null; n.leaving = false; RT.emotes = RT.emotes.filter(m => m.e !== n); addMoney(n.loot, n.x, n.y - 30); RT.day.tips += n.loot;
    act([['fall', n, 2], ['emote', n, 'dizzy', 2], ['say', n, pick(Math.random, ['okay okay OKAY. take it. it\'s mostly beef sticks.', 'i was gonna pay! in my heart!', 'you skate like a demon, wizard', 'tell nobody. i have a reputation.']), 2.4], ['&', 'crowd', ['BUSTED', 'citizen\'s arrest!', 'get his ass', 'the wizard got him!']], ['leave', n]], null, false); }
}

// ---------- drawing people mid-antic: fallen over, hopping ----------
function drawFallen(e, s, x, y) { const g = R.g, SC = R.SC; g.save(); g.translate(Math.round(sx(x)), Math.round(sy(y - 3))); g.rotate((e.fallDir || 1) * Math.PI / 2); g.drawImage(s, -s.width * SC / 2, -s.height * SC, s.width * SC, s.height * SC); g.restore(); }
