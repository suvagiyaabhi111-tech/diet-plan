(function () {
'use strict';

/* ---------- picture library (files in img/) ---------- */
const LIB = {
  warm_water: 'Warm water', buttermilk: 'Buttermilk', night_powder: 'Night powder',
  tea_mint_elaichi: 'Mint elaichi tea', tea_saunf_jeera_coriander: 'Green herbal tea', tea_ginger_mint: 'Ginger mint tea',
  tea_saunf_coriander: 'Saunf coriander tea', tea_mint_ginger_elaichi: 'Mint ginger tea', tea_saunf_jeera: 'Saunf jeera tea', tea_coriander_mint: 'Coriander mint tea',
  juice_abc: 'ABC juice', juice_abc_2: 'ABC juice', juice_abc_3: 'ABC juice', juice_lauki_pudina: 'Lauki pudina juice', juice_cucumber_mint: 'Cucumber mint juice',
  juice_lauki_mint: 'Lauki mint juice', juice_cucumber_lemon: 'Cucumber lemon juice',
  fruit_papaya: 'Papaya', fruit_dragon: 'Dragon fruit', fruit_apple: 'Apple', fruit_kiwi: 'Kiwi', fruit_strawberry_apple: 'Strawberries',
  fruit_papaya_kiwi: 'Papaya + kiwi', fruit_mixed: 'Mixed fruits',
  sprouts_bhel: 'Sprouts bhel', sprouts_bhel_bowl: 'Sprouts bhel bowl', moong_dal_chilla: 'Moong dal chilla', millet_khichdi: 'Millet khichdi',
  oats_chilla: 'Oats chilla', quinoa_pulao: 'Quinoa pulao', dal_rice: 'Dal rice', makhana_chaat: 'Makhana chaat',
  sattu_drink: 'Sattu drink', chia_water: 'Chia seed water', lemon_water: 'Lemon water', roasted_makhana: 'Roasted makhana',
  sweet_potato_chaat: 'Sweet potato chaat', chana_chaat: 'Chana chaat',
  quinoa_khichdi: 'Quinoa khichdi', cucumber_roti: 'Roti + sabzi', lauki_sabzi: 'Lauki sabzi', oats_khichdi: 'Oats khichdi',
  besan_chilla: 'Besan chilla', oats_chilla_veg: 'Oats + mixed veg', idli_sambar: 'Idli',
  seed_flax: 'Flax seeds', seed_pumpkin: 'Pumpkin seeds', seed_sunflower: 'Sunflower seeds', seed_sesame: 'Sesame seeds',
  p_chilla: 'Chillas', p_khichdi: 'Khichdi / pulao', p_bhel: 'Bhel / chaat', p_dalrice: 'Dal rice plate', p_roti: 'Rotis', p_sabzi: 'Sabzi', p_soup: 'Soup'
};
const IC = {
  check: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg>',
  ok: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.8 2.8L16.3 9.5"/></svg>',
  edit: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/></svg>',
  image: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="m20.5 16-5-5-8 8.5"/></svg>',
  chev: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>',
  share: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3.5M8 7.5l4-4 4 4"/><path d="M6.5 10.5H5.5A1.5 1.5 0 0 0 4 12v7a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-7a1.5 1.5 0 0 0-1.5-1.5h-1"/></svg>',
  glass: '<svg viewBox="0 0 24 30" width="20" height="26" aria-hidden="true"><path d="M4 3h16l-2.2 24H6.2z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>'
};
const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const WDL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MO = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const KEY_RE = /^[A-Za-z][A-Za-z0-9_]{0,31}$/;
const DEFAULT_SLOTS = [
  { key: 'early', label: 'Early Morning', time: '6:30 – 7:00 AM', start: '06:30', end: '07:00', note: '' },
  { key: 'tea', label: 'Herbal Tea', time: '7:00 – 7:30 AM', start: '07:00', end: '07:30', note: '' },
  { key: 'juice', label: 'Vegetable Juice', time: '7:30 – 7:45 AM', start: '07:30', end: '07:45', note: '' },
  { key: 'breakfast', label: 'Breakfast', time: '8:00 – 9:00 AM', start: '08:00', end: '09:00', note: 'Only fruits + seeds' },
  { key: 'beforeLunch', label: 'Before Lunch', time: '12:30 PM', start: '12:30', end: '12:45', note: 'Compulsory' },
  { key: 'lunch', label: 'Lunch', time: '12:45 – 1:30 PM', start: '12:45', end: '13:30', note: 'Light & nourishing' },
  { key: 'evening', label: 'Evening', time: '4:00 – 5:00 PM', start: '16:00', end: '17:00', note: 'Rotate daily' },
  { key: 'dinner', label: 'Dinner', time: '7:00 – 8:00 PM', start: '19:00', end: '20:00', note: 'Rotate as below' },
  { key: 'bedtime', label: 'Bedtime', time: '9:30 – 10:00 PM', start: '21:30', end: '22:00', note: '' }
];
const PIC_RE = /^[a-z0-9]{6,40}$/;

/* ---------- storage on this phone (IndexedDB, with a memory fallback) ---------- */
const store = (function () {
  let dbp = null;
  const mem = new Map();
  let memOnly = false;
  function open() {
    if (dbp) return dbp;
    dbp = new Promise((resolve, reject) => {
      try {
        const r = indexedDB.open('diet-plan', 1);
        r.onupgradeneeded = () => r.result.createObjectStore('kv');
        r.onsuccess = () => resolve(r.result);
        r.onerror = () => reject(r.error);
      } catch (e) { reject(e); }
    }).catch((e) => { memOnly = true; throw e; });
    return dbp;
  }
  async function run(mode, fn) {
    if (memOnly) throw new Error('memory');
    const db = await open();
    return new Promise((resolve, reject) => {
      const t = db.transaction('kv', mode); const req = fn(t.objectStore('kv'));
      t.oncomplete = () => resolve(req ? req.result : undefined);
      t.onerror = () => reject(t.error); t.onabort = () => reject(t.error);
    });
  }
  return {
    get: (k) => run('readonly', (os) => os.get(k)).catch(() => mem.get(k)),
    set: (k, v) => run('readwrite', (os) => os.put(v, k)).catch(() => { mem.set(k, v); }),
    del: (k) => run('readwrite', (os) => os.delete(k)).catch(() => { mem.delete(k); }),
    keys: () => run('readonly', (os) => os.getAllKeys()).catch(() => Array.from(mem.keys())),
    isMemory: () => memOnly
  };
})();

/* ---------- state ---------- */
const S = {
  ready: false, plans: [], logs: {}, settings: {}, picUrl: {},
  tab: 'today', planId: null, dayIdx: 0, pickedOn: null,
  sheet: null, edit: null, confirmDel: null, confirmRestore: null, imgCache: {}
};
const standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;

/* ---------- helpers ---------- */
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (n, a, b) => Math.min(Math.max(n, a), b);
const pad2 = (n) => String(n).padStart(2, '0');
function todayStr() { const d = new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
const isDate = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s);
const utc = (s) => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); };
function addDays(s, n) { const t = new Date(utc(s) + n * 86400000); return t.getUTCFullYear() + '-' + pad2(t.getUTCMonth() + 1) + '-' + pad2(t.getUTCDate()); }
const diffDays = (a, b) => Math.round((utc(b) - utc(a)) / 86400000);
function parts(s) { const t = new Date(utc(s)); return { wd: t.getUTCDay(), d: t.getUTCDate(), m: t.getUTCMonth() }; }
const fmtShort = (s) => { const p = parts(s); return WD[p.wd] + ' ' + p.d + ' ' + MO[p.m]; };
const fmtLong = (s) => { const p = parts(s); return WDL[p.wd] + ' ' + p.d + ' ' + MO[p.m]; };
const toMin = (t) => { if (!t) return null; const [h, m] = t.split(':').map(Number); return h * 60 + m; };
function txt(v, max) { if (v == null) return ''; if (typeof v !== 'string') v = String(v); return v.replace(/\s+/g, ' ').trim().slice(0, max || 160); }
function list(v, max, fn) { return Array.isArray(v) ? v.slice(0, max).map(fn).filter((x) => x != null && x !== '') : []; }
function normTime(v) { const s = txt(v, 5); return /^([01]?\d|2[0-3]):[0-5]\d$/.test(s) ? s.padStart(5, '0') : ''; }
const newId = () => (Date.now().toString(36) + Math.random().toString(36).slice(2, 10));
let toastTimer = null;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, 2800); }

function normMeal(m) {
  if (!m || typeof m !== 'object') return null;
  const out = { name: txt(m.name, 80), detail: txt(m.detail, 160), tag: txt(m.tag, 24) };
  if (typeof m.pic === 'string' && PIC_RE.test(m.pic)) out.pic = m.pic;
  else if (typeof m.img === 'string' && LIB[m.img]) out.img = m.img;
  if (!out.name && !out.detail) return null;
  if (!out.name) { out.name = out.detail; out.detail = ''; }
  return out;
}
function normPlan(id, raw) {
  if (!raw || typeof raw !== 'object') return null;
  const seen = new Set();
  const slots = list(raw.slots, 16, (s) => (s && KEY_RE.test(s.key) && !seen.has(s.key) && seen.add(s.key)) ? {
    key: s.key, label: txt(s.label, 32) || s.key, time: txt(s.time, 32), start: normTime(s.start), end: normTime(s.end), note: txt(s.note, 48)
  } : null);
  const days = list(raw.days, 14, (d) => {
    const src = d && d.meals && typeof d.meals === 'object' ? d.meals : {};
    const meals = {};
    for (const s of slots) { const m = normMeal(src[s.key]); if (m) meals[s.key] = m; }
    return { meals };
  });
  return {
    id: id || txt(raw.id, 64) || newId(),
    title: txt(raw.title, 40) || 'Plan',
    startDate: isDate(raw.startDate) ? raw.startDate : todayStr(),
    sourcePic: (typeof raw.sourcePic === 'string' && PIC_RE.test(raw.sourcePic)) ? raw.sourcePic : null,
    goals: list(raw.goals, 12, (x) => txt(x, 100)),
    focus: list(raw.focus, 12, (f) => (f && (f.k || f.v)) ? { k: txt(f.k, 20), v: txt(f.v, 160) } : null),
    slots, days,
    guidelines: list(raw.guidelines, 16, (g) => (g && (g.k || g.v)) ? { k: txt(g.k, 40), v: txt(g.v, 140) } : null),
    seedCycling: list(raw.seedCycling, 4, (s) => s ? { days: txt(s.days, 30), phase: txt(s.phase, 40), seeds: txt(s.seeds, 90), qty: txt(s.qty, 40), img: list(s.img, 3, (k) => LIB[k] ? k : null) } : null),
    portions: list(raw.portions, 16, (s) => (s && s.name) ? { name: txt(s.name, 50), qty: txt(s.qty, 40), approx: txt(s.approx, 70), img: LIB[s.img] ? s.img : null } : null),
    notes: list(raw.notes, 20, (x) => txt(x, 220))
  };
}
function toDoc(p) {
  const days = p.days.map((d) => {
    const meals = {};
    for (const [k, m] of Object.entries(d.meals)) {
      if (!m || (!txt(m.name, 80) && !txt(m.detail, 160))) continue;
      const o = { name: m.name, detail: m.detail || '', tag: m.tag || '' };
      if (m.pic) o.pic = m.pic; else if (m.img) o.img = m.img;
      meals[k] = o;
    }
    return { meals };
  });
  return { id: p.id, title: p.title, startDate: p.startDate, sourcePic: p.sourcePic || null, goals: p.goals, focus: p.focus, slots: p.slots, days,
    guidelines: p.guidelines, seedCycling: p.seedCycling, portions: p.portions, notes: p.notes };
}
const clonePlan = (p) => normPlan(p.id, JSON.parse(JSON.stringify(toDoc(p))));
const planEnd = (p) => addDays(p.startDate, Math.max(1, p.days.length) - 1);
const planById = (id) => S.plans.find((p) => p.id === id) || null;
const cur = () => planById(S.planId);
const sortPlans = () => S.plans.sort((a, b) => a.startDate < b.startDate ? -1 : a.startDate > b.startDate ? 1 : 0);
function covering(date) { let best = null; for (const p of S.plans) if (p.startDate <= date && date <= planEnd(p) && (!best || p.startDate > best.startDate)) best = p; return best; }
function pickDefault() {
  const t = todayStr();
  const p = covering(t) || S.plans.filter((x) => x.startDate <= t).pop() || S.plans[0] || null;
  if (!p) { S.planId = null; return; }
  S.planId = p.id; S.dayIdx = clamp(diffDays(p.startDate, t), 0, Math.max(0, p.days.length - 1));
}
function imgSrc(m) {
  if (!m) return null;
  if (m.cropUrl) return m.cropUrl;
  if (m.pic && S.picUrl[m.pic]) return S.picUrl[m.pic];
  if (m.img && LIB[m.img]) return 'img/' + m.img + '.webp';
  return null;
}
function pic(m) {
  const src = imgSrc(m);
  if (src) return '<img src="' + esc(src) + '" alt="" decoding="async">';
  const ch = (m && m.name ? m.name.trim().charAt(0) : '') || '+';
  return '<span class="ph" aria-hidden="true">' + esc(ch.toUpperCase()) + '</span>';
}
const libImg = (k) => LIB[k] ? '<img src="img/' + k + '.webp" alt="" decoding="async">' : '';
function waterGlasses(p) {
  const g = p.guidelines.find((x) => /water/i.test(x.k + ' ' + x.v));
  const m = g && /(\d+(?:\.\d+)?)\s*(?:l\b|lit)/i.exec(g.k + ' ' + g.v);
  return clamp(Math.round((m ? parseFloat(m[1]) : 3) * 4), 4, 20);
}
function nowNext(slots, done) {
  const d = new Date(), now = d.getHours() * 60 + d.getMinutes();
  for (const s of slots) {
    if (done[s.key]) continue;
    const st = toMin(s.start); if (st == null) continue;
    const en = toMin(s.end) == null ? st : toMin(s.end);
    if (now >= st && now <= en + 20) return { now: s.key };
    if (st > now) return { next: s.key };
  }
  return {};
}

/* ---------- saving ---------- */
async function persist(what) {
  try {
    if (what === 'plans') await store.set('plans', S.plans.map(toDoc));
    else if (what === 'logs') await store.set('logs', S.logs);
    else if (what === 'settings') await store.set('settings', S.settings);
  } catch (e) { toast('Could not save on this phone. Storage may be full.'); }
}
async function savePic(blob) { const id = newId(); await store.set('img:' + id, blob); S.picUrl[id] = URL.createObjectURL(blob); return id; }
function usedPics() {
  const ids = new Set();
  for (const p of S.plans) { if (p.sourcePic) ids.add(p.sourcePic); for (const d of p.days) for (const m of Object.values(d.meals)) if (m.pic) ids.add(m.pic); }
  return ids;
}
async function loadPics() {
  for (const id of usedPics()) {
    if (S.picUrl[id]) continue;
    try { const b = await store.get('img:' + id); if (b instanceof Blob) S.picUrl[id] = URL.createObjectURL(b); } catch (e) { /* missing picture shows a placeholder */ }
  }
}
async function prunePics() {
  try {
    const used = usedPics(); const keys = await store.keys();
    for (const k of keys) if (typeof k === 'string' && k.startsWith('img:') && !used.has(k.slice(4))) { await store.del(k); const id = k.slice(4); if (S.picUrl[id]) { URL.revokeObjectURL(S.picUrl[id]); delete S.picUrl[id]; } }
  } catch (e) { /* housekeeping only */ }
}

/* ---------- views ---------- */
function vEmpty() {
  return '<header class="top"><p class="eyebrow">Diet plan</p><h1>No plan yet</h1></header><div class="stack"><section class="card cta"><h2>Add a week</h2><p>Make a week from the plan image you get each week.</p><button class="btn primary" data-act="new-week">Add a week</button></section></div>';
}
function installHint() {
  if (standalone || S.settings.hideInstall) return '';
  return '<div class="hint">' + IC.share + '<div><p><b>Put it on your Home Screen.</b> In Safari, tap Share, then Add to Home Screen. Always open it from that icon: the Home Screen app keeps your ticks and weeks.</p><button class="link" data-act="hide-install">Got it</button></div></div>';
}
function vToday() {
  const p = cur(); if (!p) return vEmpty();
  const n = Math.max(1, p.days.length), i = clamp(S.dayIdx, 0, n - 1), date = addDays(p.startDate, i), t = todayStr();
  const day = p.days[i] || { meals: {} };
  const log = S.logs[date] || {}; const done = (log.done && typeof log.done === 'object') ? log.done : {};
  const slots = p.slots.filter((s) => day.meals[s.key]);
  const nDone = slots.filter((s) => done[s.key]).length;
  const flag = date === t ? nowNext(slots, done) : {};
  const first = txt(S.settings.name, 30).split(' ')[0];
  let banner = '';
  if (t < p.startDate) banner = 'This plan starts on ' + fmtLong(p.startDate) + '.';
  else if (t > planEnd(p)) banner = 'This plan finished on ' + fmtLong(planEnd(p)) + '. Add next week\'s plan from Plans.';
  const chips = p.days.map((_, j) => {
    const dj = addDays(p.startDate, j);
    return '<button class="chip" data-act="day" data-i="' + j + '" aria-current="' + (j === i) + '" aria-label="Day ' + (j + 1) + ', ' + fmtLong(dj) + '"><span class="cd">D' + (j + 1) + '</span><span class="cw">' + WD[parts(dj).wd] + '</span>' + (dj === t ? '<span class="dot" aria-hidden="true"></span>' : '') + '</button>';
  }).join('');
  let hero = '';
  const hk = flag.now || flag.next;
  if (hk) {
    const s = slots.find((x) => x.key === hk), m = day.meals[hk];
    hero = '<section class="next"><span class="tile">' + pic(m) + '</span><div class="next-body"><span class="lbl">' + (flag.now ? 'Now' : 'Up next') + ' · ' + esc(s.label) + (s.time ? ' · ' + esc(s.time) : '') + '</span><span class="nm">' + esc(m.name) + '</span>' + (m.detail ? '<span class="dt">' + esc(m.detail) + '</span>' : '') + '<button class="btn" data-act="tick" data-k="' + esc(hk) + '">' + IC.check + ' Mark done</button></div></section>';
  } else if (date === t && slots.length && nDone === slots.length) {
    hero = '<div class="alldone">' + IC.ok + ' Every meal for today is ticked off.</div>';
  }
  const items = slots.map((s) => {
    const m = day.meals[s.key], isDone = !!done[s.key];
    const pillH = flag.now === s.key ? '<span class="pill now">Now</span>' : flag.next === s.key ? '<span class="pill">Next</span>' : '';
    return '<li class="meal' + (isDone ? ' done' : '') + (hk === s.key ? ' hot' : '') + '">' +
      '<button class="meal-main" data-act="meal" data-k="' + esc(s.key) + '"><span class="tile">' + pic(m) + '</span><span class="mt"><span class="slot">' + esc(s.label) + (s.time ? ' · ' + esc(s.time) : '') + pillH + '</span><span class="nm">' + esc(m.name) + '</span>' + (m.detail ? '<span class="dt">' + esc(m.detail) + '</span>' : '') + (m.tag ? '<span class="tagx">' + esc(m.tag) + '</span>' : '') + '</span></button>' +
      '<button class="tick" data-act="tick" data-k="' + esc(s.key) + '" aria-pressed="' + isDone + '" aria-label="' + (isDone ? 'Undo ' : 'Tick off ') + esc(s.label) + '"><span class="box">' + (isDone ? IC.check : '') + '</span></button></li>';
  }).join('');
  return '<header class="top"><div class="top-row"><div><p class="eyebrow">' + esc(first ? first + '\'s day' : 'Today') + ' · ' + esc(p.title) + '</p><h1>Day ' + (i + 1) + '<span class="h1-date">' + esc(fmtShort(date)) + '</span></h1></div><div class="count" role="img" aria-label="' + nDone + ' of ' + slots.length + ' meals done"><b>' + nDone + '</b>/' + slots.length + '</div></div>' +
    '<div class="progress" aria-hidden="true"><i style="width:' + (slots.length ? Math.round(nDone / slots.length * 100) : 0) + '%"></i></div>' +
    '<nav class="chips" id="chips" aria-label="Days of this plan">' + chips + '</nav></header>' +
    '<div class="stack">' + installHint() + (banner ? '<p class="banner">' + esc(banner) + '</p>' : '') + hero +
    '<ol class="meals" aria-label="Meals for day ' + (i + 1) + '">' + items + '</ol>' + waterCard(p, log) + seedCard(p, date) + '</div>';
}
function waterCard(p, log) {
  const total = waterGlasses(p), n = clamp(Number(log.water) || 0, 0, total);
  const litres = (n * 0.25).toFixed(2).replace(/\.?0+$/, '') || '0';
  let g = '';
  for (let k = 0; k < total; k++) g += '<button class="glass' + (k < n ? ' on' : '') + '" data-act="water" data-n="' + (k + 1) + '" aria-pressed="' + (k < n) + '" aria-label="' + (k + 1) + ' glass' + (k ? 'es' : '') + ' of water">' + IC.glass + '</button>';
  return '<section class="card"><div class="card-head"><h2>Water</h2><span class="wl">' + litres + ' of ' + (total / 4) + ' L</span></div><div class="glasses">' + g + '</div><p class="muted small">Each glass is 250 ml. Sip slowly through the day.</p></section>';
}
function seedRow(s) {
  return '<div class="seed-row"><span class="seed-pics">' + (s.img || []).map(libImg).join('') + '</span><span><b>' + esc(s.days) + '</b>' + (s.phase ? ' · ' + esc(s.phase) : '') + '<br><span class="muted">' + esc(s.seeds) + (s.qty ? ' · ' + esc(s.qty) : '') + '</span></span></div>';
}
function seedCard(p, date) {
  if (!p.seedCycling.length) return '';
  const cs = S.settings.cycleStart;
  let body;
  if (isDate(cs) && cs <= date) {
    const cd = diffDays(cs, date) + 1;
    const ph = cd <= 14 ? p.seedCycling[0] : cd <= 28 ? (p.seedCycling[1] || null) : null;
    body = ph ? '<p><b>Cycle day ' + cd + '</b></p>' + seedRow(ph)
      : '<p><b>Cycle day ' + cd + '</b></p><p class="muted small">This is past day 28, where the plan\'s seed cycling ends. Check with your nutritionist which seeds to take until the next period, then update the cycle date.</p>';
  } else {
    body = p.seedCycling.map(seedRow).join('') + '<p class="muted small">Add the first day of the last period to see which seeds are for today.</p>';
  }
  return '<section class="card"><div class="card-head"><h2>Seed cycling</h2><button class="link" data-act="cycle">' + (isDate(cs) ? 'Change cycle date' : 'Set cycle date') + '</button></div>' + body + '</section>';
}
function vWeek() {
  const p = cur(); if (!p) return vEmpty();
  const t = todayStr();
  const days = p.days.map((d, j) => {
    const date = addDays(p.startDate, j);
    const log = S.logs[date] || {}; const done = (log.done && typeof log.done === 'object') ? log.done : {};
    const slots = p.slots.filter((s) => d.meals[s.key]);
    const nd = slots.filter((s) => done[s.key]).length;
    const mini = slots.map((s) => { const m = d.meals[s.key]; return '<li class="' + (done[s.key] ? 'done' : '') + '"><span class="tile sm">' + pic(m) + '</span><span class="slot">' + esc(s.label) + '</span><span class="mini-n">' + esc(m.name) + '</span></li>'; }).join('');
    return '<article class="card day' + (date === t ? ' is-today' : '') + '"><button class="day-head" data-act="goto" data-i="' + j + '"><span class="dpill">Day ' + (j + 1) + '</span><span class="dname">' + esc(fmtLong(date)) + (date === t ? ' · today' : '') + '</span><span class="dcount">' + nd + '/' + slots.length + '</span>' + IC.chev + '</button><ul class="mini">' + mini + '</ul></article>';
  }).join('');
  return '<header class="top"><p class="eyebrow">' + esc(p.title) + '</p><h1>Week at a glance</h1><p class="sub">' + esc(fmtShort(p.startDate)) + ' – ' + esc(fmtShort(planEnd(p))) + '</p></header><div class="stack">' + days + '</div>';
}
function vGuide() {
  const p = cur(); if (!p) return vEmpty();
  const out = [];
  if (p.goals.length) out.push('<section class="card"><h2>Goals</h2><ul class="checks">' + p.goals.map((g) => '<li>' + IC.ok + '<span>' + esc(g) + '</span></li>').join('') + '</ul></section>');
  if (p.focus.length) out.push('<section class="card"><h2>Special focus</h2><dl class="focus">' + p.focus.map((f) => '<dt class="' + (/avoid/i.test(f.k) ? 'avoid' : '') + '">' + esc(f.k) + '</dt><dd>' + esc(f.v) + '</dd>').join('') + '</dl></section>');
  if (p.guidelines.length) out.push('<section class="card"><h2>Daily habits</h2><dl class="habits">' + p.guidelines.map((g) => '<dt>' + esc(g.k) + '</dt><dd>' + esc(g.v) + '</dd>').join('') + '</dl></section>');
  if (p.seedCycling.length) out.push('<section class="card"><div class="card-head"><h2>Seed cycling</h2><button class="link" data-act="cycle">' + (isDate(S.settings.cycleStart) ? 'Change cycle date' : 'Set cycle date') + '</button></div><p class="muted small">Counted by cycle day, from the first day of the period.</p>' + p.seedCycling.map(seedRow).join('') + '</section>');
  if (p.portions.length) out.push('<section class="card"><h2>Portion guide</h2><p class="muted small">Per meal</p><ul class="portions">' + p.portions.map((x) => '<li><span class="tile sm">' + (x.img ? libImg(x.img) : '<span class="ph" aria-hidden="true">' + esc(x.name.charAt(0)) + '</span>') + '</span><span class="mt"><span class="nm" style="font-size:14.5px">' + esc(x.name) + '</span><span class="dt">' + esc(x.qty) + (x.approx ? ' · ' + esc(x.approx) : '') + '</span></span></li>').join('') + '</ul></section>');
  if (p.notes.length) out.push('<section class="card"><h2>Important notes</h2><ul class="notes">' + p.notes.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ul></section>');
  return '<header class="top"><p class="eyebrow">' + esc(p.title) + '</p><h1>Guide</h1><p class="sub">Goals, habits, portions and notes from the plan.</p></header><div class="stack">' + out.join('') + '</div>';
}
function vPlans() {
  const t = todayStr();
  const rows = S.plans.slice().reverse().map((p, idx) => {
    const end = planEnd(p);
    const st = (p.startDate <= t && t <= end) ? '<span class="state cur">Current</span>' : p.startDate > t ? '<span class="state up">Coming up</span>' : '<span class="state">Finished</span>';
    const open = p.id === S.planId;
    const confirm = S.confirmDel === p.id ? '<div class="confirm"><p><b>Delete ' + esc(p.title) + '?</b> Its meals and ticks go for good.</p><div class="row-btns"><button class="btn danger" data-act="del-yes" data-id="' + esc(p.id) + '">Delete</button><button class="btn" data-act="del-no">Keep it</button></div></div>' : '';
    return '<div class="plan-row' + (idx === 0 ? ' first' : '') + '"><div class="plan-top"><span class="plan-name">' + esc(p.title) + '</span>' + st + '</div><span class="muted small">' + esc(fmtShort(p.startDate)) + ' – ' + esc(fmtShort(end)) + (open ? ' · showing now' : '') + '</span>' +
      '<div class="row-btns">' + (open ? '' : '<button class="btn" data-act="open-plan" data-id="' + esc(p.id) + '">Show</button>') + '<button class="btn" data-act="edit-plan" data-id="' + esc(p.id) + '">' + IC.edit + ' Edit meals</button>' + (p.sourcePic ? '<button class="btn" data-act="original" data-id="' + esc(p.id) + '">' + IC.image + ' Plan image</button>' : '') + '<button class="btn" data-act="start" data-id="' + esc(p.id) + '">Day 1 date</button><button class="btn" data-act="del" data-id="' + esc(p.id) + '">Delete</button></div>' + confirm + '</div>';
  }).join('');
  const restoreConfirm = S.confirmRestore ? '<div class="confirm"><p><b>Replace everything on this phone with the backup from ' + esc(S.confirmRestore.when) + '?</b> Current weeks and ticks are replaced.</p><div class="row-btns"><button class="btn danger" data-act="restore-yes">Restore</button><button class="btn" data-act="restore-no">Cancel</button></div></div>' : '';
  return '<header class="top"><p class="eyebrow">Diet plan</p><h1>Plans</h1></header><div class="stack">' +
    '<section class="card cta"><h2>Next week\'s plan</h2><p>Add the new week from the plan image: it starts as a copy of the last week, so you only change what is different. Tap a meal\'s picture to cut it from the new image.</p><button class="btn primary" data-act="new-week">Add next week</button></section>' +
    (rows ? '<section class="card"><h2>Your weeks</h2>' + rows + '</section>' : '') +
    '<section class="card"><h2>Settings</h2><div class="form"><label for="set-name">Whose plan is it? (stays on this phone)</label><div class="row-btns"><input id="set-name" class="inp" style="flex:1;min-width:0" maxlength="30" value="' + esc(S.settings.name || '') + '" placeholder="First name"><button class="btn" data-act="save-name">Save</button></div></div>' +
    '<div class="card-head"><span><b>Seed cycling date</b><br><span class="muted small">' + (isDate(S.settings.cycleStart) ? 'Last period started ' + esc(fmtLong(S.settings.cycleStart)) + '.' : 'Not set yet.') + '</span></span><button class="link" data-act="cycle">' + (isDate(S.settings.cycleStart) ? 'Change' : 'Set') + '</button></div></section>' +
    '<section class="card"><h2>Backup</h2><p class="muted small">Weeks, pictures and ticks are saved only on this phone' + (store.isMemory() ? ' (this browser is not keeping them, so save a backup)' : '') + '. Save a backup now and then, and use it to move everything to another phone.</p><div class="row-btns"><button class="btn" data-act="backup">Save backup</button><button class="btn" data-act="restore">Restore backup</button></div>' + restoreConfirm + '</section>' +
    '</div>';
}
function vEdit() {
  const e = S.edit, p = e.plan, i = clamp(e.day, 0, p.days.length - 1), day = p.days[i];
  const chips = p.days.map((_, j) => '<button class="chip" data-act="eday" data-i="' + j + '" aria-current="' + (j === i) + '"><span class="cd">D' + (j + 1) + '</span><span class="cw">' + WD[parts(addDays(p.startDate, j)).wd] + '</span></button>').join('');
  const hasImg = !!(e.sourceBlob || p.sourcePic);
  const rows = p.slots.map((s) => {
    const m = day.meals[s.key] || { name: '', detail: '' };
    return '<li class="erow"><button class="tile" data-act="epick" data-k="' + esc(s.key) + '" aria-label="Change picture for ' + esc(s.label) + '">' + pic(m) + '</button><div class="efields"><label class="slot" for="en-' + esc(s.key) + '">' + esc(s.label) + (s.time ? ' · ' + esc(s.time) : '') + '</label>' +
      '<input id="en-' + esc(s.key) + '" class="inp" data-f="name" data-k="' + esc(s.key) + '" maxlength="80" placeholder="Food or drink" value="' + esc(m.name) + '">' +
      '<input id="ed-' + esc(s.key) + '" class="inp sm" data-f="detail" data-k="' + esc(s.key) + '" maxlength="160" placeholder="Amount and extras" value="' + esc(m.detail || '') + '" aria-label="Amount and extras for ' + esc(s.label) + '"></div></li>';
  }).join('');
  return '<header class="top"><p class="eyebrow">' + (e.isNew ? 'New week' : 'Editing') + '</p><h1>' + esc(p.title) + '<span class="h1-date">Day ' + (i + 1) + '</span></h1><p class="sub">' + esc(fmtShort(p.startDate)) + ' – ' + esc(fmtShort(planEnd(p))) + '</p>' +
    (hasImg ? '<div class="row-btns"><button class="btn" data-act="eimage">' + IC.image + ' Show plan image</button></div>' : '') +
    '<nav class="chips" id="chips" aria-label="Days">' + chips + '</nav></header>' +
    '<div class="stack"><p class="muted small">Change what is different from the plan image. Tap a picture to swap it' + (hasImg ? ' or cut it from the plan image' : '') + '. A meal left empty is removed.</p><ul class="erows">' + rows + '</ul></div>' +
    '<div class="ebar"><div class="in"><button class="btn" data-act="edit-cancel">Cancel</button><button class="btn primary" data-act="edit-save">Save ' + esc(p.title) + '</button></div></div>';
}
function render() {
  const v = $('#view');
  let html;
  if (!S.ready) return;
  if (S.edit) html = vEdit();
  else if (S.tab === 'week') html = vWeek();
  else if (S.tab === 'guide') html = vGuide();
  else if (S.tab === 'plans') html = vPlans();
  else html = vToday();
  v.innerHTML = html;
  document.body.classList.toggle('editing', !!S.edit);
  document.querySelectorAll('.tab').forEach((b) => { if (b.dataset.tab === S.tab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
  const chips = $('#chips'); const sel = chips && chips.querySelector('[aria-current="true"]');
  if (chips && sel) chips.scrollLeft = sel.offsetLeft - chips.clientWidth / 2 + sel.clientWidth / 2;
}

/* ---------- sheets ---------- */
function openSheet(sh) { S.sheet = sh; $('#scrim').hidden = false; $('#sheet').hidden = false; renderSheet(); const b = $('#sheet .icon-btn'); if (b) b.focus({ preventScroll: true }); }
function closeSheet() {
  const sh = S.sheet;
  if (sh && sh.type === 'picker' && sh.crop) URL.revokeObjectURL(sh.crop.url);
  if (sh && sh.type === 'new' && sh.form && sh.form.url) { URL.revokeObjectURL(sh.form.url); if (S.imgCache.edit && S.imgCache.edit.url === sh.form.url) delete S.imgCache.edit; }
  S.sheet = null; $('#scrim').hidden = true; $('#sheet').hidden = true; $('#sheet-body').innerHTML = '';
}
function renderSheet() {
  const sh = S.sheet; if (!sh) return;
  let r = { title: '', body: '' };
  if (sh.type === 'meal') r = shMeal(sh);
  else if (sh.type === 'form') r = shForm(sh);
  else if (sh.type === 'picker') r = shPicker(sh);
  else if (sh.type === 'new') r = shNew(sh);
  else if (sh.type === 'cycle') r = shCycle();
  else if (sh.type === 'start') r = shStart(sh);
  else if (sh.type === 'image') r = shImage(sh);
  // keep the zoomed plan image looking at the same spot after the sheet redraws
  const zb = document.querySelector('#sheet-body .zoombox');
  const view = zb && zb.scrollWidth ? { fx: (zb.scrollLeft + zb.clientWidth / 2) / zb.scrollWidth, fy: (zb.scrollTop + zb.clientHeight / 2) / zb.scrollHeight } : null;
  $('#sheet-title').textContent = r.title;
  $('#sheet-body').innerHTML = r.body;
  const nz = view && document.querySelector('#sheet-body .zoombox');
  if (nz) {
    const apply = () => { nz.scrollLeft = view.fx * nz.scrollWidth - nz.clientWidth / 2; nz.scrollTop = view.fy * nz.scrollHeight - nz.clientHeight / 2; };
    const im = nz.querySelector('img');
    if (im && !im.complete) im.addEventListener('load', apply, { once: true }); else apply();
  }
}
function mealCtx(sh) {
  const pl = planById(sh.planId); if (!pl) return null;
  return { plan: pl, slot: pl.slots.find((s) => s.key === sh.key), meal: pl.days[sh.d] && pl.days[sh.d].meals[sh.key] };
}
function shMeal(sh) {
  const c = mealCtx(sh); if (!c || !c.meal || !c.slot) return { title: 'Meal', body: '<p class="muted">This meal is no longer in the plan.</p>' };
  const date = addDays(c.plan.startDate, sh.d);
  const done = !!(((S.logs[date] || {}).done || {})[sh.key]);
  return { title: c.slot.label,
    body: '<div class="meal-hero"><span class="tile xl">' + pic(c.meal) + '</span><div><p class="slot">Day ' + (sh.d + 1) + ' · ' + esc(fmtShort(date)) + (c.slot.time ? ' · ' + esc(c.slot.time) : '') + '</p><h3>' + esc(c.meal.name) + '</h3>' + (c.meal.detail ? '<p class="dt">' + esc(c.meal.detail) + '</p>' : '') + (c.meal.tag ? '<span class="tagx">' + esc(c.meal.tag) + '</span>' : '') + (c.slot.note ? '<p class="note">' + esc(c.slot.note) + '</p>' : '') + '</div></div>' +
      '<div class="row-btns"><button class="btn primary" data-act="sheet-tick">' + (done ? 'Undo tick' : IC.check + ' Mark done') + '</button><button class="btn" data-act="edit-meal">' + IC.edit + ' Edit meal</button></div>' };
}
function shForm(sh) {
  const f = sh.form;
  return { title: 'Edit ' + (sh.slotLabel || 'meal'),
    body: '<div class="form"><div class="pic-edit"><span class="tile xl">' + pic(f) + '</span><button class="btn" data-act="pick">' + IC.image + ' Change picture</button></div>' +
      '<label for="f-name">Food</label><input id="f-name" class="inp" maxlength="80" value="' + esc(f.name) + '">' +
      '<label for="f-detail">Amount and extras</label><input id="f-detail" class="inp" maxlength="160" value="' + esc(f.detail) + '">' +
      (sh.err ? '<p class="err">' + esc(sh.err) + '</p>' : '') +
      '<div class="row-btns"><button class="btn primary" data-act="form-save">Save</button><button class="btn" data-act="form-cancel">Cancel</button></div></div>' };
}
/* where the picker can cut pictures from: the plan image of the week being edited */
function photoSource(back) {
  if (back.type === 'editor') {
    const e = S.edit; if (!e) return null;
    if (e.sourceBlob) return { key: 'edit', blob: e.sourceBlob };
    if (e.plan.sourcePic && S.picUrl[e.plan.sourcePic]) return { key: e.plan.sourcePic, url: S.picUrl[e.plan.sourcePic] };
    return null;
  }
  const pl = planById(back.planId);
  return pl && pl.sourcePic && S.picUrl[pl.sourcePic] ? { key: pl.sourcePic, url: S.picUrl[pl.sourcePic] } : null;
}
function pickerTarget(back) {
  if (back.type === 'editor') { const day = S.edit.plan.days[S.edit.day]; if (!day.meals[back.key]) day.meals[back.key] = { name: '', detail: '', tag: '' }; return day.meals[back.key]; }
  return back.form;
}
function shPicker(sh) {
  const src = photoSource(sh.back);
  const tab = src ? sh.tab : 'lib';
  let body = src ? '<div class="seg" role="group" aria-label="Picture source"><button data-act="ptab" data-tab="lib" aria-pressed="' + (tab === 'lib') + '">Food pictures</button><button data-act="ptab" data-tab="photo" aria-pressed="' + (tab === 'photo') + '">From plan image</button></div>' : '';
  if (tab === 'photo') {
    const ci = S.imgCache[src.key];
    if (sh.crop) body += '<div class="meal-hero"><span class="tile xl"><img src="' + esc(sh.crop.url) + '" alt="Cut-out picture"></span><div class="form"><p>Use this picture?</p><div class="row-btns"><button class="btn primary" data-act="crop-use">Use it</button><button class="btn" data-act="crop-again">Tap again</button></div></div></div>';
    else if (sh.cropErr) body += '<p class="err">' + esc(sh.cropErr) + '</p>';
    if (!ci) body += '<p class="muted">Opening the plan image…</p>';
    else if (ci.err) body += '<p class="err">This image can\'t be opened here.</p>';
    else body += '<p class="muted small">Tap the food picture you want. Zoom in first if it is small.</p><div class="zoom-ctl"><button class="btn" data-act="zoom" data-z="-1" aria-label="Zoom out">−</button><button class="btn" data-act="zoom" data-z="1" aria-label="Zoom in">+</button><span class="muted small">' + Math.round((sh.zoom || 3) * 100) + '%</span></div><div class="zoombox"><img id="zimg" class="tap" src="' + esc(ci.url) + '" alt="Plan image" style="width:' + Math.round((sh.zoom || 3) * 100) + '%"></div>';
  } else {
    const t = pickerTarget(sh.back);
    body += '<ul class="libgrid">' + Object.keys(LIB).filter((k) => !/_\d$/.test(k)).map((k) => '<li><button data-act="pick-lib" data-key="' + k + '" aria-pressed="' + (t.img === k && !t.pic && !t.cropUrl) + '"><span class="tile">' + libImg(k) + '</span>' + esc(LIB[k]) + '</button></li>').join('') +
      '<li><button data-act="pick-none"><span class="tile"><span class="ph" aria-hidden="true">–</span></span>No picture</button></li></ul>';
  }
  return { title: 'Choose a picture', body };
}
function shNew(sh) {
  const f = sh.form; const last = S.plans[S.plans.length - 1];
  return { title: 'Add next week',
    body: '<div class="form"><label for="nw-title">Name</label><input id="nw-title" class="inp" maxlength="40" value="' + esc(f.title) + '">' +
      '<label for="nw-start">Day 1 date</label><input id="nw-start" class="inp" type="date" value="' + esc(f.start) + '">' +
      (last ? '<span class="flabel">Start from</span><label class="radio"><input type="radio" name="nw-from" id="nw-copy" value="copy"' + (f.from !== 'blank' ? ' checked' : '') + '> A copy of ' + esc(last.title) + '</label><label class="radio"><input type="radio" name="nw-from" id="nw-blank" value="blank"' + (f.from === 'blank' ? ' checked' : '') + '> Empty meals</label>' : '') +
      '<span class="flabel">Plan image</span>' + (f.url ? '<img class="preview-img" src="' + esc(f.url) + '" alt="Chosen plan image">' : '<p class="muted small">Optional: choose the WhatsApp image so you can read it while editing and cut food pictures from it.</p>') +
      '<label class="btn" for="nw-file">' + IC.image + (f.url ? ' Choose another image' : ' Choose plan image') + '</label><input id="nw-file" class="vh" type="file" accept="image/*">' +
      (sh.err ? '<p class="err">' + esc(sh.err) + '</p>' : '') +
      '<button class="btn primary block" data-act="new-create">Create week</button></div>' };
}
function shCycle() {
  const v = isDate(S.settings.cycleStart) ? S.settings.cycleStart : '';
  return { title: 'Seed cycling date', body: '<div class="form"><p>Seed cycling follows the menstrual cycle. Enter the first day of the last period and the app shows which seeds are for each day.</p><label for="cyc-date">First day of last period</label><input id="cyc-date" class="inp" type="date" max="' + todayStr() + '" value="' + v + '"><div class="row-btns"><button class="btn primary" data-act="cycle-save">Save</button>' + (v ? '<button class="btn" data-act="cycle-clear">Clear</button>' : '') + '</div></div>' };
}
function shStart(sh) {
  const p = planById(sh.planId); if (!p) return { title: 'Day 1 date', body: '' };
  return { title: 'Day 1 date', body: '<div class="form"><p>Pick the date ' + esc(p.title) + ' starts. The other days follow on from it.</p><label for="start-date">Day 1</label><input id="start-date" class="inp" type="date" value="' + p.startDate + '"><div class="row-btns"><button class="btn primary" data-act="start-save">Save</button></div></div>' };
}
function shImage(sh) {
  const url = sh.url; const z = sh.zoom || 1;
  return { title: 'Plan image', body: '<div class="zoom-ctl"><button class="btn" data-act="izoom" data-z="-1" aria-label="Zoom out">−</button><button class="btn" data-act="izoom" data-z="1" aria-label="Zoom in">+</button><span class="muted small">' + Math.round(z * 100) + '%</span></div><div class="zoombox"><img src="' + esc(url) + '" alt="Plan image" style="width:' + Math.round(z * 100) + '%"></div>' };
}

/* ---------- picture cutting: find the food illustration around a tap ---------- */
function imgEl(url) { return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('load')); i.src = url; }); }
function drawToData(source, w0, h0) {
  const k = Math.min(1, 2400 / Math.max(w0, h0));
  const W = Math.max(1, Math.round(w0 * k)), H = Math.max(1, Math.round(h0 * k));
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(source, 0, 0, W, H);
  return { cv, W, H, px: ctx.getImageData(0, 0, W, H).data, scaled: k < 1 };
}
async function loadImageData(src) {
  if (src instanceof Blob) {
    try { const bmp = await createImageBitmap(src); return drawToData(bmp, bmp.width, bmp.height); } catch (e) { /* fall back to <img> */ }
    const url = URL.createObjectURL(src);
    try { const el = await imgEl(url); return drawToData(el, el.naturalWidth, el.naturalHeight); } finally { URL.revokeObjectURL(url); }
  }
  const el = await imgEl(src); return drawToData(el, el.naturalWidth, el.naturalHeight);
}
function erode(m, w, h, times) {
  let a = m;
  for (let t = 0; t < times; t++) {
    const b = new Uint8Array(w * h);
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
      const k = y * w + x;
      if (a[k] && a[k - 1] && a[k + 1] && a[k - w] && a[k + w] && a[k - w - 1] && a[k - w + 1] && a[k + w - 1] && a[k + w + 1]) b[k] = 1;
    }
    a = b;
  }
  return a;
}
/* Find the food illustration around a tap. Table lines and text are thin, so they are worn away first;
   the solid picture left over is then grown back to its full outline. */
function cutPicture(img, box, seed) {
  for (const ero of [2, 1]) { const cv = cutOnce(img, box, seed, ero); if (cv) return cv; }
  return null;
}
function cutOnce(img, box, seed, ero) {
  const W = img.W, H = img.H, px = img.px, maxSide = 0.18 * Math.max(W, H);
  let [x0, y0, x1, y1] = box.map(Number);
  if (![x0, y0, x1, y1].every(Number.isFinite)) return null;
  for (let grow = 0; grow < 3; grow++) {
    const bw = Math.max(8, x1 - x0), bh = Math.max(8, y1 - y0);
    const rx0 = Math.max(0, Math.floor(x0 - bw * 0.3)), ry0 = Math.max(0, Math.floor(y0 - bh * 0.3));
    const rx1 = Math.min(W, Math.ceil(x1 + bw * 0.3)), ry1 = Math.min(H, Math.ceil(y1 + bh * 0.3));
    const rw = rx1 - rx0, rh = ry1 - ry0;
    if (rw < 10 || rh < 10) return null;
    // background = the most common colour in the area (the cell around the picture)
    const cnt = new Uint32Array(4096), sr = new Float64Array(4096), sg = new Float64Array(4096), sb = new Float64Array(4096);
    for (let y = ry0; y < ry1; y += 2) for (let x = rx0; x < rx1; x += 2) {
      const i = (y * W + x) * 4, key = ((px[i] >> 4) << 8) | ((px[i + 1] >> 4) << 4) | (px[i + 2] >> 4);
      cnt[key]++; sr[key] += px[i]; sg[key] += px[i + 1]; sb[key] += px[i + 2];
    }
    let top = 0; for (let k = 1; k < 4096; k++) if (cnt[k] > cnt[top]) top = k;
    const br = sr[top] / cnt[top], bg = sg[top] / cnt[top], bb = sb[top] / cnt[top];
    const n = rw * rh, dist = new Float32Array(n), mask = new Uint8Array(n), dark = new Uint8Array(n);
    for (let y = 0; y < rh; y++) for (let x = 0; x < rw; x++) {
      const i = ((ry0 + y) * W + rx0 + x) * 4, k = y * rw + x, r = px[i], g = px[i + 1], b = px[i + 2];
      const d = Math.sqrt((r - br) * (r - br) + (g - bg) * (g - bg) + (b - bb) * (b - bb));
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b), lum = (r + g + b) / 3;
      dist[k] = d;
      // near-white and cream areas (cell and page backgrounds) never count as picture
      mask[k] = (d > 22 && !(lum > 222 && mx - mn < 28)) ? 1 : 0;
      dark[k] = (lum < 120 && mx - mn < 60) ? 1 : 0;
    }
    const core = erode(mask, rw, rh, ero);
    const lab = new Int32Array(n), stack = new Int32Array(n), comps = [];
    for (let s = 0; s < n; s++) {
      if (!core[s] || lab[s]) continue;
      const id = comps.length + 1; let top = 0; stack[top++] = s; lab[s] = id;
      let area = 0, nd = 0, cx0 = rw, cy0 = rh, cx1 = 0, cy1 = 0;
      while (top) {
        const k = stack[--top]; area++; nd += dark[k];
        const x = k % rw, y = (k / rw) | 0;
        if (x < cx0) cx0 = x; if (x > cx1) cx1 = x; if (y < cy0) cy0 = y; if (y > cy1) cy1 = y;
        for (let dy = -1; dy <= 1; dy++) { const yy = y + dy; if (yy < 0 || yy >= rh) continue;
          for (let dx = -1; dx <= 1; dx++) { const xx = x + dx; if (xx < 0 || xx >= rw) continue; const kk = yy * rw + xx; if (core[kk] && !lab[kk]) { lab[kk] = id; stack[top++] = kk; } } }
      }
      comps.push({ id, area, x0: cx0, y0: cy0, x1: cx1 + 1, y1: cy1 + 1, dark: nd / area });
    }
    if (!comps.length) return null;
    const tx = (seed ? seed.x : (x0 + x1) / 2) - rx0, ty = (seed ? seed.y : (y0 + y1) / 2) - ry0;
    const minArea = Math.max(25, 0.04 * bw * bh);
    let best = null;
    if (seed) {
      // the shape under the finger, or failing that the biggest shape whose box holds the tap
      const ix = clamp(Math.round(tx), 0, rw - 1), iy = clamp(Math.round(ty), 0, rh - 1);
      const hit = lab[iy * rw + ix];
      if (hit && comps[hit - 1].dark <= 0.45 && comps[hit - 1].area >= 25) best = comps[hit - 1];
      if (!best) for (const c of comps) {
        if (c.area < minArea || c.dark > 0.45) continue;
        if (tx >= c.x0 - 3 && tx <= c.x1 + 3 && ty >= c.y0 - 3 && ty <= c.y1 + 3 && (!best || c.area > best.area)) best = c;
      }
    } else {
      let bestScore = -1;
      for (const c of comps) {
        if (c.area < minArea || c.dark > 0.45) continue;
        const inside = tx >= c.x0 - 4 && tx <= c.x1 + 4 && ty >= c.y0 - 4 && ty <= c.y1 + 4;
        const dd = Math.hypot((c.x0 + c.x1) / 2 - tx, (c.y0 + c.y1) / 2 - ty) / Math.max(bw, bh);
        const score = c.area * (inside ? 2 : 1) / (1 + 2 * dd);
        if (score > bestScore) { bestScore = score; best = c; }
      }
    }
    if (!best) return null;
    const touches = (best.x0 <= 1 && rx0 > 0) || (best.y0 <= 1 && ry0 > 0) || (best.x1 >= rw - 1 && rx1 < W) || (best.y1 >= rh - 1 && ry1 < H);
    if (touches && grow < 2 && (best.x1 - best.x0) < maxSide && (best.y1 - best.y0) < maxSide) { x0 = rx0 + best.x0 - 6; y0 = ry0 + best.y0 - 6; x1 = rx0 + best.x1 + 6; y1 = ry0 + best.y1 + 6; continue; }
    const keep = new Uint8Array(comps.length + 1); keep[best.id] = 1;
    for (const c of comps) if (c !== best && c.dark <= 0.45 && c.x0 >= best.x0 - 2 && c.x1 <= best.x1 + 2 && c.y0 >= best.y0 - 2 && c.y1 <= best.y1 + 2) keep[c.id] = 1;
    const kept = new Uint8Array(n);
    for (let k = 0; k < n; k++) if (lab[k] && keep[lab[k]]) kept[k] = 1;
    for (let it = 0; it < ero + 1; it++) {
      const add = [];
      for (let k = 0; k < n; k++) {
        if (kept[k] || !mask[k]) continue;
        const x = k % rw, y = (k / rw) | 0;
        if ((x > 0 && kept[k - 1]) || (x < rw - 1 && kept[k + 1]) || (y > 0 && kept[k - rw]) || (y < rh - 1 && kept[k + rw])) add.push(k);
      }
      for (const k of add) kept[k] = 1;
    }
    let kx0 = rw, ky0 = rh, kx1 = 0, ky1 = 0;
    for (let k = 0; k < n; k++) if (kept[k]) { const x = k % rw, y = (k / rw) | 0; if (x < kx0) kx0 = x; if (x > kx1) kx1 = x; if (y < ky0) ky0 = y; if (y > ky1) ky1 = y; }
    kx1++; ky1++;
    const cw = kx1 - kx0, ch = ky1 - ky0;
    if (cw < 12 || ch < 12 || cw / ch < 0.33 || cw / ch > 3 || cw > maxSide || ch > maxSide) return null;
    // pixels reachable from the edge without crossing the picture are background; the rest (pale centres) stay solid
    const outside = new Uint8Array(n); top = 0;
    const pushO = (k) => { if (!kept[k] && !outside[k]) { outside[k] = 1; stack[top++] = k; } };
    for (let x = 0; x < rw; x++) { pushO(x); pushO((rh - 1) * rw + x); }
    for (let y = 0; y < rh; y++) { pushO(y * rw); pushO(y * rw + rw - 1); }
    while (top) { const k = stack[--top], x = k % rw, y = (k / rw) | 0; if (x > 0) pushO(k - 1); if (x < rw - 1) pushO(k + 1); if (y > 0) pushO(k - rw); if (y < rh - 1) pushO(k + rw); }
    const near = new Uint8Array(n); let front = [];
    for (let k = 0; k < n; k++) if (kept[k]) front.push(k);
    for (let step = 1; step <= 3; step++) {
      const nx = [];
      for (const k of front) { const x = k % rw, y = (k / rw) | 0; const ns = [x > 0 ? k - 1 : -1, x < rw - 1 ? k + 1 : -1, y > 0 ? k - rw : -1, y < rh - 1 ? k + rw : -1];
        for (const kk of ns) { if (kk < 0 || kept[kk] || near[kk]) continue; near[kk] = step; nx.push(kk); } }
      front = nx;
    }
    const pad = 3, ox0 = Math.max(0, kx0 - pad), oy0 = Math.max(0, ky0 - pad), ox1 = Math.min(rw, kx1 + pad), oy1 = Math.min(rh, ky1 + pad);
    const ow = ox1 - ox0, oh = oy1 - oy0;
    const out = document.createElement('canvas'); out.width = ow; out.height = oh;
    const octx = out.getContext('2d'); const od = octx.createImageData(ow, oh);
    for (let y = 0; y < oh; y++) for (let x = 0; x < ow; x++) {
      const k = (oy0 + y) * rw + (ox0 + x), i = ((ry0 + oy0 + y) * W + (rx0 + ox0 + x)) * 4, o = (y * ow + x) * 4;
      od.data[o] = px[i]; od.data[o + 1] = px[i + 1]; od.data[o + 2] = px[i + 2];
      let a = 0;
      if (kept[k] || !outside[k]) a = 255;
      else if (near[k] && !dark[k]) a = Math.round(255 * clamp((dist[k] - 4) / 18, 0, 1) * (1 - (near[k] - 1) / 3));
      od.data[o + 3] = a;
    }
    octx.putImageData(od, 0, 0);
    const big = document.createElement('canvas'); big.width = ow * 2; big.height = oh * 2;
    const bctx = big.getContext('2d'); bctx.imageSmoothingEnabled = true; bctx.imageSmoothingQuality = 'high'; bctx.drawImage(out, 0, 0, ow * 2, oh * 2);
    return big;
  }
  return null;
}
const toBlob = (cv, type, q) => new Promise((res) => { try { cv.toBlob((b) => res(b), type || 'image/png', q); } catch (e) { res(null); } });
async function ensureImage(src) {
  if (S.imgCache[src.key]) return;
  S.imgCache[src.key] = null;
  try { const data = await loadImageData(src.blob || src.url); S.imgCache[src.key] = { url: src.blob ? URL.createObjectURL(src.blob) : src.url, data }; }
  catch (e) { S.imgCache[src.key] = { err: true }; }
  if (S.sheet && S.sheet.type === 'picker') renderSheet();
}
async function onZoomTap(ev) {
  const sh = S.sheet; if (!sh || sh.type !== 'picker') return;
  const src = photoSource(sh.back); const ci = src && S.imgCache[src.key]; if (!ci || !ci.data) return;
  const r = ev.target.getBoundingClientRect();
  const x = (ev.clientX - r.left) / r.width * ci.data.W, y = (ev.clientY - r.top) / r.height * ci.data.H;
  const s = Math.max(ci.data.W, ci.data.H) * 0.03;
  const cv = cutPicture(ci.data, [x - s, y - s, x + s, y + s], { x, y });
  if (sh.crop) URL.revokeObjectURL(sh.crop.url);
  sh.crop = null; sh.cropErr = null;
  if (!cv) { sh.cropErr = 'No food picture found there. Zoom in and tap right on the picture.'; renderSheet(); return; }
  const blob = await toBlob(cv, 'image/png');
  if (!blob) { sh.cropErr = 'That picture could not be cut out. Try again.'; renderSheet(); return; }
  sh.crop = { blob, url: URL.createObjectURL(blob) }; renderSheet();
  const body = $('#sheet-body'); if (body) body.scrollTop = 0;
}

/* ---------- writes ---------- */
function writeLog(p, d, change) {
  const date = addDays(p.startDate, d);
  const curLog = S.logs[date] || {};
  const doc = { planId: p.id, day: d + 1, done: Object.assign({}, curLog.done || {}), water: Number(curLog.water) || 0 };
  change(doc);
  S.logs = Object.assign({}, S.logs, { [date]: doc });
  render(); if (S.sheet && S.sheet.type === 'meal') renderSheet();
  persist('logs');
}
function tick(key, d) {
  const p = cur(); if (!p) return;
  writeLog(p, d == null ? S.dayIdx : d, (doc) => { if (doc.done[key]) delete doc.done[key]; else doc.done[key] = true; });
}
function readForm() { const sh = S.sheet; if (!sh || sh.type !== 'form') return; const n = $('#f-name'), d = $('#f-detail'); if (n) sh.form.name = n.value; if (d) sh.form.detail = d.value; }
async function saveForm() {
  const sh = S.sheet; readForm();
  const f = sh.form; const name = txt(f.name, 80);
  if (!name) { sh.err = 'Add the food name.'; renderSheet(); return; }
  const p = planById(sh.planId); if (!p) return closeSheet();
  const meal = { name, detail: txt(f.detail, 160), tag: f.tag || '' };
  if (f.cropBlob) { meal.pic = await savePic(f.cropBlob); URL.revokeObjectURL(f.cropUrl); }
  else if (f.pic) meal.pic = f.pic; else if (f.img) meal.img = f.img;
  p.days[sh.d].meals[sh.key] = meal;
  await persist('plans'); prunePics();
  S.sheet = { type: 'meal', planId: p.id, d: sh.d, key: sh.key }; renderSheet(); render(); toast('Meal updated');
}
function startEdit(plan, isNew, sourceBlob) {
  S.edit = { plan, isNew, day: 0, sourceBlob: sourceBlob || null };
  closeSheet(); render(); window.scrollTo(0, 0);
}
function discardEdit() {
  const e = S.edit; if (!e) return;
  for (const d of e.plan.days) for (const m of Object.values(d.meals)) if (m.cropUrl) URL.revokeObjectURL(m.cropUrl);
  for (const k of ['edit', 'editView']) { if (S.imgCache[k] && S.imgCache[k].url) URL.revokeObjectURL(S.imgCache[k].url); delete S.imgCache[k]; }
  S.edit = null;
}
async function saveEdit() {
  const e = S.edit; if (!e) return;
  const p = e.plan;
  for (const d of p.days) for (const m of Object.values(d.meals)) {
    if (m.cropBlob) { m.pic = await savePic(m.cropBlob); delete m.img; URL.revokeObjectURL(m.cropUrl); delete m.cropBlob; delete m.cropUrl; }
  }
  if (e.sourceBlob) p.sourcePic = await savePic(e.sourceBlob);
  const np = normPlan(p.id, toDoc(p));
  const idx = S.plans.findIndex((x) => x.id === np.id);
  if (idx >= 0) S.plans[idx] = np; else S.plans.push(np);
  sortPlans();
  await persist('plans');
  const title = np.title; discardEdit(); prunePics();
  // stay on the week that covers today; a week that starts later waits in Plans
  S.pickedOn = null; pickDefault();
  const showsNew = S.planId === np.id;
  S.tab = showsNew ? 'today' : 'plans'; render(); window.scrollTo(0, 0);
  toast(title + ' saved' + (np.startDate > todayStr() ? ' · starts ' + fmtShort(np.startDate) : ''));
}

/* ---------- backup ---------- */
function blobToDataURL(b) { return new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(r.error); r.readAsDataURL(b); }); }
async function makeBackup() {
  const images = {};
  for (const id of usedPics()) { try { const b = await store.get('img:' + id); if (b instanceof Blob) images[id] = await blobToDataURL(b); } catch (e) { /* skip */ } }
  const data = { app: 'diet-plan', version: 1, savedAt: new Date().toISOString(), plans: S.plans.map(toDoc), logs: S.logs, settings: S.settings, images };
  const name = 'diet-plan-backup-' + todayStr() + '.json';
  const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
  let file = null; try { file = new File([blob], name, { type: 'application/json' }); } catch (e) { /* older browsers */ }
  if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title: 'Diet plan backup' }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
}
async function readBackup(file) {
  try {
    const data = JSON.parse(await file.text());
    if (!data || data.app !== 'diet-plan' || !Array.isArray(data.plans)) throw new Error('bad');
    S.confirmRestore = { data, when: isDate(String(data.savedAt || '').slice(0, 10)) ? fmtLong(String(data.savedAt).slice(0, 10)) : 'that file' };
  } catch (e) { toast('That file is not a diet plan backup.'); S.confirmRestore = null; }
  render();
}
async function applyBackup() {
  const data = S.confirmRestore && S.confirmRestore.data; S.confirmRestore = null; if (!data) return render();
  const images = data.images && typeof data.images === 'object' ? data.images : {};
  for (const [id, url] of Object.entries(images)) {
    if (!PIC_RE.test(id) || typeof url !== 'string' || !/^data:image\/(png|jpeg|webp|gif);base64,/.test(url)) continue;
    try { const b = await (await fetch(url)).blob(); await store.set('img:' + id, b); if (S.picUrl[id]) URL.revokeObjectURL(S.picUrl[id]); S.picUrl[id] = URL.createObjectURL(b); } catch (e) { /* skip one picture */ }
  }
  S.plans = data.plans.map((p) => normPlan(p && p.id, p)).filter(Boolean); sortPlans();
  const logs = {}; if (data.logs && typeof data.logs === 'object') for (const [k, v] of Object.entries(data.logs)) if (isDate(k) && v && typeof v === 'object') logs[k] = { planId: txt(v.planId, 64), day: Number(v.day) || 0, done: (v.done && typeof v.done === 'object') ? Object.fromEntries(Object.keys(v.done).filter((x) => KEY_RE.test(x)).map((x) => [x, true])) : {}, water: clamp(Number(v.water) || 0, 0, 20) };
  S.logs = logs;
  const st = data.settings && typeof data.settings === 'object' ? data.settings : {};
  S.settings = { name: txt(st.name, 30), cycleStart: isDate(st.cycleStart) ? st.cycleStart : null, hideInstall: !!st.hideInstall };
  await persist('plans'); await persist('logs'); await persist('settings');
  await loadPics(); prunePics(); S.pickedOn = null; pickDefault(); S.tab = 'today'; render(); toast('Backup restored');
}

/* ---------- events ---------- */
function dismiss() {
  const sh = S.sheet; if (!sh) return;
  if (sh.type === 'picker' && sh.back.type === 'form') { if (sh.crop) URL.revokeObjectURL(sh.crop.url); S.sheet = sh.back; renderSheet(); return; }
  if (sh.type === 'form') { if (sh.form.cropUrl) URL.revokeObjectURL(sh.form.cropUrl); S.sheet = { type: 'meal', planId: sh.planId, d: sh.d, key: sh.key }; renderSheet(); return; }
  closeSheet();
}
document.addEventListener('click', (ev) => {
  if (ev.target && ev.target.id === 'zimg') { onZoomTap(ev); return; }
  const el = ev.target.closest('[data-act]'); if (!el) return;
  const a = el.dataset.act, sh = S.sheet;
  switch (a) {
    case 'tab': S.tab = el.dataset.tab; S.confirmDel = null; S.confirmRestore = null; render(); window.scrollTo(0, 0); break;
    case 'day': S.dayIdx = Number(el.dataset.i) || 0; S.pickedOn = todayStr(); render(); break;
    case 'goto': S.dayIdx = Number(el.dataset.i) || 0; S.pickedOn = todayStr(); S.tab = 'today'; render(); window.scrollTo(0, 0); break;
    case 'tick': tick(el.dataset.k); break;
    case 'water': { const p = cur(); if (!p) break; const want = Number(el.dataset.n) || 0; writeLog(p, S.dayIdx, (doc) => { doc.water = doc.water === want ? want - 1 : want; }); break; }
    case 'hide-install': S.settings = Object.assign({}, S.settings, { hideInstall: true }); persist('settings'); render(); break;
    case 'meal': openSheet({ type: 'meal', planId: S.planId, d: S.dayIdx, key: el.dataset.k }); break;
    case 'sheet-tick': if (sh) tick(sh.key, sh.d); break;
    case 'edit-meal': { const c = mealCtx(sh); if (!c || !c.meal || !c.slot) break; S.sheet = { type: 'form', planId: sh.planId, d: sh.d, key: sh.key, slotLabel: c.slot.label, form: Object.assign({}, c.meal) }; renderSheet(); break; }
    case 'form-cancel': dismiss(); break;
    case 'form-save': saveForm(); break;
    case 'pick': { readForm(); const pk = { type: 'picker', back: sh, tab: 'lib', zoom: 3 }; S.sheet = pk; renderSheet(); const src = photoSource(sh); if (src) ensureImage(src); break; }
    case 'epick': { const pk = { type: 'picker', back: { type: 'editor', key: el.dataset.k }, tab: 'lib', zoom: 3 }; openSheet(pk); const src = photoSource(pk.back); if (src) { pk.tab = 'photo'; renderSheet(); ensureImage(src); } break; }
    case 'ptab': sh.tab = el.dataset.tab; renderSheet(); break;
    case 'zoom': sh.zoom = clamp((sh.zoom || 3) + Number(el.dataset.z), 1, 6); renderSheet(); break;
    case 'izoom': sh.zoom = clamp((sh.zoom || 1) + Number(el.dataset.z), 1, 5); renderSheet(); break;
    case 'pick-lib': case 'pick-none': case 'crop-use': {
      const back = sh.back, t = pickerTarget(back);
      if (t.cropUrl) URL.revokeObjectURL(t.cropUrl);
      delete t.cropBlob; delete t.cropUrl; delete t.pic; delete t.img;
      if (a === 'pick-lib') t.img = el.dataset.key;
      if (a === 'crop-use' && sh.crop) { t.cropBlob = sh.crop.blob; t.cropUrl = sh.crop.url; sh.crop = null; }
      if (back.type === 'editor') { closeSheet(); render(); } else { if (sh.crop) URL.revokeObjectURL(sh.crop.url); S.sheet = back; renderSheet(); }
      break;
    }
    case 'crop-again': if (sh.crop) URL.revokeObjectURL(sh.crop.url); sh.crop = null; sh.cropErr = null; renderSheet(); break;
    case 'new-week': {
      const last = S.plans[S.plans.length - 1];
      openSheet({ type: 'new', form: { title: 'Week ' + (S.plans.length + 1), start: last ? addDays(planEnd(last), 1) : todayStr(), from: 'copy' } });
      break;
    }
    case 'new-create': {
      const f = sh.form; const title = txt(($('#nw-title') || {}).value, 40) || f.title; const start = ($('#nw-start') || {}).value;
      if (!isDate(start)) { sh.err = 'Pick the Day 1 date.'; renderSheet(); break; }
      const blank = !!($('#nw-blank') && $('#nw-blank').checked);
      const last = S.plans[S.plans.length - 1];
      let plan;
      if (last) { plan = clonePlan(last); plan.id = newId(); plan.sourcePic = null; if (blank) plan.days = plan.days.map(() => ({ meals: {} })); }
      else plan = normPlan(newId(), { slots: DEFAULT_SLOTS, days: [] });
      if (!plan.days.length) plan.days = Array.from({ length: 7 }, () => ({ meals: {} }));
      plan.title = title; plan.startDate = start;
      const blob = f.blob || null; f.url = null;
      startEdit(plan, true, blob);
      break;
    }
    case 'edit-plan': { const p = planById(el.dataset.id); if (p) startEdit(clonePlan(p), false, null); break; }
    case 'eday': if (S.edit) { S.edit.day = Number(el.dataset.i) || 0; render(); } break;
    case 'eimage': {
      const e = S.edit; if (!e) break;
      let url = null;
      if (e.sourceBlob) { if (!S.imgCache.editView) S.imgCache.editView = { url: URL.createObjectURL(e.sourceBlob) }; url = S.imgCache.editView.url; }
      else if (e.plan.sourcePic) url = S.picUrl[e.plan.sourcePic];
      if (url) openSheet({ type: 'image', url, zoom: 1 });
      break;
    }
    case 'edit-cancel': discardEdit(); render(); break;
    case 'edit-save': saveEdit(); break;
    case 'open-plan': { const p = planById(el.dataset.id); if (!p) break; S.planId = p.id; S.pickedOn = todayStr(); S.dayIdx = clamp(diffDays(p.startDate, todayStr()), 0, Math.max(0, p.days.length - 1)); S.tab = 'today'; render(); window.scrollTo(0, 0); break; }
    case 'original': { const p = planById(el.dataset.id); if (p && p.sourcePic && S.picUrl[p.sourcePic]) openSheet({ type: 'image', url: S.picUrl[p.sourcePic], zoom: 1 }); break; }
    case 'start': openSheet({ type: 'start', planId: el.dataset.id }); break;
    case 'start-save': {
      const v = ($('#start-date') || {}).value; const p = planById(sh.planId);
      if (!p || !isDate(v)) break;
      p.startDate = v; sortPlans(); persist('plans'); closeSheet(); S.pickedOn = null; pickDefault(); render(); toast('Day 1 is now ' + fmtShort(v));
      break;
    }
    case 'del': S.confirmDel = el.dataset.id; render(); break;
    case 'del-no': S.confirmDel = null; render(); break;
    case 'del-yes': {
      const id = el.dataset.id; S.confirmDel = null;
      S.plans = S.plans.filter((p) => p.id !== id);
      for (const dt of Object.keys(S.logs)) if (S.logs[dt] && S.logs[dt].planId === id) delete S.logs[dt];
      persist('plans'); persist('logs'); prunePics();
      if (S.planId === id) { S.pickedOn = null; pickDefault(); }
      render(); toast('Plan deleted');
      break;
    }
    case 'save-name': { S.settings = Object.assign({}, S.settings, { name: txt(($('#set-name') || {}).value, 30) }); persist('settings'); toast('Saved'); break; }
    case 'cycle': openSheet({ type: 'cycle' }); break;
    case 'cycle-save': case 'cycle-clear': {
      const v = a === 'cycle-clear' ? null : ($('#cyc-date') || {}).value;
      if (a === 'cycle-save' && !isDate(v)) break;
      S.settings = Object.assign({}, S.settings, { cycleStart: v }); persist('settings'); closeSheet(); render();
      break;
    }
    case 'backup': makeBackup().catch(() => toast('Could not make the backup.')); break;
    case 'restore': { const inp = $('#restore-file'); inp.value = ''; inp.click(); break; }
    case 'restore-yes': applyBackup(); break;
    case 'restore-no': S.confirmRestore = null; render(); break;
    case 'close': dismiss(); break;
  }
});
document.addEventListener('input', (ev) => {
  const t = ev.target; if (!S.edit || !t.dataset || !t.dataset.f) return;
  const day = S.edit.plan.days[S.edit.day]; const k = t.dataset.k;
  if (!day.meals[k]) day.meals[k] = { name: '', detail: '', tag: '' };
  day.meals[k][t.dataset.f === 'detail' ? 'detail' : 'name'] = t.value;
});
document.addEventListener('change', async (ev) => {
  const t = ev.target;
  if (t.id === 'nw-file' && t.files && t.files[0] && S.sheet && S.sheet.type === 'new') {
    const f = S.sheet.form; const file = t.files[0];
    f.title = ($('#nw-title') || {}).value || f.title; f.start = ($('#nw-start') || {}).value || f.start; f.from = ($('#nw-blank') && $('#nw-blank').checked) ? 'blank' : 'copy';
    try {
      const data = await loadImageData(file);
      const okType = ['image/jpeg', 'image/png', 'image/webp'].includes(file.type);
      const blob = (okType && !data.scaled && file.size < 12 * 1024 * 1024) ? file : await toBlob(data.cv, 'image/jpeg', 0.9);
      if (!blob) throw new Error('encode');
      if (f.url) URL.revokeObjectURL(f.url);
      f.blob = blob; f.url = URL.createObjectURL(blob); S.sheet.err = null;
      S.imgCache.edit = { url: f.url, data };
    } catch (e) { S.sheet.err = 'This image could not be opened. Take a screenshot of the plan and choose that.'; }
    renderSheet();
  }
  if (t.id === 'restore-file' && t.files && t.files[0]) { S.tab = 'plans'; readBackup(t.files[0]); }
});
document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && S.sheet) dismiss(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && S.ready && !S.edit) { if (S.pickedOn !== todayStr()) { S.pickedOn = null; pickDefault(); } render(); } });
setInterval(() => { if (!document.hidden && S.ready && !S.edit && !S.sheet && S.tab === 'today') render(); }, 60000);

/* ---------- start ---------- */
async function boot() {
  const [plans, logs, settings] = await Promise.all([store.get('plans'), store.get('logs'), store.get('settings')]);
  S.plans = Array.isArray(plans) ? plans.map((p) => normPlan(p && p.id, p)).filter(Boolean) : [];
  S.logs = logs && typeof logs === 'object' ? logs : {};
  S.settings = settings && typeof settings === 'object' ? settings : {};
  if (!S.plans.length && !(Array.isArray(plans))) {
    try { const r = await fetch('data/week-1.json', { cache: 'no-cache' }); const p = normPlan('week-1', await r.json()); if (p) { S.plans = [p]; await persist('plans'); } } catch (e) { /* offline on first open */ }
  }
  sortPlans(); await loadPics(); pickDefault();
  S.ready = true; render();
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
}
if ('serviceWorker' in navigator) window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });
boot();
})();
