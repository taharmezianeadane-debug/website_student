const cfg = require('./config');

// Relais du script Google Drive : la réponse est mise en cache sur le CDN (2 min),
// les élèves n'attendent plus la lenteur d'Apps Script.
module.exports = async (req, res) => {
  const fresh = !!(req.query && req.query.fresh);
  try {
    const c = await cfg.read(true);
    if (!c.script) { res.setHeader('Cache-Control', 'public, s-maxage=30'); return res.status(200).json([]); }
    const r = await fetch(c.script, { redirect: 'follow' });
    if (!r.ok) throw new Error('script');
    const j = await r.json();
    res.setHeader('Cache-Control', fresh ? 'no-store' : 'public, s-maxage=120, stale-while-revalidate=3600');
    return res.status(200).json(j);
  } catch (e) {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(502).json({ error: 'Drive indisponible.' });
  }
};
