/* Formations + Inscriptions (admin) — chargé après le script principal */
NAV.length = 0;
NAV.push(['accueil', 'Accueil'], ['contenus', 'Contenus'], ['formations', 'Formations'], ['inscriptions', 'Inscriptions'], ['communication', 'Communication'], ['parametres', 'Paramètres']);
ALIAS.niveaux = 'contenus/niveaux';
views.contenus = (id) => `<h1>Contenus</h1>${tabs('contenus', [['', 'Liste'], ['ajouter', 'Ajouter'], ['chapitres', 'Chapitres'], ['niveaux', 'Niveaux']], id)}${body(id === 'ajouter' ? views.publier : id === 'chapitres' ? views.chapitres : id === 'niveaux' ? views.niveaux : views.documents)}`;
views.parametres = () => '<h1>Paramètres</h1>' + body(views.reglages);

let regs = null;
const IF = () => data.cfg.inscs || [];
const anyOpen = () => IF().filter((f) => f.open).length;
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
  const extra = `<h2>Inscriptions</h2><div class="todo"><span>${anyOpen() ? '🟢 ' + anyOpen() + ' ouverte(s)' : '🔴 Toutes fermées'} · ${regs === null ? '…' : newRegs() + ' nouvelle(s) demande(s)'}</span><a class="btn" href="#inscriptions">Gérer</a></div><p class="row"><a class="btn" href="#formations/ajouter">+ Formation</a></p>`;
  return _accueil(id).replace('<h2>Actions rapides</h2>', extra + '<h2>Actions rapides</h2>');
};

const LCATS = [['cours', '📄 Cours PDF'], ['resume', '📝 Résumés'], ['exos', '✏️ Exercices'], ['corriges', '✅ Séries corrigées'], ['examens', '🎓 Anciens sujets d’examens'], ['videos', '▶️ Vidéos explicatives']];
const formationForm = (f) => {
  f = f || {};
  const gal = (f.gallery && f.gallery.length ? f.gallery : f.image ? [f.image] : []);
  const lk = (c) => esc((f.links || []).filter((l) => (l.cat || 'cours') === c).map((l) => l.title + ' | ' + l.url).join('\n'));
  return `<form class="card" id="fform" data-action="formation-save"><input type="hidden" name="id" value="${esc(f.id || '')}"><input type="hidden" name="gallery" value="${esc(gal.join('\n'))}">
<h3>1. Présentation</h3>
<label>Titre<input name="title" required maxlength="150" value="${esc(f.title || '')}" placeholder="Ex : Analyse 1 — remise à niveau"></label>
<label>Description<textarea name="desc" rows="4" maxlength="3000">${esc(f.desc || '')}</textarea></label>
<label>Niveau demandé<input name="level" maxlength="80" value="${esc(f.level || '')}" placeholder="Ex : L1 informatique"></label>
<label>Matière<input name="subject" maxlength="80" value="${esc(f.subject || '')}" placeholder="Ex : Analyse mathématique"></label>
<label>Enseignant<input name="teacher" maxlength="80" value="${esc(f.teacher || (data.cfg.contact || {}).name || '')}"></label>
<label>Formation diplômante ?<select name="degree">${sel([['', 'Non précisé'], ['oui', 'Oui, diplômante'], ['non', 'Non diplômante']], f.degree || '')}</select></label>
<h3>2. Contenu pédagogique</h3>
<label>Objectifs pédagogiques (une ligne par objectif)<textarea name="objectives" rows="4" maxlength="2400">${esc((f.objectives || []).join('\n'))}</textarea></label>
<label>Programme détaillé par chapitres (une ligne = <code>Chapitre | détail</code>)<textarea name="program" rows="6" placeholder="Chapitre 1 : Limites | définitions, calculs, théorèmes">${esc((f.program || []).join('\n'))}</textarea></label>
<h3>3. Ressources (une ligne = <code>titre | https://lien</code>)</h3>
${LCATS.map(([c, l]) => `<label>${l}<textarea name="lk_${c}" rows="3" placeholder="Titre | https://drive.google.com/…">${lk(c)}</textarea></label>`).join('')}
<h3>4. Nouveautés et annonces de l’enseignant</h3>
<label>Une ligne par nouveauté<textarea name="news" rows="3" maxlength="3000">${esc((f.news || []).join('\n'))}</textarea></label>
<h3>5. Prix, dates et photos</h3>
<label>Tarif (visible en grand sur la page)<input name="price" maxlength="40" value="${esc(f.price || '')}" placeholder="Ex : 3000 DA / mois"></label>
<label>Date et heure de début<input name="date" type="datetime-local" value="${localInput(f.date)}"></label>
<label>Durée<input name="duration" maxlength="80" value="${esc(f.duration || '')}" placeholder="Ex : 20 heures sur 4 semaines"></label>
<label>Nombre de places (0 = illimité)<input name="places" type="number" min="0" max="1000" value="${f.places || 0}"></label>
<label>Couleur de la page<input name="color" type="color" value="${esc(f.color || '#0645d8')}"></label>
<label>Photos (jusqu’à 8, la première sert de couverture)<input name="photo" type="file" multiple accept="image/jpeg,image/png,image/webp"></label>
${gal.length ? `<div class="gal">${gal.map((u) => `<img src="${esc(u)}" alt="" style="width:90px;height:68px;object-fit:cover;border-radius:8px">`).join('')}</div><label class="chk"><input type="checkbox" name="nophotos"> Retirer les photos actuelles</label>` : ''}
<button class="pri">${f.id ? 'Enregistrer' : 'Ajouter la formation'}</button>${f.id ? `<button type="button" data-copy="${esc(location.origin + '/f/' + f.id)}">Copier le lien à partager</button>` : ''}</form>`;
};
views.formations = (id) => {
  const e = id && id !== 'ajouter' ? (data.cfg.formations || []).find((x) => x.id === id) : null;
  const L = (data.cfg.formations || []).map((f) => `<article class="card"><b dir="auto">${esc(f.title)}</b><br><small>${f.date ? day(f.date) : 'Sans date'} · ${esc(f.duration || '')} · ${((data.cfg.counts || {})[f.id] || 0)} inscrit(s)${f.places ? ' / ' + f.places : ''}</small><p class="row"><a class="btn" href="#formations/${esc(f.id)}">Modifier</a><button data-action="formation-del" data-id="${esc(f.id)}">Supprimer</button></p></article>`).join('') || '<p>Aucune formation.</p>';
  return `<h1>Formations</h1>${tabs('formations', [['', 'Liste'], ['ajouter', 'Ajouter']], e ? '' : id)}` + (e ? `<h2>Modifier</h2>${formationForm(e)}` : id === 'ajouter' ? formationForm() : L);
};

const TPL = { soutien: ['Inscription aux cours de soutien', 'Choisissez votre niveau et laissez vos coordonnées.'], univ: ['Inscription à la formation universitaire', 'Choisissez la formation qui vous intéresse.'], libre: ['Inscription', ''] };
const ST = { nouveau: 'Nouveau', accepte: 'Accepté', refuse: 'Refusé' };
let rf = { q: '', s: '', f: '' };
const effLimit = (r) => r.limit || ((IF().find((f) => f.id === (r.form || 'main')) || {}).sessionLimit) || 0;
const sessBlock = (r) => {
  const n = r.sessions || 0, lim = effLimit(r), pct = lim ? Math.min(100, Math.round(n * 100 / lim)) : 0, cls = lim && n >= lim ? 'full' : pct >= 75 ? 'warn' : '';
  return `<div class="sess ${cls}"><div class="shead"><b>Séances</b>${lim && n >= lim ? '<span class="pill st-full">Limite atteinte</span>' : ''}</div><div class="sctl"><button class="sbtn minus" data-sess="-1" data-rid="${esc(r.id)}" aria-label="Retirer une séance">−</button><div class="sval"><b>${n}</b><span>/ ${lim || '∞'}</span></div><button class="sbtn plus" data-sess="1" data-rid="${esc(r.id)}" aria-label="Ajouter une séance">+</button></div><div class="sbar"><i style="width:${pct}%"></i></div><label class="slim">Limite pour cet élève <input type="number" min="0" max="500" value="${r.limit || ''}" placeholder="${(IF().find((f) => f.id === (r.form || 'main')) || {}).sessionLimit || 0}" data-lim="${esc(r.id)}"></label>${lim && n >= lim && r.email ? `<a class="btn" href="${esc(mailLink(r, n, lim))}">Prévenir par e-mail</a>` : ''}</div>`;
};
const mailLink = (r, n, lim) => 'mailto:' + r.email + '?subject=' + encodeURIComponent('Tahar Learning — séances terminées') + '&body=' + encodeURIComponent(`Bonjour ${r.name},\n\nVous avez utilisé ${n} séance(s) sur ${lim} pour « ${r.targetLabel} ». Contactez-moi pour renouveler vos séances.\n\nمرحبًا ${r.name}، لقد استعملت ${n} حصة من أصل ${lim}. تواصل معي لتجديد الحصص.`);
const regList = () => {
  const L = (regs || []).filter((r) => (!rf.s || r.status === rf.s) && (!rf.f || (r.form || 'main') === rf.f) && (!rf.q || (r.name + r.phone + r.targetLabel).toLowerCase().includes(rf.q.toLowerCase())));
  return `<p><small>${L.length} demande(s)</small></p>` + (L.map((r) => `<article class="card"><b dir="auto">${esc(r.name)}</b> <span class="pill">${ST[r.status]}</span><br><small>${day(r.created)} · ${esc(r.targetLabel)}${r.formTitle ? ' · ' + esc(r.formTitle) : ''}</small><br><a href="tel:${esc(r.phone)}" dir="ltr">${esc(r.phone)}</a>${r.email ? ' · ' + esc(r.email) : ''}${r.parent ? '<br>Parent : ' + esc(r.parent) : ''}${r.message ? `<br><i dir="auto">${esc(r.message)}</i>` : ''}${r.kind === 'soutien' ? sessBlock(r) : ''}<p class="row"><button data-rs="accepte" data-rid="${esc(r.id)}">Accepter</button><button data-rs="refuse" data-rid="${esc(r.id)}">Refuser</button><button data-rs="nouveau" data-rid="${esc(r.id)}">Nouveau</button><button data-rdel="${esc(r.id)}">Supprimer</button></p></article>`).join('') || '<p>Aucune demande.</p>');
};
views.inscriptions = (id) => {
  let c;
  if (id === 'reglages') {
    const share = (f) => location.origin + '/#/inscription/' + f.id;
    c = IF().map((I) => { const F = I.fields || {}; return `<article class="card ${I.open ? 'on' : 'off'}"><b dir="auto">${esc(I.title)}</b> <small>${I.open ? '🟢 Ouverte' : '🔴 Fermée'} · ${esc(({ soutien: 'Soutien par niveau', univ: 'Formation universitaire', libre: 'Libre' })[I.template] || '')}</small>
<p class="row"><button class="pri" data-action="insc-toggle" data-id="${esc(I.id)}">${I.open ? 'Fermer' : 'Ouvrir'}</button><button data-copy="${esc(share(I))}">Copier le lien</button><button class="danger" data-action="insc-del" data-id="${esc(I.id)}">Supprimer</button></p>
<details><summary>Modifier</summary><form data-action="insc-settings"><input type="hidden" name="id" value="${esc(I.id)}"><label>Type<select name="template" data-tpl>${sel([['soutien', 'Cours de soutien (par niveau)'], ['univ', 'Formation universitaire (par formation)'], ['libre', 'Libre (par formation ou « autre »)']], I.template)}</select></label>
<label>Titre du formulaire<input name="title" maxlength="120" value="${esc(I.title || '')}"></label><label>Texte d’introduction<textarea name="intro" rows="3" maxlength="600">${esc(I.intro || '')}</textarea></label>
<label>Date limite (facultatif)<input name="deadline" type="date" value="${esc(I.deadline || '')}"></label>
<label>Nombre de séances par élève (cours de soutien, 0 = pas de limite)<input name="sessionLimit" type="number" min="0" max="200" value="${I.sessionLimit || 0}"></label>
<label class="chk"><input type="checkbox" name="f_email" ${F.email ? 'checked' : ''}> Demander l’e-mail</label><label class="chk"><input type="checkbox" name="f_parent" ${F.parent ? 'checked' : ''}> Demander le nom du parent</label><label class="chk"><input type="checkbox" name="f_message" ${F.message ? 'checked' : ''}> Zone de message</label>
<button class="pri">Enregistrer</button></form></details></article>`; }).join('') +
      `<form class="card" data-action="insc-add"><h3>+ Nouvelle inscription</h3><label>Type<select name="template">${sel([['soutien', 'Cours de soutien (par niveau)'], ['univ', 'Formation universitaire'], ['libre', 'Libre']], 'soutien')}</select></label><label>Titre<input name="title" maxlength="120" placeholder="Ex : Inscription Analyse 1"></label><button class="pri">Créer (fermée par défaut)</button></form><p><small>Les demandes sont chiffrées et visibles uniquement ici. Chaque inscription a son propre lien à partager.</small></p>`;
  } else {
    if (regs === null) loadRegs();
    c = regs === null ? '<p>Chargement…</p>' : `<div class="filters"><input data-rf="q" type="search" placeholder="Rechercher" value="${esc(rf.q)}"><select data-rf="s">${sel(Object.entries(ST), rf.s, 'Tous')}</select><select data-rf="f">${sel(IF().map((f) => [f.id, f.title]), rf.f, 'Toutes les inscriptions')}</select></div><p><button id="csv">Exporter en CSV</button></p><div id="rlist">${regList()}</div>`;
  }
  return `<h1>Inscriptions</h1><p><small>${anyOpen() ? '🟢 ' + anyOpen() + ' ouverte(s)' : '🔴 Toutes fermées'} sur ${IF().length}</small></p>${tabs('inscriptions', [['', 'Demandes' + (newRegs() ? ' (' + newRegs() + ')' : '')], ['reglages', 'Mes inscriptions']], id)}${c}`;
};

document.addEventListener('change', (e) => {
  if (e.target.dataset.tpl !== undefined) { const T0 = TPL[e.target.value], fm = e.target.form; fm.elements.title.value = T0[0]; fm.elements.intro.value = T0[1]; }
  const k = e.target.dataset.rf; if (k) { rf[k] = e.target.value; $('rlist').innerHTML = regList(); }
});
document.addEventListener('input', (e) => { const k = e.target.dataset.rf; if (k) { rf[k] = e.target.value; $('rlist').innerHTML = regList(); } });
async function regAct(body) {
  const r = await send('/api/inscriptions', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  if (r) { await loadRegs(); await loadData(refresh); }
}
const csvCell = (v) => { v = String(v == null ? '' : v); if (/^[=+\-@\t\r]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"'; };
$('app').addEventListener('click', async (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.rs) { e.stopImmediatePropagation(); regAct({ action: 'status', id: b.dataset.rid, status: b.dataset.rs }); }
  else if (b.dataset.rdel) { e.stopImmediatePropagation(); if (await ask('Supprimer cette demande ?')) regAct({ action: 'delete', id: b.dataset.rdel }); }
  else if (b.id === 'csv') {
    const rows = [['Date', 'Nom', 'Téléphone', 'E-mail', 'Parent', 'Choix', 'Formulaire', 'Message', 'Statut'], ...regs.map((r) => [r.created, r.name, r.phone, r.email, r.parent, r.targetLabel, r.formTitle, r.message, ST[r.status]])];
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
  if (!/^(formation-save|chapter-style|level-style)$/.test(f.dataset.action || '')) return;
  if (f.dataset.action === 'level-style') {
    e.preventDefault(); e.stopImmediatePropagation();
    const v = Object.fromEntries(new FormData(f)); delete v.photo; const btn = f.querySelector('button.pri'); btn.disabled = true;
    try {
      const file = f.photo.files[0];
      if (file) { const up = await send('/api/admin?kind=image&filename=niveau.jpg', { method: 'POST', headers: { 'content-type': 'image/jpeg' }, body: await shrink(file) }); if (!up) { btn.disabled = false; return; } v.image = up.url; }
      else if (v.noimg) v.image = '';
      await config({ action: 'level-style', ...v }); toast(v.reset ? 'Apparence réinitialisée.' : 'Apparence enregistrée.');
    } catch (x) { modal({ icon: '⚠️', text: 'Image illisible.' }); }
    btn.disabled = false; return;
  }
  if (f.dataset.action === 'chapter-style') {
    e.preventDefault(); e.stopImmediatePropagation();
    const v = Object.fromEntries(new FormData(f)); delete v.photo; const btn = f.querySelector('button.pri'); btn.disabled = true;
    try {
      const file = f.photo.files[0];
      if (file) { const up = await send('/api/admin?kind=image&filename=chapitre.jpg', { method: 'POST', headers: { 'content-type': 'image/jpeg' }, body: await shrink(file) }); if (!up) { btn.disabled = false; return; } v.image = up.url; }
      else if (v.noimg) v.image = '';
      await config({ action: 'chapter-style', ...v }); toast('Style enregistré.');
    } catch (x) { alert('Image illisible.'); }
    btn.disabled = false; return;
  }
  e.preventDefault(); e.stopImmediatePropagation();
  const v = Object.fromEntries(new FormData(f)), btn = f.querySelector('button.pri');
  delete v.photo;
  v.links = [];
  for (const [c] of LCATS) { String(v['lk_' + c] || '').split('\n').forEach((ln) => { const m = ln.split('|'), url = (m.pop() || '').trim(); if (url) v.links.push({ cat: c, title: m.join('|').trim(), url }); }); delete v['lk_' + c]; }
  btn.disabled = true;
  try {
    let gal = v.nophotos ? [] : String(v.gallery || '').split('\n').filter(Boolean);
    delete v.nophotos;
    for (const file of [...f.photo.files].slice(0, 8)) {
      const up = await send('/api/admin?kind=image&filename=formation.jpg', { method: 'POST', headers: { 'content-type': 'image/jpeg' }, body: await shrink(file) });
      if (!up) { btn.disabled = false; return; }
      gal.push(up.url);
    }
    gal = gal.slice(0, 8); v.gallery = gal.join('\n'); v.image = gal[0] || '';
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
    await config({ action: 'insc-toggle', id: b.dataset.id });
    const F = IF().find((x) => x.id === b.dataset.id);
    toast(F && F.open ? 'Inscription ouverte.' : 'Inscription fermée.');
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

/* Apparence des chapitres, options de niveau, contact */
const _chap = views.chapitres;
views.chapitres = (id) => {
  const by = {};
  allDocs().forEach((d) => { if (d.chapter) by[d.niveau + '||' + d.chapter] = { n: d.niveau, c: d.chapter }; });
  const S = data.cfg.chapStyle || {};
  const forms = Object.entries(by).sort().map(([k, g]) => { const st = S[k] || {}; return `<form class="card" data-action="chapter-style"><b dir="auto">${esc(g.c)}</b> <small>${esc(g.n)}</small><input type="hidden" name="niveau" value="${esc(g.n)}"><input type="hidden" name="chapter" value="${esc(g.c)}"><input type="hidden" name="image" value="${esc(st.image || '')}">${st.image ? `<img src="${esc(st.image)}" alt="" style="width:100%;max-height:90px;object-fit:cover;border-radius:8px">` : ''}<label>Couleur du fond<input type="color" name="color" value="${esc(st.color || '#0645d8')}"></label><label>Image de fond (facultatif)<input type="file" name="photo" accept="image/jpeg,image/png,image/webp"></label>${st.image ? '<label class="chk"><input type="checkbox" name="noimg"> Retirer l’image</label>' : ''}<button class="pri">Enregistrer le style</button></form>`; }).join('');
  return _chap(id) + `<h2>Apparence des chapitres</h2><p><small>Choisissez la couleur ou une image de fond de chaque chapitre (onglet « Les cours »).</small></p>` + (forms || '<p>Aucun chapitre.</p>');
};
const ANIMS = [['float','Symboles flottants (par défaut)'],['drift','Motif qui défile'],['pulse','Halo qui pulse'],['shine','Reflet lumineux'],['wave','Dégradé ondulant'],['none','Aucune animation']];
const _niv = views.niveau;
views.niveau = (id) => {
  const l = data.cfg.niveaux.find((x) => x.id === decodeURIComponent(id || ''));
  const on = l && (l.bac !== undefined ? l.bac : /term|bac|3\s*as|ثالثة|بكالوريا/i.test(l.name));
  const st = (l && l.style) || {};
  const sty = l ? `<form class="card" data-action="level-style"><h3>Apparence du module</h3><input type="hidden" name="id" value="${esc(l.id)}"><input type="hidden" name="image" value="${esc(st.image || '')}">${st.image ? `<img src="${esc(st.image)}" alt="" style="width:100%;max-height:110px;object-fit:cover;border-radius:10px">` : ''}<label>Couleur du fond<input type="color" name="color" value="${esc(st.color || '#0645d8')}"></label><label>Image de fond (facultatif)<input type="file" name="photo" accept="image/jpeg,image/png,image/webp"></label>${st.image ? '<label class="chk"><input type="checkbox" name="noimg"> Retirer l’image</label>' : ''}<label>Animation<select name="anim">${ANIMS.map(([k, n]) => `<option value="${k}" ${(st.anim || 'float') === k ? 'selected' : ''}>${n}</option>`).join('')}</select></label><label class="chk"><input type="checkbox" name="reset"> Revenir à l’apparence par défaut</label><button class="pri">Enregistrer l’apparence</button></form>` : '';
  return _niv(id) + sty + (l ? `<form class="card" data-action="level-rename"><h3>Renommer le niveau</h3><input type="hidden" name="id" value="${esc(l.id)}"><label>Nouveau nom<input name="name" required maxlength="40" value="${esc(l.name)}"></label><small>Les cours, annonces, cours en ligne et couleurs de chapitres suivent automatiquement. Les anciens liens partagés de ce niveau ne marcheront plus.</small><button class="pri">Renommer</button></form><form class="card" data-action="level-opts"><h3>Options</h3><input type="hidden" name="id" value="${esc(l.id)}"><label class="chk"><input type="checkbox" name="bac" ${on ? 'checked' : ''}> Afficher l’onglet « Banque BAC » pour ce niveau</label><button class="pri">Enregistrer</button></form>` : '');
};
views.parametres = () => {
  const c = data.cfg.contact || {};
  return `<h1>Paramètres</h1><form class="card" data-action="contact-save"><h3>Mes contacts (pied de page du site)</h3><label>Nom<input name="name" maxlength="80" value="${esc(c.name || '')}"></label><label>E-mail (Gmail)<input name="email" type="email" maxlength="120" value="${esc(c.email || '')}" placeholder="exemple@gmail.com"></label><label>Instagram (identifiant)<input name="instagram" maxlength="80" value="${esc(c.instagram || '')}"></label><label>Facebook (nom ou lien de la page)<input name="facebook" maxlength="200" value="${esc(c.facebook || '')}"></label><button class="pri">Enregistrer</button></form>` + body(views.reglages);
};

/* Actions groupées + sauvegarde */
const _docs2 = views.documents;
views.documents = (id) => _docs2(id).replace('<div id="docs">', `<details class="card bulk"><summary>Actions groupées (sélection multiple)</summary><p><button id="b-all">Tout sélectionner</button> <button id="b-none">Aucun</button></p><div class="row"><select id="b-niv"><option value="">Niveau : inchangé</option>${data.cfg.niveaux.map((l) => `<option>${esc(l.name)}</option>`).join('')}</select><input id="b-chap" placeholder="Chapitre : inchangé"><select id="b-step"><option value="">Étape : inchangée</option>${Object.entries(LBL).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join('')}</select></div><p class="row"><button class="pri" id="b-apply">Appliquer</button><button id="b-hide">Masquer</button><button id="b-show">Afficher</button></p></details><div id="docs">`);
const picked = () => [...document.querySelectorAll('[data-sel]:checked')].map((x) => x.dataset.sel);
$('app').addEventListener('click', async (e) => {
  const id = e.target.id;
  if (!/^b-(all|none|apply|hide|show)$/.test(id)) return;
  if (id === 'b-all' || id === 'b-none') { document.querySelectorAll('[data-sel]').forEach((x) => { x.checked = id === 'b-all'; }); return; }
  const ids = picked();
  if (!ids.length) return toast('Cochez d’abord des contenus.', null, true);
  const body = { action: 'meta-bulk', ids };
  if (id === 'b-apply') { body.niveau = $('b-niv').value; body.chapter = $('b-chap').value; body.step = $('b-step').value; }
  else body.hide = id === 'b-hide' ? 'hide' : 'show';
  await config(body);
  toast(ids.length + ' contenu(s) mis à jour.');
});
const _par2 = views.parametres;
views.parametres = (id) => _par2(id) + '<h2>Sauvegarde</h2><p><small>Télécharge tous vos réglages (niveaux, annonces, formations, styles).</small></p><p><button id="backup">Télécharger la sauvegarde</button></p><h2>Restaurer</h2><p><small>Recharge un fichier de sauvegarde (.json) téléchargé auparavant. Cela remplace les niveaux, annonces, formations et styles actuels.</small></p><p><input type="file" id="restoref" accept="application/json,.json"></p>';
$('app').addEventListener('click', (e) => {
  if (e.target.id !== 'backup') return;
  const u = URL.createObjectURL(new Blob([JSON.stringify(data.cfg, null, 2)], { type: 'application/json' }));
  Object.assign(document.createElement('a'), { href: u, download: 'sauvegarde-tahar-learning-' + new Date().toISOString().slice(0, 10) + '.json' }).click();
  setTimeout(() => URL.revokeObjectURL(u), 5000);
});

document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-copy]');
  if (!b) return;
  try { await navigator.clipboard.writeText(b.dataset.copy); toast('Lien copié.'); } catch (x) { prompt('Copiez ce lien :', b.dataset.copy); }
});

/* Compteur de séances (+ / −) */
async function sessAct(body) {
  const r = await send('/api/inscriptions', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
  if (!r || !r.ok) return;
  const rec = (regs || []).find((x) => x.id === body.id);
  if (rec) { rec.sessions = r.sessions; if (body.action === 'limit') rec.limit = body.limit; rec.notified = r.notified; }
  const box = $('rlist'); if (box) box.innerHTML = regList();
  if (r.reached && r.mail !== undefined && r.mail !== null) {
    const m = r.mail, who = rec ? rec.name : '';
    const txt = m === 'sent' ? `${who} a atteint sa limite (${r.sessions}/${r.limit}). Un e-mail d’information vient de lui être envoyé.` : m === 'noemail' ? `${who} a atteint sa limite (${r.sessions}/${r.limit}), mais il n’a pas donné d’adresse e-mail.` : m === 'nokey' ? `${who} a atteint sa limite (${r.sessions}/${r.limit}). L’envoi automatique n’est pas configuré : utilisez le bouton « Prévenir par e-mail ».` : `${who} a atteint sa limite, mais l’e-mail n’a pas pu être envoyé.`;
    modal({ icon: m === 'sent' ? '📧' : '⚠️', title: 'Limite de séances atteinte', text: txt, ok: 'OK' });
  } else if (r.reached) toast('Limite atteinte.');
}
document.addEventListener('click', (e) => { const b = e.target.closest('[data-sess]'); if (b) sessAct({ action: 'sessions', id: b.dataset.rid, delta: Number(b.dataset.sess) }); });
document.addEventListener('change', (e) => { const i = e.target.closest('[data-lim]'); if (i) sessAct({ action: 'limit', id: i.dataset.lim, limit: Number(i.value) || 0 }); });

document.addEventListener('change', async (e) => {
  if (e.target.id !== 'restoref' || !e.target.files[0]) return;
  try {
    const obj = JSON.parse(await e.target.files[0].text());
    if (!await modal({ icon: '♻️', title: 'Restaurer la sauvegarde ?', text: 'Les réglages actuels seront remplacés.', ok: 'Restaurer', cancel: 'Annuler' })) { e.target.value = ''; return; }
    await config({ action: 'config-restore', data: obj }); toast('Sauvegarde restaurée.');
  } catch (x) { modal({ icon: '⚠️', text: 'Fichier de sauvegarde illisible.' }); }
});
