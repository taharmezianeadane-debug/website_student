const crypto = require('crypto');
const { list, put } = require('@vercel/blob');
const kv = require('./_kv');

const INDEX = 'index.json';

let indexUrl = '';
async function readIndex() {
  if (kv.enabled()) { const r = await kv.get('tl:index'); const a = r ? JSON.parse(r) : []; return Array.isArray(a) ? a : []; }
  if (!indexUrl) {
    const { blobs } = await list({ prefix: INDEX });
    const b = blobs.find((x) => x.pathname === INDEX);
    if (!b) return [];
    indexUrl = b.url;
  }
  const r = await fetch(indexUrl + '?t=' + Date.now(), { cache: 'no-store' });
  if (!r.ok) { indexUrl = ''; throw new Error('Lecture de la liste impossible.'); }
  const data = await r.json();
  return Array.isArray(data) ? data : [];
}

async function writeIndex(items) {
  if (kv.enabled()) return kv.set('tl:index', JSON.stringify(items));
  await put(INDEX, JSON.stringify(items), {
    access: 'public',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/json',
    cacheControlMaxAge: 60,
  });
}

// Comparaison à temps constant du mot de passe
function isAdmin(req) {
  const expected = process.env.ADMIN_PASSWORD;
  const given = req.headers['x-admin-password'];
  if (!expected || typeof given !== 'string') return false;
  const a = crypto.createHash('sha256').update(given).digest();
  const b = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

function readBody(req, limit = 4.4 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (c) => {
      size += c.length;
      if (size > limit) {
        reject(new Error('Fichier trop volumineux (max 4 Mo).'));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

module.exports = { readIndex, writeIndex, isAdmin, readBody };
