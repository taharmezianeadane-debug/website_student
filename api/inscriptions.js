const crypto = require('crypto');
const { list, put, del } = require('@vercel/blob');
const cfg = require('./config');
const kv = require('./_kv');
const { isAdmin, readBody } = require('./_lib');

const key = () => crypto.createHash('sha256').update('tl:' + (kv.enabled() ? (process.env.ADMIN_PASSWORD || '') : (process.env.BLOB_READ_WRITE_TOKEN || process.env.ADMIN_PASSWORD || ''))).digest();
function enc(o) {
  const iv = crypto.randomBytes(12), c = crypto.createCipheriv('aes-256-gcm', key(), iv);
  const x = Buffer.concat([c.update(JSON.stringify(o), 'utf8'), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), x]).toString('base64');
}
function dec(s) {
  const b = Buffer.from(s, 'base64'), d = crypto.createDecipheriv('aes-256-gcm', key(), b.subarray(0, 12));
  d.setAuthTag(b.subarray(12, 28));
  return JSON.parse(Buffer.concat([d.update(b.subarray(28)), d.final()]).toString('utf8'));
}
async function all() {
  const out = [];
  if (kv.enabled()) {
    const h = await kv.hall('tl:insc');
    for (const [id, t] of Object.entries(h)) { try { out.push({ ...dec(String(t).trim()), _path: id, _url: id }); } catch (e) { /* illisible */ } }
    return out;
  }
  let cursor;
  do {
    const r = await list({ prefix: 'insc/', cursor, limit: 1000 });
    for (const b of r.blobs) {
      try {
        const t = await (await fetch(b.url + '?t=' + Date.now(), { cache: 'no-store' })).text();
        out.push({ ...dec(t.trim()), _path: b.pathname, _url: b.url });
      } catch (e) { /* illisible : ignoré */ }
    }
    cursor = r.hasMore ? r.cursor : undefined;
  } while (cursor);
  return out;
}
const saveRec = (r) => kv.enabled() ? kv.hset('tl:insc', r._path, enc(strip(r))) : put(r._path, enc(strip(r)), { access: 'public', addRandomSuffix: false, allowOverwrite: true, contentType: 'text/plain' });
const delRec = (r) => kv.enabled() ? kv.hdel('tl:insc', r._path) : del(r._url);
async function recount(rs) {
  const counts = {};
  rs.filter((r) => r.status !== 'refuse').forEach((r) => { counts[r.target] = (counts[r.target] || 0) + 1; });
  const c = await cfg.read();
  c.counts = counts;
  await cfg.write(c);
}
// Envoi d'e-mail (Gmail) : actif seulement si GMAIL_USER et GMAIL_APP_PASSWORD sont définis dans Vercel.
async function sendMail(to, subject, text) {
  if (!to) return 'noemail';
  if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) return 'nokey';
  try {
    const nm = require('nodemailer');
    const tr = nm.createTransport({ service: 'gmail', auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD } });
    await tr.sendMail({ from: '"Tahar Learning" <' + process.env.GMAIL_USER + '>', to, subject, text });
    return 'sent';
  } catch (e) { return 'error'; }
}
const mailText = (r, n, lim) => `Bonjour ${r.name},\n\nVous avez utilisé ${n} séance(s) sur ${lim} prévues pour « ${r.targetLabel} ». Votre limite est atteinte : contactez votre enseignant pour renouveler vos séances.\n\n—\nمرحبًا ${r.name}،\n\nلقد استعملت ${n} حصة من أصل ${lim} حصة مبرمجة في «${r.targetLabel}». لقد بلغت الحد المسموح، تواصل مع أستاذك لتجديد الحصص.\n\nTahar Learning`;

const str = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);
const strip = ({ _path, _url, ...r }) => r;

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    if (req.method === 'GET') {
      if (!isAdmin(req)) return res.status(401).json({ error: 'Non autorisé.' });
      const rs = await all();
      return res.status(200).json(rs.map(strip).sort((a, b) => b.created.localeCompare(a.created)));
    }
    if (req.method !== 'POST') return res.status(405).json({ error: 'Méthode non autorisée.' });
    const d = (req.body && typeof req.body === 'object' ? req.body : JSON.parse((await readBody(req, 20000)).toString('utf8') || '{}'));

    if (d.action) { // actions admin
      if (!isAdmin(req)) return res.status(401).json({ error: 'Non autorisé.' });
      const rs = await all(), r = rs.find((x) => x.id === d.id);
      if (!r) return res.status(404).json({ error: 'Introuvable.' });
      if (d.action === 'sessions' || d.action === 'limit') {
        const c0 = await cfg.read(), F0 = (c0.inscs || []).find((x) => x.id === (r.form || 'main')) || {};
        if (d.action === 'limit') r.limit = Math.max(0, Math.min(500, parseInt(d.limit, 10) || 0));
        else r.sessions = Math.max(0, Math.min(500, (r.sessions || 0) + (d.delta > 0 ? 1 : -1)));
        const lim = r.limit || F0.sessionLimit || 0, reached = lim > 0 && (r.sessions || 0) >= lim;
        let mail = null;
        if (reached && !r.notified) { mail = await sendMail(r.email, 'Tahar Learning — séances terminées / انتهاء الحصص', mailText(r, r.sessions, lim)); r.notified = mail === 'sent'; }
        if (!reached) r.notified = false;
        await saveRec(r);
        return res.status(200).json({ ok: true, sessions: r.sessions || 0, limit: lim, reached, mail, notified: !!r.notified });
      }
      if (d.action === 'delete') { await delRec(r); rs.splice(rs.indexOf(r), 1); }
      else if (d.action === 'status' && ['nouveau', 'accepte', 'refuse'].includes(d.status)) {
        r.status = d.status;
        await saveRec(r);
      } else return res.status(400).json({ error: 'Action invalide.' });
      await recount(rs);
      return res.status(200).json({ ok: true });
    }

    // inscription publique
    if (d.hp) return res.status(200).json({ ok: true });                 // anti-spam : champ piège
    if (!(Date.now() - Number(d.t0) > 3000)) return res.status(400).json({ error: 'invalid' }); // trop rapide
    const c = await cfg.read(), FS = c.inscs || [], I = FS.find((x) => x.id === d.form) || FS.find((x) => x.open) || FS[0] || {};
    if (!I.id || !I.open || (I.deadline && Date.now() > Date.parse(I.deadline + 'T23:59:59'))) return res.status(403).json({ error: 'closed' });
    const name = str(d.name, 80), phone = str(d.phone, 24), email = str(d.email, 120);
    if (name.length < 2 || !/^[+\d][\d\s().-]{6,19}$/.test(phone) || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) return res.status(400).json({ error: 'invalid' });
    if (d.consent !== true) return res.status(400).json({ error: 'consent' });

    const target = str(d.target, 80);
    let label = target, kind = I.template;
    if (I.template === 'soutien') {
      if (!c.niveaux.some((n) => n.name === target)) return res.status(400).json({ error: 'invalid' });
    } else if (target === 'autre') { label = 'Autre'; }
    else {
      const f = c.formations.find((x) => x.id === target);
      if (!f) return res.status(400).json({ error: 'invalid' });
      if (f.date && Date.parse(f.date) < Date.now()) return res.status(403).json({ error: 'closed' });
      label = f.title;
    }
    const rs = await all();
    const act = rs.filter((r) => r.target === target && (r.form || 'main') === I.id && r.status !== 'refuse');
    if (act.some((r) => r.phone.replace(/\D/g, '') === phone.replace(/\D/g, ''))) return res.status(409).json({ error: 'dup' });
    if (kind !== 'soutien' && target !== 'autre') {
      const f = c.formations.find((x) => x.id === target);
      if (f.places > 0 && act.length >= f.places) return res.status(409).json({ error: 'full' });
    }
    const id = Date.now().toString(36) + crypto.randomBytes(3).toString('hex');
    const rec = { id, created: new Date().toISOString(), name, phone, email, parent: str(d.parent, 80), message: str(d.message, 500), target, targetLabel: label, kind, form: I.id, formTitle: I.title || '', status: 'nouveau' };
    if (kv.enabled()) await kv.hset('tl:insc', id, enc(rec)); else await put('insc/' + id + '.enc', enc(rec), { access: 'public', addRandomSuffix: true, contentType: 'text/plain' });
    rs.push(rec);
    await recount(rs);
    return res.status(201).json({ ok: true });
  } catch (e) {
    return res.status(500).json({ error: 'server' });
  }
};
