// Vérification Google Search Console (servie à l'URL exacte, sans redirection .html)
module.exports = (req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.status(200).send('google-site-verification: googlefcca91b5878b6a8e.html');
};
