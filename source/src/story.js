// ===== story: the main quest that runs across two work weeks, the Big Cheese heist, and favors =====
// a quest line is a list of chapters; a chapter is a morning huddle, steps (talk / inspect / mop / fix / goal / chase /
// inspection / stakeout / pa / goto) and gossip the workers trade while it's going on. the main line moves one chapter a
// day at most; anything unfinished carries over to tomorrow.

// ---------- the people the story brings in ----------
const SNPC_LOOKS = {
  chad: { skin: '#f2c9a0', hair: '#3a2a1a', style: 'short', shirt: '#26304e', pants: '#26304e', shoes: '#1a1a1a', pattern: 'logo', pc: '#c8282a', key: 'snpc_chad' },
  brent: { skin: '#e9b48a', hair: '#d8b050', style: 'cap', hat: '#3d6fd1', shirt: '#3d6fd1', pants: '#3a3a42', shoes: '#f4f4f4', key: 'snpc_brent' },
  pruitt: { skin: '#a86f45', hair: '#2a1a12', style: 'bun', shirt: '#f4f4f4', pants: '#4a4f58', shoes: '#2a2a2a', glasses: '#2a2a2a', tote: '#8a5a2a', key: 'snpc_pruitt' },
  moose: { skin: '#f0c49a', hair: '#8a5a2a', style: 'beanie', hat: '#2e7d3b', shirt: '#a82a2a', pattern: 'stripe', pc: '#2a2a2a', pants: '#4a6a8a', shoes: '#7a4a22', beard: true, key: 'snpc_moose' },
  hood: { skin: '#e9b48a', hair: '#1e1e24', style: 'beanie', hat: '#1e1e24', shirt: '#1e1e24', pants: '#1e1e24', shoes: '#1e1e24', key: 'snpc_hood' },
};
const SNPC_NAMES = { chad: 'Chad Sterling', brent: 'Brent', pruitt: 'Inspector Pruitt', moose: 'Moose LaRue', hood: 'The Hooded Figure' };
function storyFace(name) { const n = (RT.snpcs || []).find(n => n.name === name); if (n) return { look: n.look }; const id = Object.keys(SNPC_NAMES).find(k => SNPC_NAMES[k] === name); return id ? { look: SNPC_LOOKS[id] } : null; }

// (the story's words, the heist and the side gigs live in script.js)

// ---------- state ----------
function S() { if (!ST.story) ST.story = { ch: 0, step: 0, dayStarted: 0, done: false }; if (!ST.heist) ST.heist = { state: 'off', step: 0, day: 0 }; if (!ST.side) ST.side = {}; return ST.story; }
function mainChapter() { const s = S(); return s.done ? null : MAIN[s.ch]; }
function activeLines() { // [line id, chapter, step index] for everything running today: main, heist, side gigs
  const out = [], s = S(), h = ST.heist; const c = mainChapter(); if (c && s.dayStarted === ST.day) out.push(['main', c, s.step]);
  if (h.state === 'missing') out.push(['heist', HEIST, h.step]);
  for (const id in ST.side) if (ST.side[id].state === 'on' && SIDE[id]) out.push([id, SIDE[id], ST.side[id].step]);
  return out;
}
function curStep(line) {
  if (line === 'main') { const c = mainChapter(); return c && S().dayStarted === ST.day ? c.steps[S().step] : null; }
  if (line === 'heist') return ST.heist.state === 'missing' ? HEIST.steps[ST.heist.step] : null;
  const sd = ST.side && ST.side[line]; return sd && sd.state === 'on' && SIDE[line] ? SIDE[line].steps[sd.step] : null;
}
function storyStartDay() {
  const s = S(), h = ST.heist; RT.snpcs = []; RT.clues = []; RT.storyBits = { insp: null, chase: null }; RT.acts = []; RT.projs = []; RT.emotes = []; RT.thief = null; RT.timers = []; RT.sceneQ = [];
  if (!s.done && s.dayStarted !== ST.day) { if (s.dayStarted && s.step >= MAIN[s.ch].steps.length) { s.ch++; s.step = 0; } if (s.ch >= MAIN.length) s.done = true; else { s.dayStarted = ST.day; RT.huddle = 'main'; } }
  if (h.state === 'hint' && ST.day > h.day) { h.state = 'missing'; h.step = 0; RT.huddleHeist = true; }
  for (const id in ST.side) if (ST.side[id].state === 'offer') ST.side[id].state = 'off'; // yesterday's offers walked off
  for (const [line] of activeLines()) setupStep(line);
  offerSides();
}
// a weirdo or two shows up with a yellow ! (different ones on different days)
function offerSides() {
  const sd = ST.side, busy = Object.keys(sd).filter(k => sd[k].state === 'on').length; if (busy >= 3) return;
  const r = mkRng(ST.day * 4241 + 17), pool = Object.keys(SIDE).filter(id => (!sd[id] || sd[id].state === 'off') && ST.day >= SIDE[id].minDay && !RT.snpcs.find(n => n.id === SIDE[id].who));
  pool.sort(() => r() - 0.5);
  for (const id of pool.slice(0, 3 - busy)) { spawnSnpc(SIDE[id].who, SIDE[id].zones); const n = RT.snpcs.find(n => n.id === SIDE[id].who); if (n) { n.offer = id; sd[id] = { state: 'offer', step: 0 }; } }
}
function chapterDone(line) { if (line === 'main') return S().step >= MAIN[S().ch].steps.length; if (line === 'heist') return ST.heist.state === 'done'; return !!(ST.side[line] && ST.side[line].state === 'done'); }
function advance(line) {
  const st0 = curStep(line); if (st0 && st0.reward) { addMoney(st0.reward, PL.x, PL.y - 40); RT.day.quest += st0.reward; }
  if (line === 'main') { const s = S(); s.step++; const c = MAIN[s.ch]; if (s.step >= c.steps.length) { toast(`Chapter ${s.ch + 1} done: ${c.title}.`, 'good'); MUSIC.sting('good'); const fin = () => { s.done = true; toast('The store is yours. That\'s the story. The store keeps going, and so do the weirdos.', 'good'); };
      if (c.endingAct) act(c.endingAct, fin); else if (c.ending) playScene(c.ending, fin); else if (s.ch === MAIN.length - 1) s.done = true; } else setupStep('main'); }
  else if (line === 'heist') { const h = ST.heist; h.step++; if (h.step >= HEIST.steps.length) { h.state = 'done'; toast('Side quest done: The Big Cheese Heist.', 'good'); } else setupStep('heist'); }
  else { const sd = ST.side[line]; sd.step++; if (sd.step >= SIDE[line].steps.length) { sd.state = 'done'; toast(`Side gig done: ${SIDE[line].title}.`, 'good'); MUSIC.sting('good'); } else setupStep(line); }
  sfx('good'); saveMid();
}
// ---------- the pieces each step needs in the world ----------
function zoneSpot(zone) { // a floor tile in the zone you can stand next to (clues can't hide between shelves)
  if (zone === 'stock') { const S2 = W.stockRect; return [S2[0] + 12, S2[3] - 1]; }
  const ok = ([x, y]) => [[0, 1], [0, -1], [1, 0], [-1, 0]].some(([dx, dy]) => inb(x + dx, y + dy) && !W.solid[idx(x + dx, y + dy)] && !W.outdoor[idx(x + dx, y + dy)]);
  const c = zoneTiles(zone).filter(ok); return c.length ? pick(Math.random, c) : randomZoneTile([zone]);
}
function setupStep(line) {
  const st = curStep(line); if (!st) return;
  if (st.t === 'npc' || st.t === 'chase') { spawnSnpc(st.npc, st.zones || SIDE[line] && SIDE[line].zones || []); if (st.t === 'chase') { const n = RT.snpcs.find(n => n.id === st.npc); if (n) { n.state = 'flee'; n.actWalk = false; n.leaving = false; n.path = null; n.grace = 1.2; } } }
  if (st.t === 'inspect' && !RT.clues.find(c => c.clue === st.clue)) { let t = zoneSpot(st.zone); if (st.clue === 'note' || st.clue === 'tape') t = [47, 11]; if (t) RT.clues.push({ clue: st.clue, line, x: t[0], y: t[1] }); }
  if (st.t === 'mop') { RT.storyMop = 0; for (let i = 0; i < st.n; i++) { const t = randomZoneTile([st.zone]); if (t && !RT.spills.find(s => s.x === t[0] && s.y === t[1])) RT.spills.push({ id: RT.nextId++, x: t[0], y: t[1], kind: st.kind, hp: 2, story: line }); } }
  if (st.t === 'fix' && ST.anims[st.anim]) { ST.anims[st.anim].broken = true; ST.anims[st.anim].fix = 0; }
  if (st.t === 'inspection') RT.storyBits.insp = { t: st.secs };
  if (st.t === 'scene') { RT.sceneQ = RT.sceneQ || []; if (!RT.sceneQ.includes(line)) RT.sceneQ.push(line); }
}
function spawnSnpc(id, zones) {
  if (RT.snpcs.find(n => n.id === id)) return; const t = zones.length ? randomZoneTile(zones) : [Math.floor(PL.x / T), Math.floor(PL.y / T) + 1]; if (!t) return;
  RT.snpcs.push({ id, name: SNPC_NAMES[id], look: SNPC_LOOKS[id], x: (t[0] + 0.5) * T, y: (t[1] + 0.7) * T, dir: 'down', frame: 0, anim: 0, path: null, pi: 0, state: 'idle', timer: 3, zones });
}
// ---------- talking: story lines get first say with anyone they involve ----------
function storyTalk(name) {
  for (const [line] of activeLines()) { const st = curStep(line); if (st && st.t === 'talk' && st.who === name) { sfx('talk'); if (st.act) act(st.act, () => advance(line)); else showDialog(name, st.say, () => advance(line), st.reward ? `+${fmtMoney(st.reward)}` : null); return true; } }
  return false;
}
function talkSnpc(n) {
  sfx('talk');
  if (n.offer && SIDE[n.offer]) { const id = n.offer; n.offer = null; ST.side[id] = { state: 'on', step: 0 }; toast(`Side gig: ${SIDE[id].title}`, 'good'); } // the weirdo's yellow ! = a side gig
  for (const [line] of activeLines()) { const st = curStep(line);
    if (st && st.t === 'npc' && st.npc === n.id) { n.state = 'act'; n.path = null; if (st.act) act(st.act, () => advance(line)); else showDialog(n.name, st.say, () => { if (st.after) showDialog(n.name, st.after, () => advance(line)); else advance(line); }); return; } }
  const pool = SNPC_IDLE[n.id] || n.idle; showDialog(n.name, pool ? bagPick('snpc_' + n.id, pool) : '...');
}
// ---------- every frame ----------
function updateStory(dt) {
  if (!RT.snpcs) return; S();
  if (RT.huddle && !RT.dialog && !RT.menu && RT.dayT > 0.3) { const c = MAIN[S().ch]; RT.huddle = null; playScene([[`Chapter ${S().ch + 1}: ${c.title}`, `${weekday()} morning. the crew huddles up in the stock room before the doors open.`]].concat(c.huddle), () => { if (RT.huddleHeist) { RT.huddleHeist = false; playScene(HEIST.huddle); } }); }
  else if (RT.huddleHeist && !RT.huddle && !RT.dialog && !RT.menu && RT.dayT > 0.3 && !mainChapter()) { RT.huddleHeist = false; playScene(HEIST.huddle); }
  if (RT.sceneQ && RT.sceneQ.length && !RT.dialog && !RT.menu && !RT.huddle && !RT.huddleHeist && !acting() && RT.dayT > 0.5) { const line = RT.sceneQ.shift(), st = curStep(line); if (st && st.t === 'scene') act(st.act, () => advance(line)); }
  for (const n of RT.snpcs) updateSnpc(n, dt);
  for (const [line] of activeLines()) { const st = curStep(line); if (!st) continue;
    if ((st.t === 'npc' || st.t === 'chase') && !RT.snpcs.find(n => n.id === st.npc)) setupStep(line); // whoever the step needs is always somewhere
    if (st.t === 'goal' && earnedToday() >= dayGoal()) advance(line);
    else if (st.t === 'mop' && !RT.spills.some(s => s.story === line || (s.story === true && line === 'main'))) advance(line);
    else if (st.t === 'fix' && ST.anims[st.anim] && !ST.anims[st.anim].broken) advance(line);
    else if (st.t === 'chase') { const n = RT.snpcs.find(n => n.id === st.npc); if (n && n.grace > 0) n.grace -= dt; // a head start, so they don't get caught while still standing next to you
      if (n && n.state === 'flee' && !(n.grace > 0) && Math.hypot(n.x - PL.x, n.y - PL.y) < 18) { n.state = 'caught'; n.timer = 999; n.path = null; floatText(n.x, n.y - 30, 'GOTCHA', '#ffe14d'); emote(n, 'dizzy', 2); sfx('good');
        if (line === 'heist') { const g = W.objs.find(o => o.type === 'bigcheese'); if (g) g.hidden = false; ST.heist.cheeseBack = true; showDialog(n.name, 'fine! FINE. take your wheel. she\'s too heavy anyway. i threw out my back, my front, and something in between.', () => { RT.snpcs = RT.snpcs.filter(x => x !== n); advance(line); }); } else advance(line); } }
    else if (st.t === 'inspection') { const ins = RT.storyBits.insp; if (ins) { ins.t -= dt; const ok = !RT.spills.length && ST.cheeseTemp <= 40 && !DEPTS.some(d => d.max && deptOpen(d) && fill(d.id) < 0.15);
        if (ok && ins.t < st.secs - 20) { RT.storyBits.insp = null; advance(line); } else if (ins.t <= 0) { ins.t = 120; toast('Inspector Pruitt: "i\'ll take another lap. you have two more minutes. fix your shit."', 'warn'); } } }
    else if (st.t === 'stakeout' && RT.stakeout === 'done') { RT.stakeout = null; advance(line); }
  }
  if (RT.stakeout === 'on') updateStakeout(dt);
}
function updateSnpc(n, dt) {
  if (n.state === 'caught') { n.frame = 0; if (n.bubble) { n.bubble.t -= dt; if (n.bubble.t <= 0) n.bubble = null; } return; }
  if (n.state === 'act') { if (!n.actWalk) n.frame = 0; if (n.bubble) { n.bubble.t -= dt; if (n.bubble.t <= 0) n.bubble = null; } return; } // a scene moves them
  if (n.state === 'flee') { // run from the boss toward a far tile, re-pick when close or arrived
    const sp = (PL.walk ? 50 : maxSpeed()) * 0.82; if (!n.path || n.pi >= n.path.length || (n.repick = (n.repick || 0) - dt) <= 0) { n.repick = 2.5; let best = null, bd = -1; for (let k = 0; k < 14; k++) { const zs = DEPTS.filter(d => d.max && deptOpen(d)).map(d => d.id), t = randomZoneTile([pick(Math.random, zs)]); if (!t) continue; const d = Math.hypot(t[0] * T - PL.x, t[1] * T - PL.y); if (d > bd) { bd = d; best = t; } } if (best) goTo(n, best[0] + 0.5, best[1] + 0.7); }
    stepPath(n, dt, sp); if (Math.random() < dt * 0.6) bubble(n, pick(Math.random, ['nope!', 'can\'t catch me!', 'NOT TODAY', 'excuse me! sorry! excuse me!', 'oh fuck oh fuck', 'MY LEGS', 'i do parkour!', 'tell my mom i love her']), 1.2); if (n.bubble) { n.bubble.t -= dt; if (n.bubble.t <= 0) n.bubble = null; } return; }
  if (n.bubble) { n.bubble.t -= dt; if (n.bubble.t <= 0) n.bubble = null; }
  if (n.state === 'walk') { if (stepPath(n, dt, 40)) { n.state = 'idle'; n.timer = 3 + Math.random() * 4; } return; }
  n.timer -= dt; n.frame = 0; if (n.timer > 0) return; if (n.zones.length) { const t = randomZoneTile(n.zones); if (t) { n.state = 'walk'; goTo(n, t[0] + 0.5, t[1] + 0.7); } } else n.timer = 5;
}
function snpcNear(px, py, r) { let best = null, bd = r; for (const n of RT.snpcs || []) { const d = Math.hypot(n.x - px, n.y - 4 - py); if (d < bd) { bd = d; best = n; } } return best; }
function clueAt(tx, ty) { return (RT.clues || []).find(c => c.x === tx && c.y === ty) || null; }
function inspectClue(c) {
  RT.clues = RT.clues.filter(x => x !== c); const st = curStep(c.line); sparkle(c.x * T + 8, c.y * T + 8);
  if (st && st.t === 'inspect' && st.clue === c.clue) { if (st.act) act(st.act, () => advance(c.line)); else showDialog('Clue', st.say, () => advance(c.line)); } else showDialog('Clue', 'nothing new here.');
}
function playScene(lines, done) { const go = i => { if (i >= lines.length) return done && done(); const [who, text] = lines[i]; showDialog(who, text, () => go(i + 1)); }; go(0); }

// ---------- the stakeout: after closing on chapter 8, the store goes dark and someone shows up ----------
function stakeoutStep() { const st = curStep('main'); return st && st.t === 'stakeout'; }
function startStakeout() {
  RT.stakeout = 'on'; RT.stakeT = 40; ST.minute = 23 * 60; RT.custs = []; const S2 = W.stockRect; PL.x = (S2[0] + 8.5) * T; PL.y = (S2[3] + 3.7) * T; PL.dir = 'down';
  RT.snpcs = RT.snpcs.filter(n => n.id !== 'hood'); spawnSnpc('hood', ['cheese']); const h = RT.snpcs.find(n => n.id === 'hood'); if (h) h.state = 'idle';
  act([['dlg', 'Dolores', '(whispering) okay. lights off. he\'s gonna go for the big cheese. when you see him, GO. and don\'t trip on the chickens.'], ['dlg', 'Gus', '(whispering) if he touches her i\'m screaming. i\'m already kind of screaming. on the inside. like always.'],
    ['spawn', 'hankoff', 'near'], ['emote', 'boss', 'shock', 1.2], ['say', 'hankoff', '...melons.', 1.6], ['walk', 'hankoff', 'far'], ['despawn', 'hankoff'], ['dlg', 'Dolores', '(whispering) that was just hank. ignore hank. hank is a weather pattern.']]);
}
function updateStakeout(dt) {
  RT.stakeT -= dt; const h = RT.snpcs.find(n => n.id === 'hood');
  if (h && h.state !== 'flee' && Math.hypot(h.x - PL.x, h.y - PL.y) < 6 * T) { h.state = 'flee'; bubble(h, '!!!', 1.5); }
  if (h && h.state === 'flee' && Math.hypot(h.x - PL.x, h.y - PL.y) < 18) { RT.snpcs = RT.snpcs.filter(n => n !== h); RT.stakeout = 'over'; showDialog('The Hooded Figure', '(he wriggles out of his hoodie like a greased-up eel and bolts out the exit. you\'re holding the hoodie. it\'s warm. ew.)', () => { RT.stakeout = 'done'; }); return; }
  if (RT.stakeT <= 0) { RT.snpcs = RT.snpcs.filter(n => n !== h); RT.stakeout = 'over'; showDialog('Dolores', 'he\'s out the exit! slippery little bastard. but look, he dropped something by the cheese.', () => { RT.stakeout = 'done'; }); }
}

// ---------- favors: a shopper asks you to fetch something from an aisle ----------
const FAVOR_ASK = ['hey, could you grab me {item} from {dept}? my knees don\'t do aisles anymore.', 'i\'m holding my spot in line. can you get me {item}? it\'s in {dept}. i think.', 'my kid hid somewhere and i can\'t leave this spot. could you get {item} from {dept}?', 'i forgot {item}. it\'s in {dept}. i\'ll tip. i\'m a good tipper. ask anybody.'];
const FAVOR_THANKS = ['you\'re an angel on wheels.', 'perfect! here, for your trouble.', 'oh you got the good one. here.', 'you didn\'t have to do that. but you did. here.'];
function maybeFavor(dt) {
  if (RT.favor || ST.phase !== 'day' || (RT.favorT = (RT.favorT ?? 30) - dt) > 0) return; RT.favorT = 50 + Math.random() * 40;
  const c = pick(Math.random, RT.custs.filter(c => c.type !== 'kid' && c.state === 'browse' && !custOutside(c) && c.list.length)); if (!c) return;
  const d = DEPT[pick(Math.random, DEPTS.filter(d => d.max && deptOpen(d) && d.items && d.id !== c.cur).map(d => d.id))]; if (!d) return;
  c.state = 'favor'; c.timer = 150; c.path = null; c.favor = { dept: d.id, item: pick(Math.random, d.items), state: 'ask' }; bubble(c, '!', 999, 'favor');
}
function talkFavor(c) {
  const f = c.favor, name = personaName(c);
  if (f.state === 'ask') { f.state = 'fetch'; RT.favor = c; return showDialog(name, pick(Math.random, FAVOR_ASK).replace('{item}', f.item).replace('{dept}', DEPT[f.dept].name.replace('International: ', '')), null, `Go to ${DEPT[f.dept].name}, face a shelf there and press Space to take ${f.item}.`, null, faceOf(c, 'n')); }
  if (f.state === 'got') { const tip = 6 + Math.round(Math.random() * 10); addMoney(tip, c.x, c.y - 26); RT.day.tips += tip; moodHit(c, 20); RT.favor = null; c.favor = null; c.bubble = null; PL.item = null; c.state = 'walk'; nextTask(c); questEvent('help'); return showDialog(name, pick(Math.random, FAVOR_THANKS), null, `+${fmtMoney(tip)}`, null, faceOf(c, 'happy')); }
  showDialog(name, `${f.item}. from ${DEPT[f.dept].name.replace('International: ', '').toLowerCase()}. please.`, null, null, null, faceOf(c, 'n'));
}
function updateFavorCust(c, dt) { c.frame = 0; c.timer -= dt; if (c.timer <= 0) { if (RT.favor === c) { RT.favor = null; PL.item = null; } c.favor = null; c.bubble = null; bubble(c, 'forget it. i\'ll get it myself.', 3, 'mad'); moodHit(c, -6); c.state = 'walk'; nextTask(c); } }
// ---------- aisles: Space on a shelf tells you what's there (and lets you pick an item for a favor) ----------
const AISLE_JOKES = ['a jar with no english on it. it\'s winking at you.', 'a can you\'re pretty sure is from 2014.', 'something labelled "spicy" that\'s labelled "spicy" four times.', 'a box with a cartoon animal that looks nervous.', 'the exact thing someone asked you for last tuesday.', 'a family-size bag that no family needs.'];
function shelfInfo(o, dept) {
  if (RT.favor && RT.favor.favor && RT.favor.favor.state === 'fetch' && RT.favor.favor.dept === dept.id) return { act: 'pickitem', o, dept, label: `Space: take ${RT.favor.favor.item} for ${personaName(RT.favor)}` };
  return { act: 'browse', o, dept, label: `${dept.name}: ${ST.stock[dept.id]}/${dept.max}. Space: look at the shelf` };
}
function browseShelf(t) {
  const d = t.dept, lab = (W.labels.find(l => Math.abs(l.y - (t.o.y + 1.05)) < 0.1 && Math.abs(l.x - t.o.x) < 6) || {}).text;
  flash(`${lab || d.name.replace('International: ', '')}: ${(d.items || []).slice(0, 3).join(', ')}... and ${pick(Math.random, AISLE_JOKES)}`);
}
function pickItem(t) { const c = RT.favor; if (!c || !c.favor) return; c.favor.state = 'got'; PL.item = c.favor.item; sfx('pick'); toast(`Got ${c.favor.item}. Bring it to ${personaName(c)}.`, 'good'); }

// ---------- what the quest log + markers show ----------
function lineTarget(line) { // where a line's current step wants you: [px, py] or null
  const st = curStep(line); if (!st) return null;
  if (st.t === 'talk') { const g = (W.givers || []).find(g => g.gv.name === st.who); if (g) return [g.px, g.py]; const s = RT.staff.find(s => s.name === st.who); if (s) return [s.x, s.y]; }
  if (st.t === 'npc' || st.t === 'chase') { const n = (RT.snpcs || []).find(n => n.id === st.npc); if (n) return [n.x, n.y]; }
  if (st.t === 'inspect') { const c = (RT.clues || []).find(c => c.clue === st.clue); if (c) return [c.x * T + 8, c.y * T + 12]; }
  if (st.t === 'mop') { const s = RT.spills.find(s => s.story === line || (s.story === true && line === 'main')); if (s) return [s.x * T + 8, s.y * T + 12]; }
  if (st.t === 'pa') return [80 * T + 8, 54 * T + 12];
  if (st.t === 'stakeout' && RT.goalHit) { const b = W.spots.bed; return [b[0] * T, b[1] * T]; }
  return null;
}
function storyTarget() { // main/heist first (purple), then side gigs
  for (const [line] of activeLines()) { const t = lineTarget(line); if (t) return t; }
  if (RT.favor && RT.favor.favor && RT.favor.favor.state === 'got') return [RT.favor.x, RT.favor.y];
  return null;
}
function storyLogHTML() {
  const s = S(), h = ST.heist, c = mainChapter(); let out = '';
  if (c) { const st = s.dayStarted === ST.day ? c.steps[s.step] : null; out += `<h3>Main story · Chapter ${s.ch + 1} of ${MAIN.length}: ${typo(c.title)}</h3><div>${st ? typo(st.text) + (st.t === 'inspection' && RT.storyBits.insp ? ` <b class="money">${Math.ceil(RT.storyBits.insp.t)}s</b>` : '') : 'Next chapter starts tomorrow morning.'}</div>`; }
  else out += `<h3>Main story</h3><div>The Buyout is over. The store is yours.</div>`;
  if (h.state === 'missing') out += `<h3>Side quest: ${HEIST.title}</h3><div>${typo(HEIST.steps[h.step].text)}</div>`;
  for (const id in ST.side) { const sd = ST.side[id]; if (sd.state === 'on') out += `<h3>Side gig: ${typo(SIDE[id].title)}</h3><div>${typo(SIDE[id].steps[sd.step].text)}</div>`; }
  const offers = (RT.snpcs || []).filter(n => n.offer); if (offers.length) out += `<div class="dim">Weirdos in the store today (yellow !): ${offers.map(n => typo(n.name)).join(', ')}</div>`;
  const done = Object.keys(ST.side).filter(id => ST.side[id].state === 'done'); out += `<div class="dim">Side gigs done: ${done.length} of ${Object.keys(SIDE).length}</div>`;
  if (RT.favor && RT.favor.favor) out += `<h3>Favor for ${typo(personaName(RT.favor))}</h3><div>${RT.favor.favor.state === 'got' ? `Bring ${RT.favor.favor.item} back.` : `Get ${RT.favor.favor.item} from ${DEPT[RT.favor.favor.dept].name}.`}</div>`;
  return out;
}
function storyGossip(a, b) { if (Math.random() < 0.45) return null; const pools = []; const c = mainChapter(); if (c && S().dayStarted === ST.day) pools.push(...c.gossip); if (ST.heist.state === 'missing') pools.push(...HEIST.gossip); return pools.length ? bagPick(`gossip_${S().ch}_${ST.heist.state}`, pools) : null; }
function drawStory() { // clue sparkles, a yellow ! over weirdos with a side gig, stars over where each line wants you
  const g = R.g, SC = R.SC;
  for (const c of RT.clues || []) { const x = c.x * T + 8, y = c.y * T + 8; if (!onScreen(x, y)) continue; for (let i = 0; i < 2; i++) if (Math.random() < 0.3) RT.parts.push({ x: x + (Math.random() - 0.5) * 12, y: y + (Math.random() - 0.5) * 8, vx: 0, vy: -14, t: 0.5, c: pick(Math.random, ['#e0b0ff', '#ffffff', '#ffe14d']) }); }
  if (RT.menu || RT.dialog) return;
  for (const n of RT.snpcs || []) if (n.offer && onScreen(n.x, n.y)) questMarkStar(sx(n.x), sy(n.y - 36), '!', '#ffe14d');
  let arrow = null;
  for (const [line] of activeLines()) { const tg = lineTarget(line); if (!tg) continue; const col = line === 'main' || line === 'heist' ? '#c890ff' : '#ffe14d', x = sx(tg[0]), y = sy(tg[1] - 34), m = 30 * SC;
    if (x > m && x < R.cv.width - m && y > m && y < R.cv.height - m) questMarkStar(x, y, '*', col); else if (!arrow) arrow = [x, y, col]; }
  if (!arrow) return; const [x, y, col] = arrow, m = 30 * SC;
  const cx = R.cv.width / 2, cy = R.cv.height / 2, a = Math.atan2(y - cy, x - cx), k = Math.min((R.cv.width / 2 - m) / Math.abs(Math.cos(a) || 1e-6), (R.cv.height / 2 - m) / Math.abs(Math.sin(a) || 1e-6));
  g.save(); g.translate(cx + Math.cos(a) * k, cy + Math.sin(a) * k); g.rotate(a); g.fillStyle = col; g.strokeStyle = '#2a1d22'; g.lineWidth = 1.5 * SC; g.beginPath(); g.moveTo(11 * SC, 0); g.lineTo(-6 * SC, -8 * SC); g.lineTo(-2 * SC, 0); g.lineTo(-6 * SC, 8 * SC); g.closePath(); g.fill(); g.stroke(); g.restore();
}
function questMarkStar(x, y, ch = '*', col = '#c890ff') { const g = R.g, SC = R.SC, bob = Math.round(Math.sin(R.t * 5) * 1.5) * SC; g.font = `${Math.round(11 * SC)}px "Press Start 2P", monospace`; g.textAlign = 'center'; g.lineWidth = 3 * SC; g.strokeStyle = '#2a1d22'; g.strokeText(ch, x, y + bob + 4 * SC); g.fillStyle = col; g.fillText(ch, x, y + bob + 4 * SC); g.textAlign = 'left'; }
