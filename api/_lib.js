const { list, put } = require('@vercel/blob');

const INDEX = 'index.json';

async function readIndex() {
  const { blobs } = await list({ prefix: INDEX });
  const b = blobs.find((x) => x.pathname === INDEX);
  if (!b) return [];
  const r = await fetch(b.url + '?t=' + Date.now(), { cache: 'no-store' });
  if (!r.ok) return [];
  return r.json();
}

async function writeIndex(items) {
  await put(INDEX, JSON.stringify(items), {
    access: 'public',
    addRandomSuffix: false,
    allowOverwrite: true,
    contentType: 'application/json',
    cacheControlMaxAge: 60,
  });
}

function isAdmin(req) {
  const pwd = process.env.ADMIN_PASSWORD;
  return Boolean(pwd) && req.headers['x-admin-password'] === pwd;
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
