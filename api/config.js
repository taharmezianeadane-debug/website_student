const { list, put } = require('@vercel/blob');
const { isAdmin, readBody } = require('./_lib');

const FILE = 'config.json';
const DEFAUT = {
  niveaux: ['1AS', '2AS', 'Terminale', 'L1', 'L2'],
  domaines: ['Algèbre', 'Analyse', 'Géométrie', 'Probabilités'],
  annonces: [],
};

async function read() {
  const { blobs } = await list({ prefix: FILE });
  const b = blobs.find((x) => x.pathname === FILE);
  if (!b) return { ...DEFAUT };
  const r = await fetch(b.url + '?t=' + Date.now(), { cache: 'no-store' });
  if (!r.ok) throw new Error('Lecture impossible.');
  return { ...DEFAUT, ...(await r.json()) };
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
    // Vercel peut avoir déjà lu le corps JSON
    const d = req.body || JSON.parse((await readBody(req, 20000)).toString() || '{}');
    const c = await read();
    const clean = (v, n) => String(v || '').trim().slice(0, n);
    if (!['niveaux', 'domaines', 'annonces'].includes(d.kind)) return res.status(400).json({ error: 'Demande invalide.' });

    if (d.action === 'del') {
      c[d.kind] = c[d.kind].filter((x) => (x.id || x) !== d.value);
    } else if (d.kind === 'annonces') {
      const a = { id: Date.now().toString(36), title: clean(d.title, 150), body: clean(d.body, 2000), domaine: clean(d.domaine, 60), niveau: clean(d.niveau, 60), date: new Date().toISOString() };
      if (!a.title || !a.body) return res.status(400).json({ error: 'Titre et message obligatoires.' });
      c.annonces = [a, ...c.annonces].slice(0, 100);
    } else {
      const v = clean(d.value, 60);
      if (!v) return res.status(400).json({ error: 'Nom obligatoire.' });
      if (!c[d.kind].includes(v)) c[d.kind] = [...c[d.kind], v];
    }

    await put(FILE, JSON.stringify(c), { access: 'public', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json', cacheControlMaxAge: 60 });
    res.status(200).json(c);
  } catch (e) {
    res.status(500).json({ error: 'Service momentanément indisponible.' });
  }
};
