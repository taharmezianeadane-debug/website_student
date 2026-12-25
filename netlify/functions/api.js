// Adaptateur Netlify : fait tourner les fonctions du dossier api/ (format Vercel) sur Netlify Functions.
const H = {
  config: require('../../api/config'),
  admin: require('../../api/admin'),
  sujets: require('../../api/sujets'),
  inscriptions: require('../../api/inscriptions'),
  drive: require('../../api/drive'),
  share: require('../../api/share'),
  gverify: require('../../api/gverify'),
  img: require('../../api/img'),
};

exports.handler = async (event) => {
  const url = new URL(event.rawUrl);
  let name = (url.pathname.match(/^\/api\/([a-z]+)/) || [])[1];
  const query = { ...(event.queryStringParameters || {}) };
  const f = url.pathname.match(/^\/f\/([^/]+)/);
  if (f) { name = 'share'; query.f = decodeURIComponent(f[1]); }
  if (/googlefcca/.test(url.pathname)) name = 'gverify';
  const fn = H[name];
  if (!fn) return { statusCode: 404, body: 'Not found' };

  const raw = event.body ? Buffer.from(event.body, event.isBase64Encoded ? 'base64' : 'utf8') : Buffer.alloc(0);
  const headers = {};
  Object.entries(event.headers || {}).forEach(([k, v]) => { headers[k.toLowerCase()] = v; });
  let body;
  if (/json/.test(headers['content-type'] || '') && raw.length) { try { body = JSON.parse(raw.toString('utf8')); } catch (e) { body = undefined; } }
  const l = {};
  const req = {
    method: event.httpMethod, headers, query, body, url: url.pathname + url.search,
    on(ev, cb) {
      l[ev] = cb;
      if (ev === 'end') setImmediate(() => { if (l.data && raw.length) l.data(raw); cb(); });
      return this;
    },
    destroy() {},
  };
  return new Promise((resolve, reject) => {
    const out = { statusCode: 200, headers: {}, body: '' };
    let done = false;
    const finish = (payload) => {
      if (done) return; done = true;
      const cc = out.headers['cache-control'] || '';
      if (/s-maxage/.test(cc)) out.headers['netlify-cdn-cache-control'] = cc;
      if (Buffer.isBuffer(payload)) { out.body = payload.toString('base64'); out.isBase64Encoded = true; }
      else if (payload !== undefined) out.body = typeof payload === 'string' ? payload : String(payload);
      resolve(out);
    };
    const res = {
      setHeader(k, v) { out.headers[String(k).toLowerCase()] = String(v); return this; },
      status(c) { out.statusCode = c; return this; },
      json(o) { out.headers['content-type'] = 'application/json; charset=utf-8'; finish(JSON.stringify(o)); return this; },
      send(b) { finish(b); return this; },
      end(b) { finish(b); return this; },
      redirect(a, b) { const code = typeof a === 'number' ? a : 302, loc = typeof a === 'number' ? b : a; out.statusCode = code; out.headers.location = loc; finish(''); return this; },
    };
    Promise.resolve(fn(req, res)).then(() => setTimeout(() => finish(''), 0)).catch(reject);
  });
};
