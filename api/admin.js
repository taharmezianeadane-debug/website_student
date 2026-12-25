const { put, del } = require('@vercel/blob');
const kv = require('./_kv');
const { readIndex, writeIndex, isAdmin, readBody } = require('./_lib');

const ALLOWED = {
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  ppt: 'application/vnd.ms-powerpoint',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  zip: 'application/zip',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
};

const slug = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || 'fichier';

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');

  if (!isAdmin(req)) {
    await new Promise((r) => setTimeout(r, 600)); // ralentit les tentatives
    return res.status(401).json({ error: 'Mot de passe incorrect.' });
  }

  try {
    // Vérification du mot de passe
    if (req.method === 'GET') return res.status(200).json({ ok: true });

    // Ajout d'un sujet
    if (req.method === 'POST') {
      const q = req.query;
      if (q.kind === 'image') {
        const IMG = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp' };
        const fn = String(q.filename || ''), x = fn.split('.').pop().toLowerCase();
        if (!IMG[x]) return res.status(400).json({ error: 'Image JPG, PNG ou WEBP uniquement.' });
        const img = await readBody(req);
        if (!img.length) return res.status(400).json({ error: 'Image vide.' });
        if (kv.enabled()) { const iid = 'i' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); await kv.set('tl:img:' + iid, JSON.stringify({ ct: IMG[x], b: img.toString('base64') })); return res.status(201).json({ ok: true, url: 'https://' + (req.headers['x-forwarded-host'] || req.headers.host) + '/api/img?id=' + iid }); }
        const b = await put(`images/${Date.now().toString(36)}-${slug(fn)}`, img, { access: 'public', addRandomSuffix: false, contentType: IMG[x] });
        return res.status(201).json({ ok: true, url: b.url });
      }
      const title = String(q.title || '').trim().slice(0, 150);
      const type = String(q.type || 'Sujet').trim().slice(0, 40);
      const niveau = String(q.niveau || '').trim().slice(0, 60);
      const domaine = String(q.domaine || '').trim().slice(0, 60);
      const filename = String(q.filename || '').trim();
      const ext = filename.split('.').pop().toLowerCase();

      if (!title) return res.status(400).json({ error: 'Titre obligatoire.' });
      if (!ALLOWED[ext]) {
        return res.status(400).json({ error: 'Format non autorisé (PDF, Word, PowerPoint, ZIP, image).' });
      }

      const body = await readBody(req);
      if (!body.length) return res.status(400).json({ error: 'Fichier vide.' });

      const id = Date.now().toString(36);
      const blob = kv.enabled() ? await (async () => { await kv.set('tl:img:f' + id, JSON.stringify({ ct: ALLOWED[ext], b: body.toString('base64') })); return { url: '/api/img?id=f' + id, pathname: 'f' + id }; })() : await put(`sujets/${id}-${slug(filename)}`, body, {
        access: 'public',
        addRandomSuffix: false,
        contentType: ALLOWED[ext],
      });

      const items = await readIndex();
      items.push({
        id,
        title,
        type,
        niveau,
        domaine,
        ext,
        size: body.length,
        url: blob.url,
        pathname: blob.pathname,
        date: new Date().toISOString(),
      });
      await writeIndex(items);
      return res.status(201).json({ ok: true });
    }

    // Suppression
    if (req.method === 'DELETE') {
      const id = String(req.query.id || '').replace(/[^a-z0-9]/gi, '');
      const items = await readIndex();
      const item = items.find((i) => i.id === id);
      if (!item) return res.status(404).json({ error: 'Introuvable.' });
      if (kv.enabled() && String(item.url).startsWith('/api/img')) await kv.del('tl:img:' + item.pathname); else await del(item.url);
      await writeIndex(items.filter((i) => i.id !== id));
      return res.status(200).json({ ok: true });
    }

    res.status(405).json({ error: 'Méthode non autorisée.' });
  } catch (e) {
    res.status(500).json({ error: e.message || 'Erreur serveur' });
  }
};
