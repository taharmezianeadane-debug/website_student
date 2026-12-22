/* Formations + Inscriptions (admin) — chargé après le script principal */
NAV.length = 0;
NAV.push(['accueil', 'Accueil'], ['contenus', 'Contenus'], ['formations', 'Formations'], ['inscriptions', 'Inscriptions'], ['communication', 'Communication'], ['parametres', 'Paramètres']);
ALIAS.niveaux = 'contenus/niveaux';
views.contenus = (id) => `<h1>Contenus</h1>${tabs('contenus', [['', 'Liste'], ['ajouter', 'Ajouter'], ['chapitres', 'Chapitres'], ['niveaux', 'Niveaux']], id)}${body(id === 'ajouter' ? views.publier : id === 'chapitres' ? views.chapitres : id === 'niveaux' ? views.niveaux : views.documents)}`;
views.parametres = () => '<h1>Paramètres</h1>' + body(views.reglages);

let regs = null;
const A2 = () => data.cfg.insc || {};
const pad = (n) => String(n).padStart(2, '0');
const localInput = (iso) => { if (!iso) return ''; const d = new Date(iso); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`; };
async function loadRegs() {
  const r = await fetch('/api/inscriptions', { headers: H() });
  regs = r.ok ? await r.json() : [];
  if (['accueil', 'inscriptions'].includes(route()[0]) && !dirty) render();
}
const newRegs = () => (regs || []).filter((r) => r.status === 'nouveau').length;

const _accueil = views.accueil;
views.accueil = (id) => {
  if (regs === null) loadRegs();
  const extra = `<h2>Inscriptions</h2><div class="todo"><span>${A2().open ? '🟢 Ouvertes' : '🔴 Fermées'} · ${regs === null ? '…' : newRegs() + ' nouvelle(s) demande(s)'}</span><a class="btn" href="#inscriptions">Gérer</a></div><p class="row"><a class="btn" href="#formations/ajouter">+ Formation</a></p>`;
  return _accueil(id).replace('<h2>Actions rapides</h2>', extra + '<h2>Actions rapides</h2>');
};

const formationForm = (f) => {
  f = f || {};
  return `<form class="card" id="fform" data-action="formation-save"><input type="hidden" name="id" value="${esc(f.id || '')}"><input type="hidden" name="image" value="${esc(f.image || '')}">
<label>Titre<input name="title" required maxlength="150" value="${esc(f.title || '')}" placeholder="Ex : Analyse 1 — remise à niveau"></label>
<label>Description<textarea name="desc" rows="4" maxlength="3000">${esc(f.desc || '')}</textarea></label>
<label>Date et heure de début<input name="date" type="datetime-local" value="${localInput(f.date)}"></label>
<label>Durée<input name="duration" maxlength="80" value="${esc(f.duration || '')}" placeholder="Ex : 20 heures sur 4 semaines"></label>
<label>Tarif (facultatif)<input name="price" maxlength="40" value="${esc(f.price || '')}"></label>
<label>Nombre de places (0 = illimité)<input name="places" type="number" min="0" max="1000" value="${f.places || 0}"></label>
<label>Photo ${f.image ? '(actuelle conservée si vide)' : ''}<input name="photo" type="file" accept="image/jpeg,image/png,image/webp"></label>${f.image ? `<img src="${esc(f.image)}" alt="" style="max-width:160px;border-radius:8px">` : ''}
<label>Cours et liens à partager (une ligne = <code>titre | https://lien</code>)<textarea name="links" rows="4" placeholder="Cours 1 (PDF) | https://drive.google.com/…">${esc((f.links || []).map((l) => l.title + ' | ' + l.url).join('\n'))}</textarea></label>
<button class="pri">${f.id ? 'Enregistrer' : 'Ajouter la formation'}</button></form>`;
};
views.formations = (id) => {
  const e = id && id !== 'ajouter' ? (data.cfg.formations || []).find((x) => x.id === id) : null;
  const L = (data.cfg.formations || []).map((f) => `<article class="card"><b dir="auto">${esc(f.title)}</b><br><small>${f.date ? day(f.date) : 'Sans date'} · ${esc(f.duration || '')} · ${((data.cfg.counts || {})[f.id] || 0)} inscrit(s)${f.places ? ' / ' + f.places : ''}</small><p class="row"><a class="btn" href="#formations/${esc(f.id)}">Modifier</a><button data-action="formation-del" data-id="${esc(f.id)}">Supprimer</button></p></article>`).join('') || '<p>Aucune formation.</p>';
  return `<h1>Formations</h1>${tabs('formations', [['', 'Liste'], ['ajouter', 'Ajouter']], e ? '' : id)}` + (e ? `<h2>Modifier</h2>${formationForm(e)}` : id === 'ajouter' ? formationForm() : L);
};

const TPL = { soutien: ['Inscription aux cours de soutien', 'Choisissez votre niveau et laissez vos coordonnées.'], univ: ['Inscription à la formation universitaire', 'Choisissez la formation qui vous intéresse.'], libre: ['Inscription', ''] };
const ST = { nouveau: 'Nouveau', accepte: 'Accepté', refuse: 'Refusé' };
let rf = { q: '', s: '' };
const regList = () => {
  const L = (regs || []).filter((r) => (!rf.s || r.status === rf.s) && (!rf.q || (r.name + r.phone + r.targetLabel).toLowerCase().includes(rf.q.toLowerCase())));
  return `<p><small>${L.length} demande(s)</small></p>` + (L.map((r) => `<article class="card"><b dir="auto">${esc(r.name)}</b> <span class="pill">${ST[r.status]}</span><br><small>${day(r.created)} · ${esc(r.targetLabel)}</small><br><a href="tel:${esc(r.phone)}" dir="ltr">${esc(r.phone)}</a>${r.email ? ' · ' + esc(r.email) : ''}${r.parent ? '<br>Parent : ' + esc(r.parent) : ''}${r.message ? `<br><i dir="auto">${esc(r.message)}</i>` : ''}<p class="row"><button data-rs="accepte" data-rid="${esc(r.id)}">Accepter</button><button data-rs="refuse" data-rid="${esc(r.id)}">Refuser</button><button data-rs="nouveau" data-rid="${esc(r.id)}">Nouveau</button><button data-rdel="${esc(r.id)}">Supprimer</button></p></article>`).join('') || '<p>Aucune demande.</p>');
};
views.inscriptions = (id) => {
  const I = A2();
  let c;
  if (id === 'reglages') {
    const F = I.fields || {};
    c = `<form class="card" data-action="insc-settings"><label>Type d’inscription<select name="template" id="tpl">${sel([['soutien', 'Cours de soutien (par niveau)'], ['univ', 'Formation universitaire (par formation)'], ['libre', 'Libre (par formation ou « autre »)']], I.template)}</select></label>
<label>Titre du formulaire<input name="title" id="itl" maxlength="120" value="${esc(I.title || '')}"></label><label>Texte d’introduction<textarea name="intro" id="iin" rows="3" maxlength="600">${esc(I.intro || '')}</textarea></label>
<label>Date limite (facultatif)<input name="deadline" type="date" value="${esc(I.deadline || '')}"></label>
<label class="chk"><input type="checkbox" name="f_email" ${F.email ? 'checked' : ''}> Demander l’e-mail</label><label class="chk"><input type="checkbox" name="f_parent" ${F.parent ? 'checked' : ''}> Demander le nom du parent</label><label class="chk"><input type="checkbox" name="f_message" ${F.message ? 'checked' : ''}> Zone de message</label>
<button class="pri">Enregistrer</button></form><p><small>Les demandes sont chiffrées et visibles uniquement ici.</small></p>`;
  } else {
    if (regs === null) loadRegs();
    c = regs === null ? '<p>Chargement…</p>' : `<div class="filters"><input data-rf="q" type="search" placeholder="Rechercher" value="${esc(rf.q)}"><select data-rf="s">${sel(Object.entries(ST), rf.s, 'Tous')}</select></div><p><button id="csv">Exporter en CSV</button></p><div id="rlist">${regList()}</div>`;
  }
  return `<h1>Inscriptions</h1><div class="card ${I.open ? 'on' : 'off'}"><b>${I.open ? '🟢 Inscriptions ouvertes' : '🔴 Inscriptions fermées'}</b><p><button class="pri" data-action="insc-toggle">${I.open ? 'Fermer les inscriptions' : 'Ouvrir les inscriptions'}</button></p></div>${tabs('inscriptions', [['', 'Demandes' + (newRegs() ? ' (' + newRegs() + ')' : '')], ['reglages', 'Réglages']], id)}${c}`;
};

document.addEventListener('change', (e) => {
  if (e.target.id === 'tpl') { const T0 = TPL[e.target.value]; $('itl').value = T0[0]; $('iin').value = T0[1]; }
  const k = e.target.dataset.rf; if (k) { rf[k] = e.target.value; $('rlist').innerHTML = regList(); }
});
document.addEventListener('input', (e) => { const k = e.target.dataset.rf; if (k) { rf[k] = e.target.value; $('rlist').innerHTML = regList(); } });
async function regAct(body) {
  const r = await send('/api/inscriptions', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  if (r) { await loadRegs(); await loadData(refresh); }
}
const csvCell = (v) => { v = String(v == null ? '' : v); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };
$('app').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.rs) { e.stopImmediatePropagation(); regAct({ action: 'status', id: b.dataset.rid, status: b.dataset.rs }); }
  else if (b.dataset.rdel) { e.stopImmediatePropagation(); if (confirm('Supprimer cette demande ?')) regAct({ action: 'delete', id: b.dataset.rdel }); }
  else if (b.id === 'csv') {
    const rows = [['Date', 'Nom', 'Téléphone', 'E-mail', 'Parent', 'Inscription', 'Message', 'Statut'], ...regs.map((r) => [r.created, r.name, r.phone, r.email, r.parent, r.targetLabel, r.message, ST[r.status]])];
    const u = URL.createObjectURL(new Blob(['\ufeff' + rows.map((x) => x.map(csvCell).join(';')).join('\r\n')], { type: 'text/csv;charset=utf-8' }));
    Object.assign(document.createElement('a'), { href: u, download: 'inscriptions.csv' }).click();
    setTimeout(() => URL.revokeObjectURL(u), 5000);
  }
}, true);

const shrink = (file) => new Promise((ok, ko) => {
  const im = new Image(), u = URL.createObjectURL(file);
  im.onload = () => { const k = Math.min(1, 1200 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); c.toBlob((b) => (b ? ok(b) : ko()), 'image/jpeg', 0.85); };
  im.onerror = ko; im.src = u;
});
$('app').addEventListener('submit', async (e) => {
  const f = e.target;
  if (f.dataset.action !== 'formation-save') return;
  e.preventDefault(); e.stopImmediatePropagation();
  const v = Object.fromEntries(new FormData(f)), btn = f.querySelector('button.pri');
  delete v.photo;
  btn.disabled = true;
  try {
    const file = f.photo.files[0];
    if (file) { const up = await send('/api/admin?kind=image&filename=formation.jpg', { method: 'POST', headers: { 'content-type': 'image/jpeg' }, body: await shrink(file) }); if (!up) { btn.disabled = false; return; } v.image = up.url; }
    if (v.date) v.date = new Date(v.date).toISOString();
    const wasNew = !v.id;
    await config({ action: 'formation-save', ...v });
    if (wasNew || true) location.hash = 'formations';
  } catch (x) { alert('Image illisible.'); }
  btn.disabled = false;
}, true);

/* Confort : notifications, annulation après suppression, état Drive */
const toastBox = Object.assign(document.createElement('div'), { id: 'toasts' });
document.body.appendChild(toastBox);
function toast(msg, undo, bad) {
  const t = document.createElement('div');
  t.className = 'toast' + (bad ? ' bad' : '');
  t.setAttribute('role', 'status');
  t.append(msg);
  if (undo) { const b = document.createElement('button'); b.textContent = 'Annuler'; b.onclick = () => { t.remove(); undo(); }; t.append(b); }
  toastBox.append(t);
  setTimeout(() => t.remove(), undo ? 9000 : 3500);
}
window.alert = (m) => toast(String(m), null, !/publié|enregistr|ajout/i.test(m));
const DEL = { 'note-del': 'annonces', 'meet-del': 'meets', 'item-del': 'items', 'formation-del': 'formations' };
document.addEventListener('click', async (e) => {
  const b = e.target.closest('button[data-action]');
  if (!b) return;
  const list = DEL[b.dataset.action];
  if (list) {
    e.stopPropagation(); e.preventDefault();
    const item = (data.cfg[list] || []).find((x) => x.id === b.dataset.id);
    await config({ action: b.dataset.action, id: b.dataset.id });
    if (item) toast('Supprimé.', () => config({ action: 'restore-item', list, item }).then(() => toast('Rétabli.')));
  } else if (b.dataset.action === 'insc-toggle') {
    e.stopPropagation(); e.preventDefault();
    await config({ action: 'insc-toggle' });
    toast(A2().open ? 'Inscriptions ouvertes.' : 'Inscriptions fermées.');
  }
}, true);
$('app').addEventListener('submit', (e) => { const a = e.target.dataset.action; if (a && !/formation-save|meet-add/.test(a)) setTimeout(() => toast('Enregistré.'), 400); }, true);

const _acc2 = views.accueil;
views.accueil = (id) => {
  const n = (data.drive || []).length, t = data.syncAt ? new Date(data.syncAt).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }) : '';
  const card = `<h2>Drive</h2><div class="todo"><span>${data.cfg.script ? `🟢 ${n} fichier(s) Drive${t ? ' · synchronisé à ' + t : ''}${data.syncing ? ' · en cours…' : ''}` : '🔴 Synchronisation non activée'}</span><button id="sync" ${data.syncing ? 'disabled' : ''}>Synchroniser</button></div>`;
  return _acc2(id).replace('<h2>Inscriptions</h2>', card + '<h2>Inscriptions</h2>');
};
$('app').addEventListener('click', (e) => { if (e.target.id === 'sync') { e.target.disabled = true; loadData(refresh).then(() => toast('Drive synchronisé.')); } });
