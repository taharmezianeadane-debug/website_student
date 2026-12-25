const cfg = require('./config');
const E = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Page de partage d'une formation : aperçu riche (image, tarif, description) dans WhatsApp / Facebook, puis redirection vers la fiche.
module.exports = async (req, res) => {
  const id = String((req.query && req.query.f) || '').slice(0, 40);
  const base = 'https://' + (req.headers['x-forwarded-host'] || req.headers.host);
  let f = null;
  try { f = (await cfg.read(true)).formations.find((x) => x.id === id) || null; } catch (e) { /* aperçu par défaut */ }
  const title = f ? f.title : 'Tahar Learning';
  const bits = f ? [f.price && 'Tarif : ' + f.price, f.level && 'Niveau : ' + f.level, f.duration && 'Durée : ' + f.duration, f.degree === 'oui' && 'Diplômante'].filter(Boolean).join(' · ') : '';
  const desc = ((bits ? bits + ' — ' : '') + (f ? String(f.desc || '').replace(/\s+/g, ' ') : 'Cours et formations de mathématiques')).slice(0, 220);
  const img = (f && (f.image || (f.gallery || [])[0])) || base + '/logo-300.png';
  const dest = '/#/formation/' + encodeURIComponent(id);
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=600');
  res.status(200).send(`<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>${E(title)}</title><meta name="viewport" content="width=device-width,initial-scale=1">
<meta property="og:type" content="website"><meta property="og:site_name" content="Tahar Learning"><meta property="og:title" content="${E(title)}"><meta property="og:description" content="${E(desc)}"><meta property="og:image" content="${E(img)}"><meta property="og:url" content="${E(base + '/f/' + encodeURIComponent(id))}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${E(title)}"><meta name="twitter:description" content="${E(desc)}"><meta name="twitter:image" content="${E(img)}">
<meta http-equiv="refresh" content="0;url=${E(dest)}"></head><body><script>location.replace(${JSON.stringify(dest)})</script><a href="${E(dest)}">${E(title)}</a></body></html>`);
};
