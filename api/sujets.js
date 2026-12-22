const { readIndex } = require('./_lib');

// Liste publique (lecture seule)
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', req.method === 'GET' && !(req.query && req.query.fresh) ? 'public, s-maxage=20, stale-while-revalidate=300' : 'no-store');
  try {
    const items = await readIndex();
    items.sort((a, b) => String(b.date).localeCompare(String(a.date)));
    res.status(200).json(
      items.map(({ id, title, niveau, domaine, type, ext, size, url, date }) => ({
        id, title, niveau, domaine, type, ext, size, url, date,
      }))
    );
  } catch (e) {
    res.status(500).json({ error: 'Service momentanément indisponible.' });
  }
};
