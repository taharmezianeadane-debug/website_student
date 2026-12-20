const { readIndex } = require('./_lib');

// Liste publique des sujets (lecture seule)
module.exports = async (req, res) => {
  try {
    const items = await readIndex();
    items.sort((a, b) => b.date.localeCompare(a.date));
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json(items);
  } catch (e) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};
