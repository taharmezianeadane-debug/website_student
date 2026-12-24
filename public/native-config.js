// Pont pour l'app native (Capacitor) : l'app est installée localement,
// mais l'API reste sur Vercel. Sur le web, rien ne change (base vide).
(function () {
  var API_BASE = 'https://websitestudent.vercel.app'; // <- remplacer par l'URL Vercel réelle
  if (!window.Capacitor) return;
  var nativeFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    if (typeof input === 'string' && input.indexOf('/api/') === 0) {
      return nativeFetch(API_BASE + input, init);
    }
    return nativeFetch(input, init);
  };
})();
