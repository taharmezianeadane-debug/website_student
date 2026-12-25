// Stockage gratuit Upstash Redis (REST). Actif si les variables Vercel existent ; sinon on retombe sur Vercel Blob.
const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '';
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';
const enabled = () => !!(URL_ && TOKEN);

async function cmd(...args) {
  const r = await fetch(URL_, { method: 'POST', headers: { Authorization: 'Bearer ' + TOKEN, 'content-type': 'application/json' }, body: JSON.stringify(args.map(String)) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.error) throw new Error('Redis ' + r.status + (j.error ? ' : ' + j.error : ''));
  return j.result;
}
const get = (k) => cmd('GET', k);
const set = (k, v) => cmd('SET', k, v);
const del = (k) => cmd('DEL', k);
const hset = (h, f, v) => cmd('HSET', h, f, v);
const hdel = (h, f) => cmd('HDEL', h, f);
async function hall(h) { // { champ: valeur }
  const a = (await cmd('HGETALL', h)) || [];
  const o = {};
  for (let i = 0; i < a.length; i += 2) o[a[i]] = a[i + 1];
  return o;
}
module.exports = { enabled, get, set, del, hset, hdel, hall };
