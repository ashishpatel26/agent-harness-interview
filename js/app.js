/* Harness Design Decisions — quiz engine.
   Data: window.BOOK (parts, chapters, patterns from the manuscript) and
   window.DECISIONS (hand-written situation questions). */
{
const B = window.BOOK, D = window.DECISIONS;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ROMAN = ['I','II','III','IV','V','VI'];
const partOf = n => B.chapters.find(c => c.n === n)?.part;
const color = r => B.parts.find(p => p.id === r)?.color || '#087068';
const chap = n => B.chapters.find(c => c.n === n);
const pat = num => B.patterns.find(p => p.num === num);
const COMPANY = {BANKING:'Meridian Bank',INSURANCE:'Harborline Insurance',HEALTHCARE:'Northwind Health',RETAIL:'Cartwheel Retail',TELECOM:'Lumen Telco',MANUFACTURING:'Ironforge Manufacturing',LOGISTICS:'SwiftRoute Logistics','PUBLIC SECTOR':'City of Riverton'};
const company = tag => COMPANY[tag] || (tag ? tag.charAt(0) + tag.slice(1).toLowerCase() : 'An enterprise');
const MODES = [
  {id:'decision', name:'Design decisions', short:'Decision', desc:'Hand-written situations with a reason for every option.', icon:'<path d="M8 36V12l16-6 16 6v24l-16 6z" fill="none" stroke="currentColor" stroke-width="3"/><path d="M16 24l6 6 11-12" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>'},
  {id:'situation', name:'Name the pattern', short:'Situation', desc:'A real company case from the book. Which pattern is at work?', icon:'<circle cx="20" cy="20" r="12" fill="none" stroke="currentColor" stroke-width="3"/><path d="M29 29l11 11" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>'},
  {id:'need', name:'Fit the requirement', short:'Requirement', desc:'A need and the win you want. Which pattern should you reach for?', icon:'<rect x="6" y="10" width="20" height="28" rx="3" fill="none" stroke="currentColor" stroke-width="3"/><path d="M30 24h12M36 18l6 6-6 6" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>'},
  {id:'pitfall', name:'Spot the pitfall', short:'Pitfall', desc:'You chose a pattern. Which risk does the book tell you to watch?', icon:'<path d="M24 6l20 34H4z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M24 18v10" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cx="24" cy="34" r="2.4" fill="currentColor"/>'}
];

/* ---------- seeded helpers ---------- */
const hash = s => { let h = 2166136261; for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const rng = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const shuffle = (a, r = Math.random) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- question bank ---------- */
const BANK = [];
D.forEach((d, i) => BANK.push({id:'d' + i, type:'decision', ch:d.ch, co:d.co, s:d.s, q:d.q,
  o:d.o.map((t, k) => ({t, why:d.why[k].replace(/^Right\.\s*/, '')})), a:d.a, take:d.take, refs:d.refs}));

function distractors(p) {
  const r = rng(hash(p.num));
  const pairs = new Set(p.pairs);
  const ok = x => x.num !== p.num && !pairs.has(x.name) && !x.pairs.includes(p.name);
  let pool = shuffle(B.patterns.filter(x => x.ch === p.ch && ok(x)), r);
  if (pool.length < 3) pool = pool.concat(shuffle(B.patterns.filter(x => x.ch !== p.ch && partOf(x.ch) === partOf(p.ch) && ok(x)), r));
  return pool.slice(0, 3);
}
B.patterns.forEach(p => {
  const ds = distractors(p), co = company(p.industry), bl = chap(p.ch)?.bottom;
  BANK.push({id:'s' + p.num, type:'situation', ch:p.ch, co, s:p.practice,
    q:'Which pattern is this design decision?',
    o:[{t:p.name, why:`${p.what} Use it for: ${p.use}`}].concat(ds.map(x => ({t:x.name, why:`${x.name} is a different decision. ${x.what}`}))),
    a:0, take:bl, refs:[p.num, ...ds.slice(0, 1).map(x => x.num)]});
  BANK.push({id:'n' + p.num, type:'need', ch:p.ch, co:'Architecture review', s:`Requirement: ${p.use} The win you are after: ${p.gain}`,
    q:'Which pattern should you reach for?',
    o:[{t:p.name, why:`${p.what} The price you pay: ${p.pay}`}].concat(ds.map(x => ({t:x.name, why:`${x.name} solves a different problem. It is for: ${x.use}`}))),
    a:0, take:bl, refs:[p.num, ...ds.slice(0, 1).map(x => x.num)]});
  BANK.push({id:'w' + p.num, type:'pitfall', ch:p.ch, co, s:`${co} adopts ${p.name}. ${p.what}`,
    q:'Which risk does the book tell you to watch for with this choice?',
    o:[{t:p.watch, why:`This is the book's warning for ${p.name}.`}].concat(ds.map(x => ({t:x.watch, why:`That warning belongs to ${x.name}, not ${p.name}.`}))),
    a:0, take:bl, refs:[p.num]});
});
const QB = Object.fromEntries(BANK.map(q => [q.id, q]));

/* ---------- saved progress (this browser only) ---------- */
const KEY = 'hdd.progress.v1';
let PROG = {};
try { PROG = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { PROG = {}; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(PROG)); } catch (e) {} };
const chStats = (filter) => { let n = 0, done = 0, right = 0;
  BANK.forEach(q => { if (!filter(q)) return; n++; const p = PROG[q.id]; if (p) { done++; if (p.r) right++; } });
  return {n, done, right}; };

/* ---------- session state ---------- */
let S = null;        // {ids, order:{id:[perm]}, i, ans:{id:origIndex}, label, cfg}
let view = 'home';
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({view, S}));

/* ---------- views ---------- */
function show(v, push = true) {
  view = v;
  document.querySelectorAll('.view').forEach(s => s.hidden = s.id !== 'v-' + v);
  document.querySelectorAll('nav a').forEach(a => a.classList.toggle('on', a.dataset.go === v));
  if (v === 'home') renderHome();
  if (v === 'chapters') renderChapters();
  if (v === 'progress') renderProgress();
  if (push && ['home','chapters','progress'].includes(v) && location.hash !== '#' + v) history.replaceState(null, '', '#' + v);
  window.scrollTo({top:0});
}
document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]');
  if (g) { e.preventDefault(); show(g.dataset.go); }
});
addEventListener('hashchange', () => { const h = location.hash.slice(1); if (['home','chapters','progress'].includes(h)) show(h, false); });

/* ---------- home ---------- */
function shade(hex, f) { // f>0 lighten toward white, f<0 darken
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const m = v => Math.round(f > 0 ? v + (255 - v) * f : v * (1 + f));
  return `rgb(${m(r)},${m(g)},${m(b)})`;
}
function drawStack() {
  const LBL = ['Running agents','Safe and reliable','Knowledge','Test and ship','Govern and integrate','Advanced and ops'];
  const cx = 250, w = 170, h = 85, t = 24, y0 = 360, step = 50;
  let out = `<defs><radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#5eead4" stop-opacity=".55"/><stop offset="1" stop-color="#5eead4" stop-opacity="0"/></radialGradient></defs>
  <ellipse cx="${cx}" cy="${y0 + h + t + 4}" rx="${w + 20}" ry="26" fill="#000" opacity=".35"/>`;
  B.parts.forEach((p, k) => {
    const y = y0 - k * step, c = p.color;
    const top = `${cx},${y - h} ${cx + w},${y} ${cx},${y + h} ${cx - w},${y}`;
    const left = `${cx - w},${y} ${cx},${y + h} ${cx},${y + h + t} ${cx - w},${y + t}`;
    const right = `${cx},${y + h} ${cx + w},${y} ${cx + w},${y + t} ${cx},${y + h + t}`;
    out += `<g class="slab" tabindex="0" role="button" data-part="${p.id}" aria-label="Practise Part ${p.id}: ${esc(p.title)}">
      <polygon points="${left}" fill="${shade(c, -.35)}"/>
      <polygon points="${right}" fill="${shade(c, -.12)}"/>
      <polygon points="${top}" fill="${shade(c, .1)}" stroke="${shade(c, .45)}" stroke-width="1"/>
      <path d="M${cx - w / 2},${y - h / 2} L${cx + w / 2},${y + h / 2} M${cx + w / 2},${y - h / 2} L${cx - w / 2},${y + h / 2}" stroke="${shade(c, .35)}" stroke-width=".8" opacity=".5"/>
      <text transform="matrix(1,.5,0,1,${cx - w + 12},${y + t / 2 + 8})" font-size="15" font-weight="800" fill="#fff">${p.id}</text>
      <text transform="matrix(1,-.5,0,1,${cx + 10},${y + h + t / 2 + 1})" font-size="12.5" font-weight="600" fill="#fff">${esc(LBL[k])}</text>
    </g>`;
  });
  // the model: a small glowing core on top
  const y = y0 - 5 * step - 6, cw = 34, ch = 17, ct = 30;
  out += `<ellipse cx="${cx}" cy="${y - ct}" rx="90" ry="60" fill="url(#glow)"/>
  <g aria-hidden="true"><polygon points="${cx - cw},${y - ct} ${cx},${y - ct + ch} ${cx},${y + ch} ${cx - cw},${y}" fill="#0f766e"/>
  <polygon points="${cx},${y - ct + ch} ${cx + cw},${y - ct} ${cx + cw},${y} ${cx},${y + ch}" fill="#14b8a6"/>
  <polygon points="${cx},${y - ct - ch} ${cx + cw},${y - ct} ${cx},${y - ct + ch} ${cx - cw},${y - ct}" fill="#99f6e4"/>
  <line x1="${cx + cw + 6}" y1="${y - ct}" x2="${cx + 120}" y2="${y - ct - 40}" stroke="#9fd6cf" stroke-width="1"/>
  <text x="${cx + 124}" y="${y - ct - 44}" font-size="13" fill="#d6efec" font-weight="600">The model</text>
  <text x="${cx + 124}" y="${y - ct - 28}" font-size="12" fill="#9fb1b9" font-style="italic" font-family="Lora, serif">about a fifth of the work</text>
  <line x1="${cx + w + 4}" y1="${y0 - 2 * step}" x2="${cx + w + 24}" y2="${y0 - 2 * step}" stroke="#9fd6cf"/>
  <text x="${cx + w + 28}" y="${y0 - 2 * step + 4}" font-size="13" fill="#d6efec" font-weight="600">The harness</text>
  <text x="${cx + w + 28}" y="${y0 - 2 * step + 20}" font-size="12" fill="#9fb1b9" font-style="italic" font-family="Lora, serif">the rest</text></g>`;
  const svg = $('stack'); svg.innerHTML = out;
  svg.querySelectorAll('.slab').forEach(g => {
    const go = () => start({mode:'all', scope:{part:g.dataset.part}, len:10});
    g.addEventListener('click', go);
    g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
  });
}
function renderHome() {
  const answered = Object.keys(PROG).filter(k => QB[k]).length;
  const right = Object.entries(PROG).filter(([k, v]) => QB[k] && v.r).length;
  $('stats').innerHTML = [
    [BANK.length.toLocaleString(), 'questions'], [B.patterns.length, 'patterns'], [B.chapters.length, 'chapters'],
    [answered ? Math.round(100 * right / answered) + '%' : '—', answered ? `right of ${answered} answered` : 'your accuracy']
  ].map(([b, s]) => `<div><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join('');
  $('modes').innerHTML = MODES.map(m => `<button class="mode" data-mode="${m.id}">
    <svg viewBox="0 0 48 48" style="color:var(--c)" aria-hidden="true">${m.icon}</svg>
    <h3>${esc(m.name)}</h3><p>${esc(m.desc)}</p>
    <span class="n">${BANK.filter(q => q.type === m.id).length} questions →</span></button>`).join('');
  $('modes').querySelectorAll('.mode').forEach(b => b.onclick = () => start({mode:b.dataset.mode, scope:{}, len:10}));
  $('parts').innerHTML = B.parts.map(p => {
    const chs = B.chapters.filter(c => c.part === p.id);
    return `<div class="part" style="--c:${p.color}">
      <div class="top"><span class="roman">${p.id}</span><small>Part ${p.id}</small><h3>${esc(p.title)}</h3></div>
      <div class="bd"><p class="deck">${esc(p.deck)}</p>
      ${chs.map(c => { const st = chStats(q => q.ch === c.n); const pc = st.n ? Math.round(100 * st.done / st.n) : 0;
        return `<button class="chrow" data-ch="${c.n}"><span class="num">${c.n}</span><span class="t">${esc(c.title)}</span><span class="mini"><i style="width:${pc}%"></i></span><span class="pc">${pc}%</span></button>`; }).join('')}
      <button class="btn ghost go" data-part="${p.id}">Practise Part ${p.id}</button></div></div>`;
  }).join('');
  $('parts').querySelectorAll('.chrow').forEach(b => b.onclick = () => start({mode:'all', scope:{ch:+b.dataset.ch}, len:10}));
  $('parts').querySelectorAll('.go').forEach(b => b.onclick = () => start({mode:'all', scope:{part:b.dataset.part}, len:10}));
  $('f-count').textContent = `${BANK.length.toLocaleString()} questions: ${D.length} hand-written design decisions and ${(BANK.length - D.length).toLocaleString()} pattern drills built from all ${B.patterns.length} patterns.`;
  drawStack();
}

/* ---------- chapter chooser ---------- */
function renderChapters() {
  const sel = $('sel-mode');
  if (!sel.options.length) sel.innerHTML = `<option value="all">Mixed: every type</option>` + MODES.map(m => `<option value="${m.id}">${esc(m.name)}</option>`).join('');
  const mode = sel.value;
  const inMode = q => mode === 'all' || q.type === mode;
  $('chlist').innerHTML = `<div class="cpart"><h3><span>All</span>Every chapter <button class="btn primary" data-all="1">Start</button></h3></div>` +
  B.parts.map(p => `<div class="cpart" style="--c:${p.color}"><h3><span>${p.id}</span>${esc(p.title)} <button class="btn ghost" data-part="${p.id}">Whole part</button></h3>
    <div class="cgrid">${B.chapters.filter(c => c.part === p.id).map(c => { const st = chStats(q => q.ch === c.n && inMode(q)); const pc = st.n ? Math.round(100 * st.done / st.n) : 0;
      return `<button class="ccard" data-ch="${c.n}"><b>Chapter ${c.n}</b><span>${esc(c.title)}</span><small>${st.n} questions · ${st.done} answered${st.done ? ` · ${Math.round(100 * st.right / st.done)}% right` : ''}</small><span class="mini"><i style="width:${pc}%"></i></span></button>`; }).join('')}</div></div>`).join('');
  const cfg = scope => ({mode:sel.value, scope, len:+$('sel-len').value, fresh:$('chk-new').checked});
  $('chlist').querySelectorAll('[data-ch]').forEach(b => b.onclick = () => start(cfg({ch:+b.dataset.ch})));
  $('chlist').querySelectorAll('[data-part]').forEach(b => b.onclick = () => start(cfg({part:b.dataset.part})));
  $('chlist').querySelector('[data-all]').onclick = () => start(cfg({}));
}
$('sel-mode').addEventListener('change', renderChapters);

/* ---------- start a round ---------- */
function scopeLabel(cfg) {
  const m = cfg.mode === 'all' ? '' : MODES.find(x => x.id === cfg.mode)?.name + ' · ';
  if (cfg.ids) return 'Retry missed questions';
  if (cfg.scope.ch) return `${m}Chapter ${cfg.scope.ch}: ${chap(cfg.scope.ch).title}`;
  if (cfg.scope.part) return `${m}Part ${cfg.scope.part}: ${B.parts.find(p => p.id === cfg.scope.part).title}`;
  return `${m}All chapters`;
}
function start(cfg) {
  let pool = cfg.ids ? cfg.ids.map(id => QB[id]).filter(Boolean) : BANK.filter(q =>
    (cfg.mode === 'all' || q.type === cfg.mode) &&
    (!cfg.scope.ch || q.ch === cfg.scope.ch) &&
    (!cfg.scope.part || partOf(q.ch) === cfg.scope.part));
  pool = shuffle(pool);
  if (cfg.mode === 'all' && !cfg.ids) pool.sort((a, b) => (b.type === 'decision') - (a.type === 'decision') || 0), pool = interleave(pool);
  if (cfg.fresh) pool.sort((a, b) => !!PROG[a.id] - !!PROG[b.id]);
  if (cfg.len) pool = pool.slice(0, cfg.len);
  if (!pool.length) return;
  S = {ids:pool.map(q => q.id), order:Object.fromEntries(pool.map(q => [q.id, shuffle([0, 1, 2, 3])])), i:0, ans:{}, label:scopeLabel(cfg), cfg};
  show('quiz'); renderQ();
}
function interleave(pool) { // spread hand-written decisions through a mixed round
  const d = pool.filter(q => q.type === 'decision'), o = pool.filter(q => q.type !== 'decision'), out = [];
  while (d.length || o.length) { if (d.length) out.push(d.shift()); if (o.length) out.push(o.shift()); if (o.length) out.push(o.shift()); }
  return out;
}

/* ---------- quiz ---------- */
const TYPE = Object.fromEntries(MODES.map(m => [m.id, m.short]));
function renderQ() {
  const id = S.ids[S.i], q = QB[id], p = partOf(q.ch), c = color(p);
  $('v-quiz').style.setProperty('--c', c);
  const right = S.ids.filter(x => x in S.ans && S.ans[x] === QB[x].a).length, done = Object.keys(S.ans).length;
  $('q-where').innerHTML = `<b>Part ${esc(p)} · Ch ${q.ch}</b> <span class="ct">${esc(chap(q.ch).title)}</span>`;
  $('q-score').textContent = `${right} / ${done} right`;
  $('q-meter').style.width = (100 * (S.i + (id in S.ans ? 1 : 0)) / S.ids.length) + '%';
  $('q-type').textContent = TYPE[q.type];
  $('q-co').textContent = q.co;
  $('q-n').textContent = `Question ${S.i + 1} of ${S.ids.length}`;
  $('q-situ').textContent = q.s;
  $('q-q').textContent = q.q;
  $('q-opts').innerHTML = S.order[id].map((k, j) => `<li><button class="opt" data-k="${k}"><span class="k">${'ABCD'[j]}</span><span>${esc(q.o[k].t)}</span></button></li>`).join('');
  $('q-opts').querySelectorAll('.opt').forEach(b => b.onclick = () => answer(+b.dataset.k));
  if (id in S.ans) reveal(false); else { $('fb').hidden = true; $('qcard').parentElement.classList.add('solo'); }
}
function answer(k) {
  const id = S.ids[S.i];
  if (id in S.ans) return;
  S.ans[id] = k;
  const r = k === QB[id].a, prev = PROG[id] || {n:0};
  PROG[id] = {r, n:prev.n + 1, t:Date.now()}; save();
  reveal(true);
}
const ICON = {ok:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="rgba(255,255,255,.25)"/><path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>',
  no:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="rgba(255,255,255,.25)"/><path d="M8 8l8 8M16 8l-8 8" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>'};
function patCard(num, open) {
  const p = pat(num); if (!p) return '';
  return `<details class="pcard"${open ? ' open' : ''}><summary><span>${esc(p.num)}</span>${esc(p.name)}</summary>
    <div class="kind">${esc(p.kind)} · Chapter ${p.ch}</div>
    <p>${esc(p.what)}</p>
    <p><b>In practice:</b> ${esc(p.practice)}</p>
    <div class="tr"><div class="g"><b>What you gain</b>${esc(p.gain)}</div><div class="y"><b>What you pay</b>${esc(p.pay)}</div></div>
    <div class="warn"><b>Watch for:</b> ${esc(p.watch)}</div>
    ${p.pairs.length ? `<p class="pairs">Pairs with: ${p.pairs.map(esc).join(', ')}</p>` : ''}</details>`;
}
function reveal(fresh) {
  const id = S.ids[S.i], q = QB[id], k = S.ans[id], ok = k === q.a;
  $('q-opts').querySelectorAll('.opt').forEach(b => { const x = +b.dataset.k; b.disabled = true;
    b.classList.add(x === q.a ? 'right' : x === k ? 'wrong' : 'dim'); });
  $('qcard').parentElement.classList.remove('solo');
  const v = $('fb-verdict');
  v.className = 'verdict ' + (ok ? 'ok' : 'no');
  v.innerHTML = (ok ? ICON.ok : ICON.no) + (ok ? 'Right call' : 'Not the best call');
  $('fb-ans').textContent = q.o[q.a].t;
  $('fb-why').textContent = q.o[q.a].why;
  $('fb-pick').innerHTML = ok ? '' : `<div class="pick"><b>Why not your pick</b>${esc(q.o[k].why)}</div>`;
  const others = q.type === 'decision' ? q.o.map((o, x) => x === q.a || x === k ? '' : `<div class="pick" style="background:var(--tint)"><b style="color:var(--muted)">${esc(o.t)}</b>${esc(o.why)}</div>`).join('') : '';
  $('fb-pick').innerHTML += others ? `<details class="pcard"><summary>Why the other options fall short</summary>${others}</details>` : '';
  $('fb-take').innerHTML = q.take ? `${esc(q.take)}<small>${q.type === 'decision' ? 'From the book' : 'Chapter ' + q.ch + ' bottom line'}</small>` : '';
  $('fb-take').hidden = !q.take;
  $('fb-cards').innerHTML = `<p class="lbl">Patterns behind this answer</p>` + q.refs.map((r, x) => patCard(r, x === 0 && q.type !== 'decision')).join('');
  $('q-next').textContent = S.i + 1 < S.ids.length ? 'Next question →' : 'See my results →';
  $('fb').hidden = false;
  $('fb').querySelector('.fbbody').scrollTop = 0;
  const right = S.ids.filter(x => x in S.ans && S.ans[x] === QB[x].a).length;
  $('q-score').textContent = `${right} / ${Object.keys(S.ans).length} right`;
  $('q-meter').style.width = (100 * (S.i + 1) / S.ids.length) + '%';
  if (fresh && innerWidth <= 1000) $('fb').scrollIntoView({behavior:'smooth', block:'start'});
  if (fresh) $('q-next').focus({preventScroll:true});
}
$('q-next').onclick = () => { if (S.i + 1 < S.ids.length) { S.i++; renderQ(); window.scrollTo({top:0}); } else results(); };
$('q-quit').onclick = () => Object.keys(S.ans).length ? results() : show('home');
addEventListener('keydown', e => {
  if (view !== 'quiz' || e.metaKey || e.ctrlKey || e.altKey || /input|select|textarea/i.test(e.target.tagName)) return;
  const id = S.ids[S.i], idx = '1234'.indexOf(e.key) >= 0 ? '1234'.indexOf(e.key) : 'abcd'.indexOf(e.key.toLowerCase());
  if (!(id in S.ans) && idx >= 0 && e.key.length === 1) { answer(S.order[id][idx]); e.preventDefault(); }
  else if (id in S.ans && e.key === 'Enter' && document.activeElement?.tagName !== 'SUMMARY') { $('q-next').click(); e.preventDefault(); }
});

/* ---------- results ---------- */
function results() {
  const ids = S.ids.filter(id => id in S.ans), right = ids.filter(id => S.ans[id] === QB[id].a);
  const pc = ids.length ? Math.round(100 * right.length / ids.length) : 0;
  const c = pc >= 80 ? 'var(--ok)' : pc >= 50 ? '#c04008' : 'var(--bad)';
  $('r-ring').style.background = `conic-gradient(${c} ${pc * 3.6}deg, var(--hair) 0)`;
  $('r-ring').innerHTML = `<div><span><b>${pc}%</b><br>${right.length} of ${ids.length}</span></div>`;
  $('r-title').textContent = pc >= 80 ? 'Architect-level calls.' : pc >= 50 ? 'Solid instincts, a few gaps.' : 'Worth a second pass.';
  $('r-deck').textContent = `${S.label}. ` + (pc >= 80 ? 'You chose the production-grade design almost every time.' : 'Review the misses below; each one links back to the pattern and its trade-offs.');
  const wrong = ids.filter(id => S.ans[id] !== QB[id].a);
  $('r-wrong').hidden = !wrong.length;
  $('r-list').innerHTML = ids.map((id, n) => { const q = QB[id], ok = S.ans[id] === q.a;
    return `<div class="ritem"><span class="dot ${ok ? 'ok' : 'no'}">${ok ? '✓' : '✕'}</span><div>
      <p class="m">${n + 1}. ${esc(TYPE[q.type])} · Chapter ${q.ch} · ${esc(q.co)}</p>
      <p>${esc(q.s.length > 220 ? q.s.slice(0, 217) + '…' : q.s)} <b>${esc(q.q)}</b></p>
      ${ok ? '' : `<p class="m">You chose: ${esc(q.o[S.ans[id]].t)}</p>`}
      <p class="a">${ok ? '' : 'Best: '}${esc(q.o[q.a].t)}</p></div></div>`; }).join('');
  show('results');
  $('r-again').onclick = () => start(S.cfg.ids ? {mode:'all', scope:{}, len:10} : S.cfg);
  $('r-wrong').onclick = () => start({mode:'all', scope:{}, ids:wrong, len:0});
}

/* ---------- progress ---------- */
function renderProgress() {
  const ans = Object.keys(PROG).filter(k => QB[k]), right = ans.filter(k => PROG[k].r).length;
  $('p-sub').textContent = ans.length ? `${ans.length.toLocaleString()} of ${BANK.length.toLocaleString()} questions answered, ${Math.round(100 * right / ans.length)}% right on the latest try. Saved in this browser only.` : 'Nothing answered yet. Start a round and your progress will appear here, chapter by chapter.';
  $('p-list').innerHTML = B.chapters.map(c => { const st = chStats(q => q.ch === c.n), w = st.done - st.right;
    return `<div class="prow" style="--c:${color(c.part)}"><div class="h"><b>${c.n}</b><span>${esc(c.title)}</span><em>${st.done}/${st.n}</em></div>
      <div class="bars"><i class="r" style="width:${100 * st.right / st.n}%"></i><i class="w" style="width:${100 * w / st.n}%"></i></div></div>`; }).join('');
  const missed = ans.filter(k => !PROG[k].r);
  $('p-missed').hidden = !missed.length;
  $('p-missed').onclick = () => start({mode:'all', scope:{}, ids:shuffle(missed).slice(0, 20), len:0});
}
$('p-reset').onclick = () => $('p-confirm').hidden = false;
$('p-no').onclick = () => $('p-confirm').hidden = true;
$('p-yes').onclick = () => { PROG = {}; save(); $('p-confirm').hidden = true; renderProgress(); };

/* ---------- quick start + boot ---------- */
$('go-quick').onclick = () => start({mode:'all', scope:{}, len:10});
addEventListener('claude:export', e => e.detail?.setRows?.('#r-list', S ? S.ids.filter(id => id in S.ans).map(id => ({Question:QB[id].q, Situation:QB[id].s, 'Your answer':QB[id].o[S.ans[id]].t, 'Best answer':QB[id].o[QB[id].a].t})) : []));
function boot(d) {
  if (d && d.S && d.S.ids?.every(id => QB[id])) { S = d.S; if (d.view === 'quiz') { show('quiz'); renderQ(); return; } if (d.view === 'results') { results(); return; } }
  const h = location.hash.slice(1);
  show(['chapters','progress'].includes(h) ? h : 'home', false);
}
hot?.ready ? hot.ready(boot) : boot(hot?.data ?? {});
}
