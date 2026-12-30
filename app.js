{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const shuf = a => { a = [...a]; for (let i = a.length; i > 1;) { const j = Math.random() * i-- | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const uniq = a => [...new Set(a)];

/* ---------- curso ---------- */
const split = t => (t || '').split(/\n|\s\|\s/).map(x => x.trim()).filter(Boolean);
const noPar = s => s.replace(/\s*\([^)]*\)/g, '').trim();
const pair = t => { const [a, b] = t.split('='), A = a.split('/'), B = b.split('/'); return { a: A[0].trim(), b: B[0].trim(), A: A.map(x => x.trim()), B: B.map(x => noPar(x)) }; };
const norm = s => s.toLowerCase().replace(/đ/g, 'd').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ς/g, 'σ').replace(/[.,;:!?¿¡'’«»·…]/g, '').replace(/\s+/g, ' ').trim();
for (const [k, L] of Object.entries(LANGS).flatMap(([k, L]) => L.vars ? Object.entries(L.vars).map(([v, x]) => [k, Object.assign(x, { vr: v })]) : [[k, L]])) {
  L.k = k; L.lessons = []; L.gl = {};
  L.units.forEach((u, ui) => {
    u.i = ui;
    u.L = u.l.map((l, li) => ({ id: `${k}-${ui}-${li}`, t: l.t, u: ui, li,
      let: split(l.letters).map(x => { const [a, b, w, m] = x.split('='); return { a, b, w, m }; }),
      r: split(l.r).map(pair), w: split(l.w).map(pair), s: split(l.s).map(pair) }));
    u.L.push({ id: `${k}-${ui}-r`, t: 'Repaso', u: ui, li: u.L.length, rev: 1, let: [], r: [], w: [], s: [] });
    L.lessons.push(...u.L);
  });
  L.words = L.lessons.flatMap(l => l.w.map(w => ({ ...w, l: l.id })));
  L.sents = L.lessons.flatMap(l => l.s.map(s => ({ ...s, l: l.id, u: l.u })));
  for (const w of L.words) for (const a of w.A) {
    L.gl[norm(a)] = w.b;
    const m = a.match(/^(?:ο|η|το|τα|o|a|os|as|el|la|lo|l|els|los|las|les|ls|eth|era|er|es|lô|lâ|de|den) (\S+)$/) || a.match(/^[ld]'(\S+)$/);
    if (m) L.gl[norm(m[1])] = w.b;
  }
  split(L.forms.replace(/\|/g, ' | ')).forEach(x => { const [a, b] = x.split('='); L.gl[norm(a)] = b; });
}
/* Asturleonés: la misma palabra en las otras variedades. La memoria de cada palabra se guarda con su forma asturiana. */
const VAR = LANGS.al.vars;
LANGS.al.k = 'al'; LANGS.al.lessons = VAR.ast.lessons;
for (const v of Object.values(VAR)) { v.ix = {}; v.words.forEach((w, i) => { for (const a of w.A) v.ix[a] = i; }); }
const primas = a => L().vr && a in L().ix ? Object.values(VAR).filter(v => v !== L()).map(v => ({ v, w: v.words[L().ix[a]] })) : [];
const tambien = a => { const o = primas(a), d = o.filter(x => norm(x.w.a) !== norm(a)); if (!d.length) return ''; return d.length === 2 && d[0].w.a === d[1].w.a ? `En ${d.map(x => x.v.n.toLowerCase()).join(' y ')}, ${d[0].w.a}` : d.map(x => `En ${x.v.n.toLowerCase()}, ${x.w.a}`).join('. ').replace('. En', '; en'); };
const wk = a => L().vr && a in L().ix ? VAR.ast.words[L().ix[a]].a : a;
const PROPER = /^(Μαρία|Νίκο|Νίκος|Ελένη|Άννα|Πέδρο|Ισπανία|Ελλάδα|Αθήνα|Κρήτη|Πάρο|Ελληνίδα|Δευτέρα|Παρασκευή|Σάββατο|Κυριακή|María|Maria|Nikos|Elena|Ana|Anna|Pedro|Atenas|Creta|Grecia|España|Espanya|Espanha|Paros|Joan|Pèir|Vielha|Ane|Mikel|Miren|Uxía|Brais|Sabela|Marko|Empar|Vicent|Neus|Pere|Claire|Luc|Anne|Esch|Dudelange|Francia|Luxemburgo|Fatima|Karim|Amina|Yusef|Fas|Fez|Tanja|Tánger|Marrakch|Marrakech|Sbanya|Carmen|Paco|Lola|Roçío|Rocío|Córdoba|Málaga|Çebiya|Sevilla|Cádî|Cádiz|Guerba|Huelva|Haén|Jaén|Graná|Granada|Armería|Almería|Andaluçía|Andalucía|Xuan|Juan|Marie|Oviedo|León|Miranda|Gijón|Astorga|Sendim|Avilés|Ponferrada|Vimioso|Uviéu|Llión|Xixón|Estorga|Sendin|Bumioso|Spanha|Chuan|Pilar|Zaragoza|Chaca|Jaca|Uesca|Huesca|Balbastro|Barbastro)$/;
const toks = s => s.replace(/[.,;:!?¿¡…]/g, '').split(/\s+/).map((w, i) => i || PROPER.test(w) || /^d'[A-Z]/i.test(w) && !/^d'on|^d'ón|^d'a|^d'á|^d'ac/i.test(w) ? w : w[0].toLowerCase() + w.slice(1));

/* Pronunciación aproximada del griego para hispanohablantes */
const V = { α:'a', ε:'e', η:'i', ι:'i', ο:'o', υ:'i', ω:'o', ά:'á', έ:'é', ή:'í', ί:'í', ό:'ó', ύ:'í', ώ:'ó', ϊ:'i', ΐ:'í', ϋ:'i' };
const C = { β:'v', γ:'g', δ:'d', ζ:'z', θ:'th', κ:'k', λ:'l', μ:'m', ν:'n', ξ:'ks', π:'p', ρ:'r', σ:'s', ς:'s', τ:'t', φ:'f', χ:'j', ψ:'ps' };
const DI = { ου:'u', ού:'ú', αι:'e', αί:'é', ει:'i', εί:'í', οι:'i', οί:'í', μπ:'b', ντ:'nd', γκ:'g', γγ:'ng', τσ:'ts', τζ:'dz' };
const latin = s => s.toLowerCase().split(' ').map(w => {
  if (/^γεια/.test(w)) return 'ya'; if (w === 'για') return 'ya'; if (/^γιατί/.test(w)) return 'yatí' + (w[5] ? '?' : ''); if (/^γιο/.test(w)) return 'yos'; if (/^γιατρ/.test(w)) return 'yatr' + latin(w.slice(6));
  let o = '';
  for (let i = 0; i < w.length; i++) {
    const c = w[i], d = w.slice(i, i + 2), n = w[i + 2] || '';
    if (/^[αε][υύ]$/.test(d)) { const x = c === 'α' ? 'aá' : 'eé'; o += x[d[1] === 'ύ' ? 1 : 0] + (!n || /[θκξπσςτφχψ;.,!]/.test(n) ? 'f' : 'v'); i++; }
    else if (DI[d]) { o += d === 'ντ' && !i ? 'd' : DI[d]; i++; }
    else if (c === w[i + 1] && C[c]) continue;
    else if (c === 'γ' && /^γ(ε|έ|ι|ί|η|ή|υ|ύ)/.test(w.slice(i))) o += 'y';
    else o += V[c] || C[c] || (c === ';' ? '?' : c);
  }
  return o;
}).join(' ');

/* Cómo suena el andaluz en cada zona, a partir de la forma EPA */
const HAB = Object.entries(HABLAS).flatMap(([p, z]) => z.map((x, i) => ({ id: `${p}-${i}`, p, z: x[0], s: x[1], ab: x[2], sh: x[3], j: x[4] })));
const suena = (t, H) => t.toLowerCase().replace(/[\p{L}-]+/gu, w => {
  if (H.s === 'd') w = ZETA[w] || w;
  w = w.replace(/ç/g, H.s === 'z' ? 'z' : 's').replace(/([âêîôû])h$/, "$1'").replace(/h/g, H.j ? 'h' : 'j').replace(/x/g, H.sh ? 'sh' : 'ch')
    .replace(/gu(?=[eiéíêî])/g, 'gü').replace(/g(?=[eiéíêî])/g, 'gu');
  const many = w.match(/[aeiouáéíóúâêîôû]/g)?.length > 1;
  return w.replace(/([âêîôû])('|l-l|(.)\3)?/g, (_, v, r = '') => { const k = 'âêîôû'.indexOf(v), ac = r === "'" && many ? '\u0301' : ''; if (r === "'") r = '';
    return H.ab ? 'æɛiɔu'[k] + ac + r : 'aeiou'[k] + ac + 'h' + r.slice(-1); }).normalize('NFC');
});

/* ---------- estado ---------- */
const KEY = 'pulpo-1', MAXH = 5, HMS = 20 * 6e4;
const fresh = () => ({ era: 0, xp: 0, days: {}, hearts: MAXH, hAt: 0, goal: 30, sfx: true, inf: true, free: 0, pr: true, hab: 'Sevilla-0', vr: 'ast', lang: '', perf: 0, c: {} });
let S = fresh();
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
if (!S.free) { S.free = 1; S.inf = true; } // las vidas pasan a ser opcionales
let saved = null, timer;
const store = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const save = () => { store(); if (saved) { clearTimeout(timer); timer = setTimeout(() => saved(), 900); } };
const L = () => { const l = LANGS[S.lang] || LANGS.el; return l.vars ? l.vars[S.vr] || l.vars.ast : l; };
const P = () => S.c[L().k] ||= { done: {}, words: {} };
const merge = (a, b) => {
  if ((b.era || 0) !== (a.era || 0)) return (b.era || 0) > (a.era || 0) ? { ...a, ...b } : a;
  const o = { ...a, xp: Math.max(a.xp, b.xp || 0), perf: Math.max(a.perf, b.perf || 0), days: { ...a.days }, c: JSON.parse(JSON.stringify(a.c)), lang: a.lang || b.lang || '' };
  for (const d in b.days) o.days[d] = Math.max(o.days[d] || 0, b.days[d]);
  for (const k in b.c || {}) { const t = o.c[k] ||= { done: {}, words: {} }; t.last ||= b.c[k].last || '';
    for (const d in b.c[k].done) t.done[d] = Math.max(t.done[d] || 0, b.c[k].done[d]);
    for (const w in b.c[k].words) if (!t.words[w] || b.c[k].words[w].n > t.words[w].n) t.words[w] = b.c[k].words[w]; }
  return o;
};
const dayK = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, 0)}-${String(d.getDate()).padStart(2, 0)}`;
const ago = n => { const d = new Date(); d.setDate(d.getDate() - n); return d; };
const streak = () => { let n = 0, i = S.days[dayK()] ? 0 : 1; while (S.days[dayK(ago(i))]) { n++; i++; } return n; };
const hearts = () => { while (S.hearts < MAXH && Date.now() - S.hAt >= HMS) { S.hearts++; S.hAt += HMS; } return S.hearts; };
const loseHeart = () => { if (S.inf) return; hearts(); if (S.hearts === MAXH) S.hAt = Date.now(); S.hearts = Math.max(0, S.hearts - 1); };
const mark = (w, ok) => { if (!w) return; w = wk(w); const m = P().words[w] ||= { b: 0, n: 0, d: 0 }; m.n++; m.b = ok ? Math.min(5, m.b + 1) : Math.max(0, m.b - 2); m.d = Date.now() + [0, .5, 1, 3, 7, 16][m.b] * 864e5; };
const nextL = () => { const A = L().lessons, i = A.findIndex(l => l.id === P().last) + 1; return [...A.slice(i), ...A.slice(0, i)].find(l => !P().done[l.id]); };

/* ---------- sonido ---------- */
let voices = [];
const synth = window.speechSynthesis;
const loadV = () => { voices = synth ? synth.getVoices() : []; };
loadV(); synth?.addEventListener?.('voiceschanged', () => { const b = !!voice(); loadV(); if (!!voice() !== b && !Q) render(); });
const voice = () => { for (const p of L().voz) { const v = voices.filter(v => v.lang.toLowerCase().startsWith(p)); if (v.length) return v.find(x => /premium|enhanced|natural|google/i.test(x.name)) || v[0]; } };
const say = (t, r = .9) => { const v = voice(); if (!v) return; synth.cancel(); const u = new SpeechSynthesisUtterance(t); u.voice = v; u.lang = v.lang; u.rate = r; synth.speak(u); };
let ac;
const beep = ns => { if (!S.sfx) return; try { ac ||= new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); ns.forEach(([f, t]) => { const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + t; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.14, s); g.gain.exponentialRampToValueAtTime(.001, s + .22); o.connect(g).connect(ac.destination); o.start(s); o.stop(s + .24); }); } catch {} };
const sayB = (t, c = 'say', i = 'say') => voice() ? `<button class="${c}" data-say="${esc(t)}" aria-label="Escuchar">${ic(i)}</button>` : '';
const habla = () => HAB.find(h => h.id === S.hab) || HAB.find(h => h.id === 'Sevilla-0');
const DAR = { ch: 'sh', kh: 'j', gh: 'gh', 3: 'ʿ', 7: 'hh', 9: 'k', j: 'y' };
const dar = t => t.toLowerCase().replace(/ch|kh|gh|[379j]/g, x => DAR[x]);
const pron = t => S.pr && (L().greek || L().hablas || L().latina) ? `<span class="pr">${esc(L().greek ? latin(t) : L().latina ? dar(t) : suena(t, habla()))}</span>` : '';
const habSel = id => `<select id="${id}">${Object.keys(HABLAS).map(p => `<optgroup label="${p}">${HAB.filter(h => h.p === p).map(h => `<option value="${h.id}" ${h === habla() ? 'selected' : ''}>${p}: ${h.z}</option>`).join('')}</optgroup>`).join('')}</select>`;

/* ---------- ejercicios ---------- */
const others = (pool, x, key, n = 3) => { const seen = new Set([norm(noPar(x.a)), norm(noPar(x.b))]), out = [];
  for (const p of shuf(pool)) { const a = norm(noPar(p.a)), b = norm(noPar(p.b)); if (seen.has(a) || seen.has(b)) continue; seen.add(a); seen.add(b); out.push(p[key]); if (out.length === n) break; } return out; };
const near = l => { const W = L().words, u = W.filter(w => +w.l.split('-')[1] === l); return u.length > 7 ? u : W; };
const pick = (w, dir, pool) => { const k = dir === 'a' ? 'b' : 'a'; return { k: 'pick', dir, q: w[dir], w: w.a, opts: shuf([w[k], ...others(pool, w, k)]), a: w[k] }; };
const hearW = (w, pool) => voice() ? { k: 'hear', q: w.a, w: w.a, opts: shuf([w.a, ...others(pool, w, 'a')]), a: w.a, tr: w.b } : pick(w, 'a', pool);
const match = ws => { const s = new Set(), o = []; for (const w of ws) { const b = norm(noPar(w.b)); if (!s.has(b)) { s.add(b); o.push([w.a, w.b]); } } const p = o.slice(0, 5); return { k: 'match', p, l: shuf(p.map((_, i) => i)), r: shuf(p.map((_, i) => i)) }; };
const tiles = (s, dir) => { const k = dir === 'b' ? 'a' : 'b', base = toks(s[k]), have = new Set(base.map(norm));
  const acc = (k === 'a' ? s.A : s.B), all = new Set(acc.flatMap(toks).map(norm));
  const ex = uniq(shuf(L().sents.filter(x => Math.abs(x.u - s.u) < 2)).flatMap(x => toks(x[k]))).filter(t => !have.has(norm(t)) && !all.has(norm(t)) && norm(t).length > 1);
  return { k: 'tiles', dir, q: dir === 'b' ? s.b : s.a, t: shuf([...base, ...shuf(ex).slice(0, base.length > 5 ? 2 : 3)]), acc, sol: s[k], full: s.a }; };
const dictS = s => voice() ? { ...tiles(s, 'b'), dir: 'h', q: s.a, tr: s.b } : tiles(s, 'b');
const gap = s => { const T = s.a.split(' '), clean = t => t.replace(/[.,;:!?¿¡…]/g, ''), c = T.map((t, i) => i).filter(i => clean(T[i]).length > 2); if (T.length < 3 || !c.length) return tiles(s, 'a');
  const i = c[Math.random() * c.length | 0], a = clean(T[i]), ban = new Set(s.A.flatMap(x => x.split(' ').map(clean)).map(norm));
  const low = a[0] === a[0].toLowerCase(); const o = uniq(shuf(near(s.u)).flatMap(w => w.a.split(' ').map(clean))).filter(t => t.length > 2 && !ban.has(norm(t)) && (low === (t[0] === t[0].toLowerCase()) || !low)).filter((t, j, A) => A.findIndex(x => norm(x) === norm(t)) === j).slice(0, 3);
  const [pre, post] = T[i].split(a); return { k: 'gap', x: T.slice(0, i).join(' ') + ' ' + pre, y: post + ' ' + T.slice(i + 1).join(' '), b: s.b, opts: shuf([a, ...o.map(t => low ? t : t[0].toUpperCase() + t.slice(1))]), a, full: s.a }; };
const type = w => ({ k: 'type', q: w.b, w: w.a, acc: w.A, sol: w.a, full: w.a });
const origen = W => shuf(W).filter(w => { const o = primas(w.a); return o.length && o.every(x => !x.w.A.some(b => norm(b) === norm(w.a))) && norm(o[0].w.a) !== norm(o[1].w.a); }).slice(0, 2).map(w => { const x = shuf([{ v: L(), w }, ...primas(w.a)])[0]; return { k: 'pick', dir: 'a', or: 1, q: x.w.a, b: w.b, opts: Object.values(VAR).map(v => v.n), a: x.v.n, w: w.a }; });
const rnd = s => { const f = [x => tiles(x, 'a'), x => tiles(x, 'b'), gap, dictS]; return f[Math.random() * f.length | 0](s); };
const ltr = (x, all, m) => m === 1 && L().greek ? { k: 'pick', dir: 'b', lt: 1, q: x.b, opts: shuf([x.a, ...others(all, x, 'a')]), a: x.a, sp: x.w } : { k: 'pick', dir: 'a', lt: 1, q: x.a, ex: x.w, opts: shuf([x.b, ...others(all, x, 'b')]), a: x.b, sp: x.w };

const make = l => {
  const u = L().units[l.u], first = !P().done[l.id], q = [];
  if (l.let.length) {
    const A = l.let; for (let i = 0; i < A.length; i += 4) { const g = A.slice(i, i + 4); if (first) q.push({ k: 'new', lt: 1, ws: g.map(x => [x.a, x.b, x.w, x.m]) }); shuf(g).forEach((x, j) => q.push(ltr(x, A, j % 2))); }
    q.push({ ...match(shuf(A)), lt: 1 }); const ex = A.map(x => ({ a: x.w, b: x.m }));
    if (l.r.length) l.r.forEach((w, i) => q.push(i % 2 ? pick(w, 'a', [...l.r, ...ex]) : { k: 'read', q: w.a, tr: w.b, opts: shuf(uniq([latin(w.a), ...shuf(l.r.filter(x => x !== w).map(x => latin(x.a)))])), a: latin(w.a) }));
    else shuf(ex).slice(0, 4).forEach(w => q.push(pick(w, 'a', ex)));
    return q;
  }
  if (l.rev) {
    const A = u.L.flatMap(x => x.let); if (A.length) { const r = u.L.flatMap(x => x.r), ex = A.map(x => ({ a: x.w, b: x.m }));
      return [...shuf(A).slice(0, 6).map((x, i) => ltr(x, A, i % 2)), { ...match(shuf(A)), lt: 1 }, ...shuf([...r, ...ex]).slice(0, 5).map(w => pick(w, 'a', [...r, ...ex])), match(shuf(ex))]; }
    const W = shuf(u.L.flatMap(x => x.w)), T = shuf(u.L.flatMap(x => x.s.map(s => ({ ...s, u: l.u }))));
    return [match(W), ...T.slice(0, 7).map(rnd), ...W.slice(5, 9).map((w, i) => i % 2 ? type(w) : hearW(w, near(l.u))), ...origen(W), match(W.slice(7))];
  }
  const W = l.w, pool = near(l.u), T = l.s.map(s => ({ ...s, u: l.u }));
  for (let i = 0; i < W.length; i += 3) { let g = W.slice(i, i + 3); if (W.length - i === 4) { g = W.slice(i, i + 4); i++; } if (first) q.push({ k: 'new', ws: g.map(w => [w.a, w.b]) }); shuf(g).forEach((w, j) => q.push([() => pick(w, 'a', pool), () => pick(w, 'b', pool), () => hearW(w, pool), () => pick(w, 'a', pool)][j]())); }
  q.push(match(shuf(W)));
  T.forEach((s, i) => q.push([() => tiles(s, 'a'), () => tiles(s, 'b'), () => gap(s), () => dictS(s), () => tiles(s, 'b')][i % 5]()));
  shuf(W).slice(0, 2).forEach(w => q.push(type(w)));
  return q;
};
const learnt = () => L().lessons.filter(l => P().done[l.id]);
const makePractice = () => {
  const ids = new Set(learnt().map(l => l.id)); let W = L().words.filter(w => ids.has(w.l)); if (W.length < 6) W = L().words.slice(0, 12);
  const due = [...shuf(W)].sort((a, b) => (P().words[wk(a.a)]?.d || 0) - (P().words[wk(b.a)]?.d || 0)).slice(0, 9), T = shuf(L().sents.filter(s => ids.has(s.l))).slice(0, 5);
  return [match(due), ...shuf([...due.map((w, i) => [() => pick(w, 'a', L().words), () => pick(w, 'b', L().words), () => hearW(w, L().words), () => type(w)][i % 4]()), ...T.map(rnd)])];
};

/* ---------- lección ---------- */
let Q = null; // {mode,id,u,q,i,n,err,run,ph,ans,m,lives,t0}
const begin = (mode, x) => {
  $('#dlg').close?.();
  if (mode === 'lesson' && !S.inf && hearts() < 1) return noHearts();
  const q = mode === 'lesson' ? make(x) : makePractice();
  Q = { mode, id: x?.id, q, i: 0, n: q.length, ok: 0, err: 0, run: 0, ph: 'ask', ans: null, t0: Date.now(), lang: L().k };
  show();
};
const reset = () => { Q.ph = 'ask'; Q.ans = null; Q.m = null; };
const promptHTML = e => (e.full || e.q).split(' ').map(t => `<button class="gw" data-g="${esc(t)}">${esc(t)}</button>`).join(' ');
const body = e => {
  const op = o => `<button class="op" data-o="${esc(o)}" aria-pressed="${Q.ans === o}">${esc(o)}</button>`;
  const bub = (h, s) => `<div class="ask">${octo('ok')}<div class="bub">${s ? sayB(s) : ''}<div>${h}</div></div></div>`;
  if (e.k === 'new') return `<h2>${e.lt ? 'Así suenan' : 'Palabras nuevas'}</h2><ul class="words" style="grid-template-columns:minmax(0,1fr)">${e.ws.map(w => `<li>${sayB(e.lt ? w[2] : w[0])}<div><b style="font-size:${e.lt ? 28 : 22}px">${esc(w[0])}</b>${e.lt ? '' : pron(w[0])}</div><div>${e.lt ? `<b>${esc(w[1])}</b><small>${esc(w[2])}: ${esc(w[3])}</small>` : esc(w[1])}</div></li>`).join('')}</ul>`;
  if (e.k === 'pick') { const t = e.or ? '¿En qué variedad se dice así?' : e.lt ? (e.dir === 'a' ? '¿Cómo suena?' : '¿Qué letra suena así?') : e.dir === 'a' ? '¿Qué significa?' : `¿Cómo se dice en ${L().n.toLowerCase()}?`;
    return `<h2>${t}</h2>${bub(`<span style="font-size:${e.lt ? 34 : 24}px">${esc(e.q)}</span>${e.lt ? (e.ex ? `<span class="pr">como en ${esc(e.ex)}</span>` : '') : e.or ? `<span class="pr">${esc(e.b)}</span>` : e.dir === 'a' ? pron(e.q) : ''}`, e.or ? '' : e.dir === 'a' ? e.sp || e.q : '')}<div class="opts">${e.opts.map(op).join('')}</div>`; }
  if (e.k === 'read') return `<h2>¿Cómo se lee?</h2>${bub(`<span style="font-size:32px">${esc(e.q)}</span>`)}<div class="opts">${e.opts.map(op).join('')}</div>`;
  if (e.k === 'hear') return `<h2>¿Qué oyes?</h2><div class="big">${sayB(e.q)}<button class="say slow" data-slow="${esc(e.q)}" aria-label="Escuchar despacio">${ic('slow')}</button></div><div class="opts">${e.opts.map(op).join('')}</div>`;
  if (e.k === 'gap') return `<h2>Completa la frase</h2>${bub(`${esc(e.x)}<u>${Q.ans ? esc(Q.ans) : '&emsp;&emsp;&emsp;'}</u>${esc(e.y)}<span class="pr">${esc(e.b)}</span>`)}<div class="opts">${e.opts.map(op).join('')}</div>`;
  if (e.k === 'tiles') { const A = Q.ans || []; return `<h2>${e.dir === 'h' ? 'Escribe lo que oyes' : e.dir === 'a' ? (L().hablas ? 'Pásalo al castellano' : 'Traduce al español') : `${L().hablas ? 'Pásalo' : 'Traduce'} al ${L().n.toLowerCase()}`}</h2>${e.dir === 'h' ? `<div class="big">${sayB(e.q)}<button class="say slow" data-slow="${esc(e.q)}" aria-label="Escuchar despacio">${ic('slow')}</button></div>` : bub(e.dir === 'a' ? promptHTML(e) + pron(e.q) : esc(e.q), e.dir === 'a' ? e.q : '')}${e.dir === 'a' ? '<p id="gloss" aria-live="polite">Toca una palabra para ver una pista.</p>' : ''}
    <div class="line" aria-label="Tu respuesta">${A.map((i, n) => `<button class="tk" data-un="${n}">${esc(e.t[i])}</button>`).join('')}</div><div class="bank">${e.t.map((t, i) => `<button class="tk ${A.includes(i) ? 'used' : ''}" data-t="${i}" id="t${i}">${esc(t)}</button>`).join('')}</div>`; }
  if (e.k === 'type') { const R = L().greek ? ['ςερτυθιοπ', 'ασδφγηξκλ', 'ζχψωβνμ', 'άέήίόύώ;'] : null;
    return `<h2>Escríbelo en ${L().n.toLowerCase()}</h2>${bub(esc(e.q))}<input type="text" id="typed" aria-label="Tu respuesta" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" ${R && matchMedia('(pointer:coarse)').matches ? 'inputmode="none"' : ''} value="${esc(Q.ans || '')}" placeholder="Escribe aquí"><div class="kb">${R ? R.map(r => `<div>${[...r].map(c => `<button data-c="${c}">${c}</button>`).join('')}</div>`).join('') + '<div><button class="w" data-c=" ">espacio</button><button class="w" data-c="del">borrar</button></div>' : `<div>${L().teclas.split(' ').map(c => `<button data-c="${c}">${c}</button>`).join('')}</div>`}</div>${R ? '<p class="pr">Con teclado físico escribe en letras latinas y se convierten: a en α, h en η, w en ς, v en ω.</p>' : ''}`; }
  const M = Q.m ||= { d: [], s: null, bad: null }, c = (s, i) => `<button class="op ${M.d.includes(i) ? 'off' : ''} ${M.bad?.includes(s + i) ? 'bad' : ''}" ${M.d.includes(i) ? 'disabled' : ''} data-m="${s}${i}" aria-pressed="${M.s === s + i}">${esc(e.p[i][s === 'l' ? 0 : 1])}</button>`;
  return `<h2>Empareja</h2><div class="opts m">${e.l.map((x, i) => c('l', x) + c('r', e.r[i])).join('')}</div>`;
};
const ready = e => e.k === 'new' ? true : e.k === 'match' ? false : Array.isArray(Q.ans) ? Q.ans.length > 0 : !!(Q.ans && Q.ans.trim());
const show = (keep) => {
  const el = $('#les'), e = Q.q[Q.i]; el.hidden = false; document.body.style.overflow = 'hidden';
  const h = Q.mode === 'lesson' ? `<span class="st" style="color:var(--pink)" aria-label="Vidas">${ic('heart', 1)}${S.inf ? '<span style="font:700 26px/1 system-ui">∞</span>' : hearts()}</span>` : '';
  const old = keep && $('.lb')?.scrollTop, foc = keep && document.activeElement?.id;
  let foot = '';
  if (Q.ph === 'ask') foot = `<div>${e.k === 'new' || e.k === 'match' ? '' : `<button class="skip" data-skip>${e.k === 'hear' || e.dir === 'h' ? 'No puedo escuchar' : 'No lo sé'}</button>`}${e.k === 'match' ? '' : `<button class="btn" id="go" ${ready(e) ? '' : 'disabled'}>${e.k === 'new' ? 'Continuar' : 'Comprobar'}</button>`}</div>`;
  else foot = `<div role="status"><p><b>${Q.ph === 'ok' ? ['¡Muy bien!', '¡Eso es!', '¡Perfecto!', '¡Así se hace!'][Q.i % 4] : 'Casi. La respuesta es:'}</b>${Q.msg}</p><button class="btn" id="go">Continuar</button></div>`;
  el.innerHTML = `<div class="lh"><button class="x" data-quit aria-label="Salir de la lección">${ic('x')}</button><div class="bar" role="progressbar" aria-label="Progreso" aria-valuenow="${Q.ok}" aria-valuemax="${Q.n}"><i style="width:${Q.ok / Q.n * 100}%"></i></div>${h}</div><div class="lb"><div>${body(e)}</div></div><div class="lf ${Q.ph === 'ask' ? '' : Q.ph}">${foot}</div>`;
  if (old) $('.lb').scrollTop = old;
  if (Q.ph !== 'ask') { el.querySelectorAll('.lb button:not(.say):not(.gw),.lb input').forEach(b => { b.disabled = true; const o = b.dataset.o; if (o && o === e.a) b.classList.add('good'); else if (o && o === Q.ans) b.classList.add('bad'); }); $('#go').focus({ preventScroll: true }); }
  else if (e.k === 'type') { const t = $('#typed'); t.focus({ preventScroll: true }); }
  else if (foc) document.getElementById(foc)?.focus({ preventScroll: true });
  if (!keep) { if (e.k === 'hear' || e.dir === 'h') say(e.q); else if (e.dir === 'a') say(e.sp || e.q); }
};
const verdict = (ok, msg = '') => {
  const e = Q.q[Q.i]; Q.ph = ok ? 'ok' : 'no'; Q.msg = msg; mark(e.w, ok);
  if (ok) { Q.ok++; Q.run++; beep([[660, 0], [880, .09]]); }
  else { Q.err++; Q.run = 0; beep([[220, 0], [170, .13]]); Q.q.push(e.k === 'pick' || e.k === 'hear' || e.k === 'gap' ? { ...e, opts: shuf(e.opts) } : e); if (Q.mode === 'lesson') loseHeart(); }
  save(); if (e.k === 'tiles' && e.dir !== 'a' || e.k === 'type' || e.k === 'gap') say(e.full); show(1);
};
const check = () => {
  const e = Q.q[Q.i];
  if (e.k === 'new') { Q.ok++; return advance(); }
  if (e.k === 'tiles' || e.k === 'type') {
    const g = e.k === 'tiles' ? Q.ans.map(i => e.t[i]).join(' ') : Q.ans, lax = s => L().vr ? norm(s).replace(/[- ]/g, '') : L().latina ? norm(s).replace(/7/g, 'h').replace(/[9q]/g, 'k').replace(/3/g, '').replace(/ou/g, 'u').replace(/sh/g, 'ch') : norm(s), ok = e.acc.some(a => lax(noPar(a)) === lax(g));
    const pr = !ok && e.k === 'type' && primas(e.w).find(x => x.w.A.some(a => lax(noPar(a)) === lax(g)));
    if (pr) return verdict(true, `Así se dice en ${pr.v.n.toLowerCase()}. En ${L().n.toLowerCase()}, ${esc(e.sol)}`);
    let m = ok ? '' : esc(e.sol);
    if (e.dir === 'h') m += (m ? '<br>' : '') + esc(e.tr);
    if (ok && e.k === 'type') { const lo = s => s.toLowerCase().replace(/[.,;:!?¿¡]/g, '').trim().normalize('NFC'); if (!e.acc.some(a => lo(noPar(a)) === lo(g))) m = 'Fíjate en la escritura exacta: ' + esc(e.sol); }
    if (e.k === 'type' && !e.or && tambien(e.w)) m += (m ? '<br>' : '') + esc(tambien(e.w));
    if (ok && e.acc.length > 1 && !m && L().k === 'sh' && e.dir !== 'a') m = 'También: ' + e.acc.filter(a => norm(a) !== norm(g)).map(esc).join(' · ');
    return verdict(ok, m);
  }
  const ok = Q.ans === e.a; verdict(ok, (ok ? '' : esc(e.a)) + (e.w && !e.or && e.k === 'pick' && tambien(e.w) ? (ok ? '' : '<br>') + esc(tambien(e.w)) : '') + (e.tr ? (ok ? '' : '<br>') + 'Significa: ' + esc(e.tr) : '') + (e.k === 'gap' && !ok ? '<br>' + esc(e.full) : ''));
};
const advance = () => {
  if (Q.mode === 'lesson' && !S.inf && Q.ph === 'no' && S.hearts < 1) { quit(); return noHearts(); }
  if (++Q.i >= Q.q.length) return finish();
  reset(); show();
};
const finish = () => {
  const perfect = !Q.err, xp = (Q.mode === 'practice' ? 10 : 15) + (perfect ? 5 : 0), d = dayK(), before = S.days[d] || 0;
  if (Q.mode === 'lesson') { P().done[Q.id] = (P().done[Q.id] || 0) + 1; P().last = Q.id; }
  if (Q.mode === 'practice' && S.hearts < MAXH) S.hearts++;
  S.xp += xp; S.days[d] = before + xp; if (perfect) S.perf++;
  save(); beep([[523, 0], [659, .12], [784, .24], [1047, .36]]);
  const s = Math.round((Date.now() - Q.t0) / 1000), acc = Math.round(Q.n / (Q.n + Q.err) * 100), goal = before < S.goal && S.days[d] >= S.goal;
  $('#les').innerHTML = `<div class="lb"><div class="end">${octo('yay')}<h2>${perfect ? '¡Sin un solo fallo!' : '¡Lección completada!'}</h2><p>${goal ? 'Has cumplido tu objetivo de hoy. ' : ''}Llevas ${streak()} ${streak() === 1 ? 'día' : 'días'} de racha.${Q.mode === 'practice' ? ' Repasar te devuelve una vida.' : ''}</p><div class="nums"><div><b>+${xp}</b>puntos</div><div><b>${acc} %</b>de acierto</div><div><b>${Math.floor(s / 60)}:${String(s % 60).padStart(2, 0)}</b>de tiempo</div></div></div></div><div class="lf"><div><button class="btn" id="fin">Continuar</button></div></div>`;
  $('#fin').onclick = quit; $('#fin').focus(); Q.over = 1;
};
const quit = () => { Q = null; synth?.cancel(); $('#les').hidden = true; $('#les').innerHTML = ''; document.body.style.overflow = ''; $('#dlg').close?.(); render(); if (page() === 'camino') setTimeout(() => $('.node.now')?.scrollIntoView({ block: 'center' }), 30); };

/* ---------- diálogos ---------- */
const box = h => { const d = $('#dlg'); d.innerHTML = h; if (!d.open) d.showModal(); d.scrollTop = 0; };
const noHearts = () => { const m = Math.max(1, Math.ceil((HMS - (Date.now() - S.hAt)) / 6e4)); box(`<h2>Te has quedado sin vidas</h2><p>La siguiente llega en ${m} min. También puedes repasar para ganar una ahora, o activar las vidas infinitas en tu perfil.</p><div class="row"><button class="btn" data-practice>Repasar y ganar una vida</button><button class="btn b2" data-close>Volver</button></div>`); };
const langBox = () => box(`<h2>¿Qué quieres aprender?</h2><div class="langs">${Object.values(LANGS).map(l => { const d = Object.keys(S.c[l.k]?.done || {}).length; return `<button data-lang="${l.k}" aria-pressed="${S.lang === l.k}"><b>${l.hola}</b>${l.full}${l.vars ? ': asturiano, leonés y mirandés' : ''}<br><small>${d ? `${d} de ${l.lessons.length}` : l.lessons.length} lecciones</small></button>`; }).join('')}</div>`);
const wordLi = w => `<li>${sayB(w.a)}<div><b>${esc(w.A.join(' / '))}</b>${pron(w.a)}<small>${esc(w.b)}${tambien(w.a) ? `<br>${esc(tambien(w.a))}` : ''}</small></div>${P().words[wk(w.a)] ? `<span class="bar" title="Memoria: ${P().words[wk(w.a)].b} de 5"><i style="width:${P().words[wk(w.a)].b * 20}%"></i></span>` : ''}</li>`;
const guide = i => { const u = L().units[i], w = u.L.flatMap(l => l.w); box(`<h2>${u.t}</h2><ul>${u.tip.map(t => `<li>${esc(t)}</li>`).join('')}</ul>${w.length ? `<h3>Palabras de la unidad</h3><ul class="words">${w.map(wordLi).join('')}</ul>` : ''}<div class="row"><button class="btn" data-close>Entendido</button></div>`); };
const lessonBox = l => { const n = P().done[l.id] || 0; box(`<h2>${esc(l.t)}</h2><p>${l.rev ? `Mezcla de todo lo que has visto en «${L().units[l.u].t}».` : l.let.length ? l.let.map(x => `<b>${esc(x.a)}</b>`).join(' &nbsp; ') : l.w.map(w => esc(w.a)).join(', ') + '.'}</p>${n ? `<p style="margin-top:8px">La has completado ${n} ${n === 1 ? 'vez' : 'veces'}.</p>` : ''}<div class="row"><button class="btn" data-start="${l.id}">${n ? 'Repetir' : 'Empezar'}</button><button class="btn b2" data-close>Cerrar</button></div>`); };

/* ---------- páginas ---------- */
const page = () => { const h = location.hash.slice(1); return ['camino', 'letras', 'palabras', 'perfil'].includes(h) ? h : 'camino'; };
const mix = t => { const a = [11, 127, 165], b = [8, 20, 62]; return `rgb(${a.map((x, i) => Math.round(x + (b[i] - x) * Math.pow(t, .75))).join()})`; };
const vCamino = () => {
  const nx = nextL(), n = L().units.length;
  return `<section class="hero">${scene(L().k)}<div class="wrap" style="color:light-dark(#0b2447,#fff)"><h1>${L().full}</h1><p>${nx ? `Te toca: ${esc(L().units[nx.u].t)}, ${esc(nx.t[0].toLowerCase() + nx.t.slice(1))}` : 'Has llegado al fondo del mar. ¡Enhorabuena!'}</p>${nx ? `<button class="btn" data-start="${nx.id}">${learnt().length ? 'Continuar' : 'Empezar'}</button>` : '<button class="btn" data-practice>Repasar</button>'}${L().vr ? `<label class="hab" for="vr">Elige tu variedad<select id="vr">${Object.entries(VAR).map(([k, v]) => `<option value="${k}" ${v === L() ? 'selected' : ''}>${v.n} (${v.en})</option>`).join('')}</select></label>` : ''}${L().hablas ? `<label class="hab" for="hab">Así suena en${habSel('hab')}</label>` : ''}</div></section>` +
  L().units.map((u, i) => {
    const c = u.L.filter(l => P().done[l.id]).length;
    return `<section class="unit" style="background:linear-gradient(${mix(i / n)},${mix((i + 1) / n)})"><div class="wrap"><div class="info"><p>Unidad ${i + 1}, a ${(i + 1) * 10} metros</p><h2>${u.t}</h2><p>${u.goal}</p><p style="margin-top:6px">${c} de ${u.L.length} lecciones</p><button class="gd" data-guide="${i}">${ic('book')}Guía</button>${art(u.art)}</div>
    <div class="path">${u.L.map((l, j) => { const d = P().done[l.id], now = l === nx, k = now ? 'now' : d ? 'done' : ''; return `<button class="node ${k}" style="--x:${[0, 44, 22, -36, -10][(j + i) % 5]}px" data-node="${l.id}"><span>${ic(d && !now ? 'check' : l.rev ? 'cup' : 'star')}</span>${now ? octo('ok', 'oc') : ''}${esc(l.t)}</button>`; }).join('')}</div></div></section>`;
  }).join('') + `<footer><div class="wrap">Todas las lecciones están abiertas: empieza por donde quieras. Los cursos se han creado con inteligencia artificial y todavía no los ha revisado ningún hablante nativo, así que pueden contener errores, sobre todo los de aragonés, aranés, dariya, leonés y mirandés. ${L().vr ? 'El asturiano sigue la norma de su Academia; el leonés, las hablas occidentales, porque no tiene norma oficial, y el mirandés, su convención ortográfica. El extremeño y el cántabro son hablas emparentadas que no están en este curso. ' : ''}${L().k === 'arg' ? 'El aragonés sigue la ortografía de la Academia Aragonesa de la Lengua (2023), con una forma general y variantes de varias zonas. ' : ''}${voice() ? '' : `${L().hablas || L().latina || L().vr || L().k === 'arg' ? 'Los navegadores no tienen' : 'Este navegador no tiene'} voz en ${L().n.toLowerCase()}, así que los ejercicios de escucha se sustituyen por otros.`}</div></footer>`;
};
const SIB = { s: 'seseo', z: 'ceceo', d: 'distingue s y z' }, FR = 'Er beçino compra pêccao, hamón y lexe pa çu caça.';
const vHablas = () => `<h2>Una frase en las ocho provincias</h2><p class="lead"><b>${FR}</b><br>El vecino compra pescado, jamón y leche para su casa.</p><p class="lead">Se escribe igual en todas partes y suena distinto. La h es una jota suave; ɛ, ɔ y æ son una e, una o y una a muy abiertas. Es una guía aproximada: en cada pueblo puede cambiar.</p><ul class="words">${HAB.map(h => `<li><div><b>${h.p}: ${h.z}</b><span class="pr">${esc(suena(FR, h))}</span><small>${[SIB[h.s], h.ab ? 'vocales abiertas' : 's aspirada', h.sh ? 'ch suave, como sh' : '', h.j ? 'jota suave' : 'jota fuerte'].filter(Boolean).join(', ')}</small></div></li>`).join('')}</ul>`;
const vPrimas = () => `<h2>La misma frase en las tres</h2><ul class="words">${[2, 5, 6].map(u => L().sents.map((s, i) => [s, i]).filter(([s]) => s.u === u)[u === 5 ? 10 : u === 6 ? 0 : 5]).map(([s, i]) => `<li><div>${Object.values(VAR).map(v => `<span style="display:block"><b>${esc(v.sents[i].a)}</b> <span class="pr" style="display:inline">${v.n}</span></span>`).join('')}<small>${esc(s.b)}</small></div></li>`).join('')}</ul>`;
const vLetras = () => `<div class="wrap page"><h1>${L().greek ? 'El alfabeto griego' : 'Letras y sonidos'}</h1><p class="lead">${L().greek ? 'Cada letra con su sonido y una palabra de ejemplo.' : 'Lo que se escribe o suena distinto que en castellano.'}${voice() ? ' Toca una tarjeta para oír el ejemplo.' : ''}</p>${L().units[0].L.filter(l => l.let.length).map(l => `<h2>${esc(l.t)}</h2><div class="letters">${l.let.map(x => `<button data-say="${esc(x.w)}"><b>${esc(x.a)}</b>${esc(x.b)}<small>${esc(x.w)}: ${esc(x.m)}</small></button>`).join('')}</div>`).join('')}${L().hablas ? vHablas() : ''}${L().vr ? vPrimas() : ''}<h2>Para tener en cuenta</h2><ul>${L().units[0].tip.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>`;
let find = '', all = false;
const wordsList = () => { const ids = new Set(learnt().map(l => l.id)), f = norm(find), W = L().words.filter(w => (all || f || ids.has(w.l)) && (!f || norm(w.A.join(' ') + ' ' + w.b).includes(f))); return W.length ? W.map(wordLi).join('') : `<li>${f ? 'No hay ninguna palabra así en el curso.' : 'Aún no has aprendido palabras. Completa una lección o mira todas las del curso.'}</li>`; };
const vPalabras = () => { const due = Object.values(P().words).filter(w => w.d < Date.now()).length; return `<div class="wrap page"><h1>Tus palabras</h1><p class="lead">${due ? `${due} ${due === 1 ? 'palabra necesita' : 'palabras necesitan'} un repaso.` : 'Todo al día.'} La barra indica cuánto la recuerdas.</p><div class="tools"><input type="search" id="find" aria-label="Buscar palabra" placeholder="Buscar en ${L().n.toLowerCase()} o español" value="${esc(find)}"><button class="btn b2" id="allw" aria-pressed="${all}">${all ? 'Ver solo las aprendidas' : `Ver las ${L().words.length} del curso`}</button><button class="btn" data-practice>Repasar</button></div><ul class="words" id="wl">${wordsList()}</ul></div>`; };
const vPerfil = () => {
  const wk = [6, 5, 4, 3, 2, 1, 0].map(ago), mx = Math.max(S.goal, ...wk.map(d => S.days[dayK(d)] || 0)), today = S.days[dayK()] || 0, nl = Object.values(S.c).reduce((a, c) => a + Object.keys(c.done).length, 0), nw = Object.values(S.c).reduce((a, c) => a + Object.keys(c.words).length, 0), lg = Object.values(S.c).filter(c => Object.keys(c.done).length).length;
  const ach = [['Primer chapuzón', 'Completa una lección', nl, 1], ['Buceo diario', 'Racha de 7 días', streak(), 7], ['Pesca de palabras', 'Practica 100 palabras', nw, 100], ['Sin despeinarse', '10 lecciones sin fallos', S.perf, 10], ['Ocho brazos', 'Empieza 3 idiomas', lg, 3], ['Fondo marino', 'Consigue 1000 puntos', S.xp, 1000]];
  return `<div class="wrap page"><h1>Tu progreso</h1><div class="nums" style="margin-top:18px"><div><b>${streak()}</b>días de racha</div><div><b>${S.xp}</b>puntos</div><div><b>${nl}</b>lecciones</div><div><b>${today}/${S.goal}</b>objetivo de hoy</div></div>
  <h2>Esta semana</h2><div class="week">${wk.map(d => { const v = S.days[dayK(d)] || 0; return `<div>${v || ''}<i style="height:${v / mx * 110}px"></i>${d.toLocaleDateString('es', { weekday: 'short' })}</div>`; }).join('')}</div>
  <h2>Logros</h2><div class="ach">${ach.map(([t, d, v, m]) => `<div><b>${t}</b><br><small>${d}: ${v >= m ? 'conseguido' : `${v} de ${m}`}</small><div class="bar"><i style="width:${Math.min(100, v / m * 100)}%"></i></div></div>`).join('')}</div>
  <h2>Ajustes</h2><div class="set"><label for="goal">Objetivo diario<select id="goal">${[15, 30, 50, 100].map(g => `<option value="${g}" ${S.goal === g ? 'selected' : ''}>${g} puntos</option>`).join('')}</select></label><label for="o-inf">Vidas infinitas<input type="checkbox" id="o-inf" ${S.inf ? 'checked' : ''}></label><label for="o-sfx">Efectos de sonido<input type="checkbox" id="o-sfx" ${S.sfx ? 'checked' : ''}></label><label for="o-pr">Pronunciación bajo el griego, el andaluz y el dariya<input type="checkbox" id="o-pr" ${S.pr ? 'checked' : ''}></label></div>
  <div class="row"><button class="btn b2" id="wipe">Borrar mi progreso</button></div></div>`;
};
const render = () => {
  const p = page(); $('#lang').textContent = L().n;
  $('#nav').innerHTML = [['camino', 'path', 'Camino'], ['letras', 'abc', 'Letras'], ['palabras', 'book', 'Palabras'], ['perfil', 'user', 'Perfil']].map(([h, i, t]) => `<a href="#${h}" ${p === h ? 'aria-current="page"' : ''}>${ic(i)}${t}</a>`).join('');
  $('#stats').innerHTML = `<span class="st" style="color:light-dark(#b34700,#ffb066)" title="Racha" aria-label="Racha: ${streak()} días">${ic('fire', 1)}${streak()}</span><span class="st" style="color:light-dark(#0a5fb4,#8cc6ff)" title="Puntos" aria-label="${S.xp} puntos">${ic('drop', 1)}${S.xp}</span><span class="st" style="color:light-dark(#d6156c,#ff86b8)" title="Vidas" aria-label="Vidas">${ic('heart', 1)}${S.inf ? '<span style="font:700 26px/1 system-ui">∞</span>' : hearts()}</span>`;
  $('#main').innerHTML = { camino: vCamino, letras: vLetras, palabras: vPalabras, perfil: vPerfil }[p]();
};

/* ---------- eventos ---------- */
const GK = { a:'α', b:'β', g:'γ', d:'δ', e:'ε', z:'ζ', h:'η', u:'θ', i:'ι', k:'κ', l:'λ', m:'μ', n:'ν', j:'ξ', o:'ο', p:'π', r:'ρ', s:'σ', t:'τ', y:'υ', f:'φ', x:'χ', c:'ψ', v:'ω', w:'ς', á:'ά', é:'έ', í:'ί', ó:'ό', ú:'θ' };
const byId = id => L().lessons.find(l => l.id === id);
document.addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.say) return say(d.say); if (d.slow) return say(d.slow, .55);
  if (d.g) { const g = L().gl[norm(d.g)]; say(d.g); $('#gloss').textContent = g ? `${d.g.replace(/[.,;!?]/g, '')}: ${g}` : 'Esta es un nombre o se parece al español.'; return; }
  if ('close' in d) return $('#dlg').close(); if ('practice' in d) return begin('practice');
  if (d.guide) return guide(+d.guide); if (d.start) return begin('lesson', byId(d.start));
  if (d.node) { return lessonBox(byId(d.node)); }
  if (d.lang) { S.lang = d.lang; P(); save(); find = ''; $('#dlg').close(); render(); scrollTo(0, 0); return; }
  if (b.id === 'lang') return langBox();
  if (b.id === 'allw') { all = !all; return render(); }
  if (b.id === 'wipe') return box(`<h2>¿Borrar todo tu progreso?</h2><p>Se eliminan puntos, racha, lecciones y palabras de todos los idiomas. No se puede deshacer.</p><div class="row"><button class="btn" id="wipe2">Borrar todo</button><button class="btn b2" data-close>Cancelar</button></div>`);
  if (b.id === 'wipe2') { S = { ...fresh(), free: 1, era: Date.now(), lang: S.lang }; save(); $('#dlg').close(); return render(); }
  if (!Q || Q.over) return;
  if ('quit' in d) return Q.i ? box('<h2>¿Lo dejas aquí?</h2><p>Si sales ahora, esta lección no cuenta.</p><div class="row"><button class="btn" data-close>Seguir con la lección</button><button class="btn b2" id="bye">Salir</button></div>') : quit();
  if (b.id === 'bye') return quit();
  if (b.id === 'go') return Q.ph === 'ask' ? check() : advance();
  const e = Q.q[Q.i]; if (Q.ph !== 'ask') return;
  if ('skip' in d) { if (e.k === 'hear' || e.dir === 'h') { Q.ok++; return advance(); } return verdict(false, esc(e.sol || e.a)); }
  if (d.o) { Q.ans = d.o; if (e.dir === 'b' && !e.lt) say(d.o); return show(1); }
  if (d.t) { Q.ans = [...(Q.ans || []), +d.t]; if (e.dir !== 'a') say(e.t[d.t]); return show(1); }
  if (d.un) { Q.ans = Q.ans.filter((_, i) => i !== +d.un); return show(1); }
  if (d.c) { const t = $('#typed'), s = t.selectionStart, z = t.selectionEnd; d.c === 'del' ? t.setRangeText('', s === z ? Math.max(0, s - 1) : s, z, 'end') : t.setRangeText(d.c, s, z, 'end'); t.focus(); t.dispatchEvent(new Event('input', { bubbles: true })); return; }
  if (d.m) { const M = Q.m, i = +d.m.slice(1); M.bad = null; if (d.m[0] === 'l' && !e.lt) say(e.p[i][0]);
    if (!M.s || M.s[0] === d.m[0]) M.s = d.m;
    else if (+M.s.slice(1) === i) { M.d.push(i); M.s = null; if (!e.lt) mark(e.p[i][0], true); beep([[700, 0]]); }
    else { M.bad = [M.s, d.m]; M.s = null; beep([[200, 0]]); }
    if (M.d.length === e.p.length) return verdict(true); show(1); }
});
document.addEventListener('input', ev => {
  const t = ev.target;
  if (t.id === 'typed' && Q) { if (L().greek) { const p = t.selectionStart, v = [...t.value].map(c => GK[c.toLowerCase()] || c).join(''); if (v !== t.value) { t.value = v; t.setSelectionRange(p, p); } } Q.ans = t.value; $('#go').disabled = !t.value.trim(); }
  if (t.id === 'find') { find = t.value; $('#wl').innerHTML = wordsList(); }
});
document.addEventListener('change', ev => { const t = ev.target, m = { 'o-inf': 'inf', 'o-sfx': 'sfx', 'o-pr': 'pr' }[t.id]; if (m) S[m] = t.checked; else if (t.id === 'goal') S.goal = +t.value; else if (t.id === 'hab') S.hab = t.value; else if (t.id === 'vr') { S.vr = t.value; find = ''; } else return; save(); const f = t.id; render(); document.getElementById(f)?.focus(); });
document.addEventListener('keydown', ev => {
  if (!Q || Q.over || $('#dlg').open) return;
  if (ev.key === 'Enter' && ev.target.id === 'typed' && Q.ph === 'ask') { ev.preventDefault(); if (ready(Q.q[Q.i])) check(); }
  else if (ev.key === 'Enter' && ev.target.tagName !== 'BUTTON' || ev.key === 'Enter' && ev.target.dataset?.o) { const g = $('#go'); if (g && !g.disabled) { ev.preventDefault(); g.click(); } }
  else if (/^[1-4]$/.test(ev.key) && ev.target.id !== 'typed') document.querySelectorAll('#les [data-o]')[ev.key - 1]?.click();
  else if (ev.key === 'Escape') $('[data-quit]')?.click();
});
addEventListener('hashchange', () => { if (!Q) { render(); scrollTo(0, 0); } });
setInterval(() => { if (!Q && S.hearts < MAXH) { const h = S.hearts; if (hearts() !== h) { store(); if (!document.activeElement || document.activeElement === document.body) render(); } } }, 15000);

/* ---------- arranque ---------- */
const start = d => { render(); if (d?.q) { Q = d.q; S.lang = Q.lang; show(1); } else if (!S.lang) langBox(); };
window.claude?.hot?.snapshot?.(() => Q && !Q.over ? { q: Q } : {});
if (window.claude?.hot?.ready) window.claude.hot.ready(start); else start(window.claude?.hot?.data);
(async () => { // progreso guardado en la cuenta de cada persona
  try {
    const [db, user] = await Promise.all([window.claude?.use?.('db'), window.claude?.use?.('user')]); if (!db || !user) return;
    const ref = db.doc(`data/users/${await user.id()}/progress`), snap = await ref.get();
    if (!snap.exists && snap.metadata?.fromCache) return;
    if (snap.exists) { const had = S.lang; S = merge(S, JSON.parse(JSON.stringify(snap.data()))); store(); if (!Q) { if (!had && S.lang) $('#dlg').close(); render(); } }
    let busy = false, again = false;
    saved = async () => { if (busy) { again = true; return; } busy = true; try { await ref.set(JSON.parse(JSON.stringify(S))); } catch {} busy = false; if (again) { again = false; saved(); } };
    saved();
  } catch {}
})();
}
