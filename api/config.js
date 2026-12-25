const { list, put } = require('@vercel/blob');
const { isAdmin, readBody } = require('./_lib');
const kv = require('./_kv');

const FILE = 'config.json';
const E = 'Fonction exponentielle';
const PRESET = Object.fromEntries([
  ...['1DsSh0v0ftQ4dxROSbVhELIDhXWfGO61E','1Fl6Qu-ak4AEZ7YmnnztfwMLVa2FmtN3i','1DvWcbdmZTmGVuz7076o9ufWBU3mbXFn4','1sWiJZHz3YZcAgwvA-17kmPsULsOZCrC8','1-G-IPLcG7-mIVaAOREy9vR6vaIdtlTUz','17b4idTdypt2Esv4FbYgjfJy4PiJgt64O','1HwU8gCKydnwlQCuDkF72VcIbrz1Qwjkb','1nQ0CULdYznXzM5ZTKRlgdKdJDu6AN7qC','1qE00ZebIYk7oKO1t2W0xGmFlPQOyVVtA','129YBkETVL650Fp8os75odKT59R2OIROU','11eZargF1OO0eKYXYVU8-xegxIDqXUPn9'].map((i) => ['d' + i, { chapter: E }]),
  ['d12MwrNN-vF9mjJt9GlW3O6fv-8wgK4EK9', { chapter: 'Les suites' }],
  ['d1ZHVLqCoXrleqY12Ah3Um-7oZsPM3_MwQ', { chapter: 'Les fonctions' }],
]);
const STEPS = ['resume', 'video', 'exos', 'corr'];
const FIL = ['sci', 'math', 'tech', 'gest', 'lit', 'lang'];

const DEFAUT = {
  inscs: [{ id: 'main', open: false, template: 'soutien', title: 'Inscription aux cours de soutien', intro: '', deadline: '', fields: { email: true, parent: true, message: true } }],
  formations: [],
  counts: {},
  chapStyle: {},
  contact: { name: 'Adane Tahar Meziane', email: '', instagram: 'adane_tahar_meziane', facebook: 'ADANE Tahar meziane' },
  meets: [],
  items: [],
  meta: PRESET,
  niveaux: [
    { id: 'term', name: 'Terminale', drive: ['1V7gaz9p6rDpRXz3-dKtaOQMKIxXggvEu', '1TL77eAiQML8Uxs1n0qPSQJgGAyiCtBwY'] },
    { id: '2as', name: '2AS', drive: [] },
    { id: '1as', name: '1AS', drive: [] },
  ],
  annonces: [],
  hidden: ['d1C2-Cm70o6E3r0hTV4kmtc0a0jOKRn7s2', 'd1TLquSpEmAtamV7-py_lGJMswbYDb1Ulx', 'd13z5WeLz4dZHCxaifqz6dNVEM4Zkyyj8f'],
  script: '',
};

let cfgUrl = '', lastGood = null, lastAt = 0;
let migTried = false;
async function readKV() {
  const raw = await kv.get('tl:config');
  if (raw) return JSON.parse(raw);
  if (!migTried) { // première utilisation : on récupère l'ancienne config Blob si elle est encore lisible
    migTried = true;
    try { const old = await readBlob(); await kv.set('tl:config', JSON.stringify(old)); return old; } catch (e) { /* Blob bloqué : config par défaut */ }
  }
  return structuredClone(DEFAUT);
}
async function readOnce() {
  const raw = kv.enabled() ? await readKV() : await readBlob();
  const c = { ...structuredClone(DEFAUT), ...raw };
  if (!Array.isArray(raw.inscs) && raw.insc) c.inscs = [{ id: 'main', ...raw.insc }];
  c.niveaux = c.niveaux.map((n) => (typeof n === 'string' ? { id: n, name: n, drive: [] } : n));
  return c;
}
async function readBlob() {
  if (!cfgUrl) {
    const { blobs } = await list({ prefix: FILE });
    const b = blobs.find((x) => x.pathname === FILE);
    if (!b) return {};
    cfgUrl = b.url;
  }
  const r = await fetch(cfgUrl + '?t=' + Date.now(), { cache: 'no-store' });
  if (!r.ok) { cfgUrl = ''; throw new Error('Lecture impossible (code ' + r.status + ').'); }
  return r.json();
}
// Lecture avec une nouvelle tentative ; en lecture seule (soft), on sert la dernière version connue plutôt qu'une erreur.
async function read(soft) {
  if (soft && lastGood && Date.now() - lastAt < 15000) return structuredClone(lastGood); // lectures publiques : 15 s en mémoire, moins d'appels au stockage
  try {
    let c;
    try { c = await readOnce(); } catch (e) { await new Promise((r) => setTimeout(r, 400)); c = await readOnce(); }
    lastGood = c; lastAt = Date.now();
    return structuredClone(c);
  } catch (e) {
    if (soft && lastGood) return structuredClone(lastGood);
    throw e;
  }
}

const write = (c) => {
  lastAt = 0;
  if (kv.enabled()) return kv.set('tl:config', JSON.stringify(c));
  return put(FILE, JSON.stringify(c), { access: 'public', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json', cacheControlMaxAge: 60 });
};
const clean = (v, n) => String(v || '').trim().slice(0, n);
const folders = (v) => (String(v || '').match(/[-\w]{20,}/g) || []).slice(0, 10);

const tags = (d) => ({
  step: STEPS.includes(d.step) ? d.step : '',
  bac: !!d.bac,
  year: /^20\d\d$/.test(String(d.year || '')) ? String(d.year) : '',
  filiere: FIL.includes(d.filiere) ? d.filiere : '',
});

function apply(c, d) {
  const id = Date.now().toString(36);
  if (d.action === 'level-add') {
    const name = clean(d.name, 40);
    if (!name || c.niveaux.some((n) => n.name.toLowerCase() === name.toLowerCase())) return 'Nom vide ou niveau déjà existant.';
    c.niveaux.push({ id, name, drive: folders(d.drive) });
  } else if (d.action === 'level-drive') {
    const n = c.niveaux.find((x) => x.id === d.id);
    if (!n) return 'Niveau introuvable.';
    n.drive = folders(d.drive);
  } else if (d.action === 'level-del') {
    c.niveaux = c.niveaux.filter((x) => x.id !== d.id);
  } else if (d.action === 'note-save') {
    const a = { title: clean(d.title, 150), body: clean(d.body, 2000), niveau: clean(d.niveau, 40), pin: !!d.pin };
    if (!a.title || !a.body) return 'Titre et message obligatoires.';
    const old = c.annonces.find((x) => x.id === d.id);
    if (old) Object.assign(old, a);
    else c.annonces = [{ id, date: new Date().toISOString(), ...a }, ...c.annonces].slice(0, 100);
  } else if (d.action === 'note-del') {
    c.annonces = c.annonces.filter((x) => x.id !== d.id);
  } else if (d.action === 'toggle') {
    const v = clean(d.id, 80);
    c.hidden = c.hidden.includes(v) ? c.hidden.filter((x) => x !== v) : [...c.hidden, v];
  } else if (d.action === 'script') {
    const u = clean(d.url, 300);
    if (u && !/^https:\/\/script\.google\.com\/macros\/s\/[-\w]+\/exec$/.test(u)) return 'URL de script invalide (elle doit finir par /exec).';
    c.script = u;
  } else if (d.action === 'meet-add') {
    const start = new Date(d.start), url = clean(d.url, 300), title = clean(d.title, 150);
    if (!title || isNaN(start) || !/^https:\/\//.test(url)) return 'Titre, date et lien https obligatoires.';
    c.meets = [...c.meets, { id, title, niveau: clean(d.niveau, 40), start: start.toISOString(), url }].slice(-50);
  } else if (d.action === 'meet-del') {
    c.meets = c.meets.filter((x) => x.id !== d.id);
  } else if (d.action === 'item-add') {
    const url = clean(d.url, 400), title = clean(d.title, 150);
    if (!title || !/^https:\/\//.test(url)) return 'Titre et lien https obligatoires.';
    c.items = [{ id, title, url, niveau: clean(d.niveau, 40), chapter: clean(d.chapter, 80), date: new Date().toISOString(), ...tags(d) }, ...c.items].slice(0, 300);
  } else if (d.action === 'item-del') {
    c.items = c.items.filter((x) => x.id !== d.id);
  } else if (d.action === 'meta') {
    const k = clean(d.id, 120);
    if (!k) return 'Document introuvable.';
    c.meta[k] = { ...(c.meta[k] || {}), title: clean(d.title, 150), niveau: clean(d.niveau, 40), chapter: clean(d.chapter, 80), ...tags(d) };
  } else if (d.action === 'meta-bulk') {
    const ids = (Array.isArray(d.ids) ? d.ids : []).map((x) => clean(x, 120)).filter(Boolean).slice(0, 300);
    if (!ids.length) return 'Aucun élément sélectionné.';
    const set = {};
    if (d.niveau) set.niveau = clean(d.niveau, 40);
    if (d.chapter) set.chapter = clean(d.chapter, 80);
    if (STEPS.includes(d.step)) set.step = d.step;
    ids.forEach((k) => { c.meta[k] = { ...(c.meta[k] || {}), ...set }; });
    if (d.hide === 'hide') c.hidden = [...new Set([...c.hidden, ...ids])];
    if (d.hide === 'show') c.hidden = c.hidden.filter((x) => !ids.includes(x));
  } else if (d.action === 'insc-toggle') {
    const F = c.inscs.find((x) => x.id === d.id);
    if (!F) return 'Inscription introuvable.';
    F.open = !F.open;
  } else if (d.action === 'insc-add') {
    if (c.inscs.length >= 10) return 'Maximum 10 inscriptions.';
    const tpl = ['soutien', 'univ', 'libre'].includes(d.template) ? d.template : 'soutien';
    c.inscs.push({ id, open: false, template: tpl, title: clean(d.title, 120) || 'Nouvelle inscription', intro: '', deadline: '', fields: { email: true, parent: tpl === 'soutien', message: true } });
  } else if (d.action === 'insc-del') {
    c.inscs = c.inscs.filter((x) => x.id !== d.id);
  } else if (d.action === 'insc-settings') {
    const F = c.inscs.find((x) => x.id === d.id);
    if (!F) return 'Inscription introuvable.';
    Object.assign(F, { template: ['soutien', 'univ', 'libre'].includes(d.template) ? d.template : 'soutien', title: clean(d.title, 120), intro: clean(d.intro, 600), deadline: /^\d{4}-\d\d-\d\d$/.test(d.deadline || '') ? d.deadline : '', sessionLimit: Math.max(0, Math.min(200, parseInt(d.sessionLimit, 10) || 0)), fields: { email: !!d.f_email, parent: !!d.f_parent, message: !!d.f_message } });
  } else if (d.action === 'formation-save') {
    const title = clean(d.title, 150), image = clean(d.image, 400);
    if (!title) return 'Titre obligatoire.';
    if (image && !/^https:\/\//.test(image)) return 'Image invalide.';
    const CATS = ['cours', 'resume', 'exos', 'corriges', 'examens', 'videos'];
    const rawLinks = Array.isArray(d.links) ? d.links : String(d.links || '').split('\n').map((l) => { const m = l.split('|'), url = m.pop(); return { title: m.join('|'), url, cat: 'cours' }; });
    const links = rawLinks.slice(0, 80).map((l) => { const url = clean(l && l.url, 400); return /^https:\/\//.test(url) ? { title: clean(l.title, 100) || url, url, cat: CATS.includes(l.cat) ? l.cat : 'cours' } : null; }).filter(Boolean);
    const lines = (v, n, w) => (Array.isArray(v) ? v : String(v || '').split('\n')).map((x) => clean(x, w)).filter(Boolean).slice(0, n);
    const gal = (Array.isArray(d.gallery) ? d.gallery : String(d.gallery || '').split('\n')).map((x) => clean(x, 400)).filter((x) => /^https:\/\//.test(x)).slice(0, 8);
    const f = { gallery: gal, color: /^#[0-9a-f]{6}$/i.test(d.color || '') ? d.color : '', title, desc: clean(d.desc, 3000), date: d.date && !isNaN(new Date(d.date)) ? new Date(d.date).toISOString() : '', duration: clean(d.duration, 80), price: clean(d.price, 40), places: Math.max(0, Math.min(1000, parseInt(d.places, 10) || 0)), image, links, level: clean(d.level, 80), subject: clean(d.subject, 80), teacher: clean(d.teacher, 80), degree: ['oui', 'non'].includes(d.degree) ? d.degree : '', objectives: lines(d.objectives, 12, 200), program: lines(d.program, 30, 300), news: lines(d.news, 10, 300) };
    const old = c.formations.find((x) => x.id === d.id);
    if (old && JSON.stringify(old.news || []) === JSON.stringify(f.news)) f.newsAt = old.newsAt; else f.newsAt = f.news.length ? new Date().toISOString() : '';
    if (!old) f.newsAt = f.news.length ? new Date().toISOString() : '';
    if (old) Object.assign(old, f); else c.formations = [{ id, created: new Date().toISOString(), ...f }, ...c.formations].slice(0, 100);
  } else if (d.action === 'level-rename') {
    const n = c.niveaux.find((x) => x.id === d.id);
    const name = clean(d.name, 40);
    if (!n) return 'Niveau introuvable.';
    if (!name) return 'Le nom ne peut pas être vide.';
    if (c.niveaux.some((x) => x.id !== n.id && x.name.toLowerCase() === name.toLowerCase())) return 'Un niveau porte déjà ce nom.';
    const old = n.name;
    if (old === name) return null;
    if (n.bac === undefined) n.bac = /term|bac|3\s*as|ثالثة|بكالوريا/i.test(old); // garde l'onglet BAC tel qu'il était
    n.name = name;
    const sw = (o) => { if (o && o.niveau === old) o.niveau = name; };
    c.annonces.forEach(sw); c.meets.forEach(sw); c.items.forEach(sw); Object.values(c.meta || {}).forEach(sw);
    c.formations.forEach((f) => { if (f.level === old) f.level = name; });
    const cs = {}; Object.keys(c.chapStyle || {}).forEach((k) => { cs[k.startsWith(old + '||') ? name + k.slice(old.length) : k] = c.chapStyle[k]; }); c.chapStyle = cs;
    if (c.counts && old in c.counts) { c.counts[name] = (c.counts[name] || 0) + c.counts[old]; delete c.counts[old]; }
  } else if (d.action === 'config-restore') {
    const o = d.data;
    if (!o || typeof o !== 'object' || !Array.isArray(o.niveaux)) return 'Fichier de sauvegarde invalide.';
    ['niveaux', 'annonces', 'hidden', 'meets', 'items', 'formations'].forEach((k) => { if (Array.isArray(o[k])) c[k] = o[k]; });
    ['meta', 'chapStyle', 'contact'].forEach((k) => { if (o[k] && typeof o[k] === 'object' && !Array.isArray(o[k])) c[k] = o[k]; });
    if (typeof o.script === 'string') c.script = o.script.slice(0, 400);
    if (Array.isArray(o.inscs)) c.inscs = o.inscs; else if (o.insc && typeof o.insc === 'object') c.inscs = [{ id: 'main', ...o.insc }];
  } else if (d.action === 'level-style') {
    const n = c.niveaux.find((x) => x.id === d.id);
    if (!n) return 'Niveau introuvable.';
    const col = /^#[0-9a-f]{6}$/i.test(d.color || '') ? d.color : '', img = /^https:\/\//.test(d.image || '') ? clean(d.image, 400) : '';
    const anim = ['float', 'drift', 'pulse', 'shine', 'wave', 'none'].includes(d.anim) ? d.anim : 'float';
    if (d.reset) delete n.style; else n.style = { color: col, image: img, anim };
  } else if (d.action === 'level-opts') {
    const n = c.niveaux.find((x) => x.id === d.id);
    if (!n) return 'Niveau introuvable.';
    n.bac = !!d.bac;
  } else if (d.action === 'chapter-style') {
    const key = clean(d.niveau, 40) + '||' + clean(d.chapter, 80), col = /^#[0-9a-f]{6}$/i.test(d.color || '') ? d.color : '', img = /^https:\/\//.test(d.image || '') ? clean(d.image, 400) : '';
    c.chapStyle = { ...(c.chapStyle || {}) };
    if (!col && !img) delete c.chapStyle[key]; else c.chapStyle[key] = { color: col, image: img };
    if (Object.keys(c.chapStyle).length > 300) return 'Trop de styles.';
  } else if (d.action === 'contact-save') {
    c.contact = { name: clean(d.name, 80), email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email || '') ? clean(d.email, 120) : '', instagram: clean(d.instagram, 80).replace(/^@|^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/\/.*$/, ''), facebook: clean(d.facebook, 200) };
  } else if (d.action === 'restore-item') {
    const L = ['annonces', 'meets', 'items', 'formations'].includes(d.list) ? d.list : '', it = d.item;
    if (!L || !it || typeof it !== 'object' || typeof it.id !== 'string' || JSON.stringify(it).length > 8000) return 'Restauration impossible.';
    if (!c[L].some((x) => x.id === it.id)) c[L] = [it, ...c[L]];
  } else if (d.action === 'formation-del') {
    c.formations = c.formations.filter((x) => x.id !== d.id);
  } else if (d.action === 'chapter-rename') {
    const to = clean(d.to, 80);
    String(d.ids || '').split(',').slice(0, 300).map((x) => clean(x, 120)).filter(Boolean).forEach((k) => { c.meta[k] = { ...(c.meta[k] || {}), chapter: to }; });
  } else return 'Demande invalide.';
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', req.method === 'GET' && !(req.query && req.query.fresh) ? 'public, s-maxage=20, stale-while-revalidate=300' : 'no-store');
  try {
    if (req.method === 'GET') return res.status(200).json(await read(true));
    if (req.method !== 'POST') return res.status(405).json({ error: 'Méthode non autorisée.' });
    if (!isAdmin(req)) {
      await new Promise((r) => setTimeout(r, 600));
      return res.status(401).json({ error: 'Mot de passe incorrect.' });
    }
    const d = req.body || JSON.parse((await readBody(req, 20000)).toString() || '{}');
    const c = await read();
    const error = apply(c, d);
    if (error) return res.status(400).json({ error });
    await write(c);
    lastGood = c; lastAt = Date.now();
    res.status(200).json(c);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Stockage Vercel Blob indisponible : ' + e.message });
  }
};

module.exports.read = read;
module.exports.write = write;
