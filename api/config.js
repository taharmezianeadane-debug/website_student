const { list, put } = require('@vercel/blob');
const { isAdmin, readBody } = require('./_lib');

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
  settings: { whatsapp: '' },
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

async function read() {
  const { blobs } = await list({ prefix: FILE });
  const b = blobs.find((x) => x.pathname === FILE);
  if (!b) return structuredClone(DEFAUT);
  const r = await fetch(b.url + '?t=' + Date.now(), { cache: 'no-store' });
  if (!r.ok) throw new Error('Lecture impossible.');
  const c = { ...structuredClone(DEFAUT), ...(await r.json()) };
  c.niveaux = c.niveaux.map((n) => (typeof n === 'string' ? { id: n, name: n, drive: [] } : n));
  return c;
}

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
  } else if (d.action === 'settings') {
    const w = clean(d.whatsapp, 300);
    if (w && !/^https:\/\/(chat\.whatsapp\.com|whatsapp\.com\/channel|wa\.me)\/[-\w/?=&.%]+$/.test(w)) return 'Lien WhatsApp invalide (chat.whatsapp.com, whatsapp.com/channel ou wa.me).';
    c.settings = { ...c.settings, whatsapp: w };
  } else if (d.action === 'chapter-rename') {
    const to = clean(d.to, 80);
    String(d.ids || '').split(',').slice(0, 300).map((x) => clean(x, 120)).filter(Boolean).forEach((k) => { c.meta[k] = { ...(c.meta[k] || {}), chapter: to }; });
  } else return 'Demande invalide.';
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    if (req.method === 'GET') return res.status(200).json(await read());
    if (req.method !== 'POST') return res.status(405).json({ error: 'Méthode non autorisée.' });
    if (!isAdmin(req)) {
      await new Promise((r) => setTimeout(r, 600));
      return res.status(401).json({ error: 'Mot de passe incorrect.' });
    }
    const d = req.body || JSON.parse((await readBody(req, 20000)).toString() || '{}');
    const c = await read();
    const error = apply(c, d);
    if (error) return res.status(400).json({ error });
    await put(FILE, JSON.stringify(c), { access: 'public', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json', cacheControlMaxAge: 60 });
    res.status(200).json(c);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Stockage Vercel Blob indisponible : ' + e.message });
  }
};
