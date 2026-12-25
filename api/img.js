// Sert les images / fichiers stockés dans Redis (hébergement sans Vercel Blob).
const kv = require('./_kv');
module.exports = async (req, res) => {
  const id = String((req.query && req.query.id) || '').replace(/[^a-z0-9_-]/gi, '').slice(0, 60);
  try {
    const raw = kv.enabled() && id ? await kv.get('tl:img:' + id) : null;
    if (!raw) return res.status(404).send('Not found');
    const { ct, b } = JSON.parse(raw);
    res.setHeader('Content-Type', ct || 'application/octet-stream');
    res.setHeader('Cache-Control', 'public, max-age=31536000, s-maxage=31536000, immutable');
    return res.status(200).send(Buffer.from(b, 'base64'));
  } catch (e) { return res.status(500).send('Error'); }
};
