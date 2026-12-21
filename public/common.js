const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
const day = (d) => new Date(d).toLocaleDateString('fr-FR');
const safe = (u) => (/^https:\/\//.test(u) ? esc(u) : '#');
const color = (i) => ['#0645d8', '#0f8f7a', '#c2571a', '#8b3fc4', '#b3264a'][i % 5];
const recent = (a, b) => (b.pin | 0) - (a.pin | 0) || b.date.localeCompare(a.date);
const data = { cfg: { niveaux: [], annonces: [], hidden: [], script: '' }, docs: [], drive: [], error: '', syncing: false };

async function json(u) {
  const r = await fetch(u);
  const d = await r.json().catch(() => null);
  if (!r.ok || !d) throw new Error((d && d.error) || 'Service indisponible (' + r.status + ')');
  return d;
}
// Affiche vite le site, puis ajoute le contenu Drive
async function loadData(render) {
  const [c, u, s] = await Promise.allSettled([json('/api/config'), json('/api/sujets'), json('/drive.json')]);
  if (c.value) data.cfg = c.value;
  else {
    data.error = c.reason.message;
    data.cfg.niveaux = [{ id: 'term', name: 'Terminale', drive: [] }];
  }
  data.docs = u.value || [];
  data.drive = s.value || [];
  data.syncing = !!data.cfg.script;
  render();
  if (!data.cfg.script) return;
  try { data.drive = await json(data.cfg.script); } catch { data.error = 'Synchronisation Drive indisponible.'; }
  data.syncing = false;
  render();
}
const allDocs = () => [...data.docs, ...data.drive].sort(recent);
const isHidden = (d) => d.hidden || data.cfg.hidden.includes(d.id);
