/* Inscriptions + formations (espace élèves) */
Object.assign(T.fr, { formations: 'Formations', register: "S'inscrire", regClosed: 'Inscriptions fermées', regOpen: 'Inscriptions ouvertes', closedMsg: "Les inscriptions sont fermées pour le moment. Revenez bientôt !", name: 'Nom et prénom', phone: 'Téléphone', email: 'E-mail (facultatif)', parent: 'Nom du parent (facultatif)', msg: 'Message (facultatif)', consent: "J'accepte que mes informations soient utilisées pour me contacter au sujet de cette inscription.", send: 'Envoyer ma demande', thanks: 'Merci ! Votre demande est enregistrée. Vous serez contacté(e) bientôt.', full: 'Complet', places: 'places restantes', date: 'Date', duration: 'Durée', price: 'Tarif', materials: 'Cours et liens', ended: 'Terminée', upcoming: 'À venir', open: 'Ouverte', details: 'Voir le détail', allFormations: 'Toutes les formations', chooseLvl: 'Niveau', chooseF: 'Formation', other: 'Autre', noF: 'Aucune formation pour le moment.', shareF: 'Partager', openL: 'Ouvrir', e_closed: 'Les inscriptions sont fermées.', e_full: 'Cette formation est complète.', e_dup: 'Vous êtes déjà inscrit(e) avec ce numéro.', e_invalid: 'Vérifiez les champs (nom, téléphone, e-mail).', e_consent: 'Veuillez accepter la case de consentement.', e_server: 'Erreur du serveur, réessayez.', before: "Date limite" });
Object.assign(T.ar, { formations: 'التكوينات', register: 'سجّل الآن', regClosed: 'التسجيل مغلق', regOpen: 'التسجيل مفتوح', closedMsg: 'التسجيل مغلق حاليًا. عُد قريبًا!', name: 'الاسم واللقب', phone: 'الهاتف', email: 'البريد الإلكتروني (اختياري)', parent: 'اسم الولي (اختياري)', msg: 'رسالة (اختياري)', consent: 'أوافق على استخدام معلوماتي للتواصل معي بخصوص هذا التسجيل.', send: 'إرسال طلبي', thanks: 'شكرًا! تم تسجيل طلبك وسيتم التواصل معك قريبًا.', full: 'مكتمل', places: 'مقاعد متبقية', date: 'التاريخ', duration: 'المدة', price: 'السعر', materials: 'الدروس والروابط', ended: 'منتهية', upcoming: 'قريبًا', open: 'مفتوحة', details: 'عرض التفاصيل', allFormations: 'كل التكوينات', chooseLvl: 'المستوى', chooseF: 'التكوين', other: 'آخر', noF: 'لا توجد تكوينات حاليًا.', shareF: 'مشاركة', openL: 'فتح', e_closed: 'التسجيل مغلق.', e_full: 'هذا التكوين مكتمل.', e_dup: 'أنت مسجّل بالفعل بهذا الرقم.', e_invalid: 'تحقق من الحقول (الاسم، الهاتف، البريد).', e_consent: 'يرجى الموافقة على خانة الموافقة.', e_server: 'خطأ في الخادم، أعد المحاولة.', before: 'آخر أجل' });

Object.assign(T.fr, { bio1: 'Licencié en systèmes informatiques', bio2: 'Spécialiste en intelligence artificielle', bio3: 'Professeur de mathématiques', rights: 'Tous droits réservés' });
Object.assign(T.ar, { bio1: 'ليسانس في نظم المعلومات', bio2: 'متخصص في الذكاء الاصطناعي', bio3: 'أستاذ رياضيات', rights: 'جميع الحقوق محفوظة' });
function footHtml() {
  const c = data.cfg.contact || {}, ig = (c.instagram || '').replace(/^@/, ''), fb = c.facebook || '';
  const fbUrl = /^https:\/\//.test(fb) ? fb : 'https://www.facebook.com/search/top?q=' + encodeURIComponent(fb);
  const link = (u, ic, l) => `<a class="soc" href="${esc(u)}" target="_blank" rel="noopener"><b>${ic}</b><span dir="ltr">${esc(l)}</span></a>`;
  return `<div class="fwrap">${DECO}<div class="fid"><img src="/logo-96.png" alt="" width="48" height="36"><div><b dir="auto">${esc(c.name || 'Adane Tahar Meziane')}</b><ul><li>${t('bio1')}</li><li>${t('bio2')}</li><li>${t('bio3')}</li></ul></div></div><div class="fsoc">` +
    (c.email ? link('mailto:' + c.email, '✉️', c.email) : '') + (ig ? link('https://instagram.com/' + ig, '📸', ig) : '') + (fb ? link(fbUrl, '👍', fb) : '') +
    `</div><small>© ${new Date().getFullYear()} Tahar Learning · ${t('rights')}</small></div>`;
}
const INS = () => data.cfg.insc || {};
const isOpen = () => { const I = INS(); return !!I.open && !(I.deadline && Date.now() > Date.parse(I.deadline + 'T23:59:59')); };
const FS = () => data.cfg.formations || [];
const left = (f) => f.places > 0 ? Math.max(0, f.places - ((data.cfg.counts || {})[f.id] || 0)) : null;
const fStatus = (f) => (f.date && Date.parse(f.date) < Date.now()) ? 'ended' : (left(f) === 0 ? 'full' : 'open');
const fDate = (f) => f.date ? `<bdi>${new Date(f.date).toLocaleString(loc(), { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</bdi>` : '';
const fBadge = (f) => { const s = fStatus(f); return `<span class="pill st-${s}">${t(s === 'ended' ? 'ended' : s === 'full' ? 'full' : 'open')}</span>`; };
const fImg = (f, i) => f.image ? `<img class="fimg" src="${esc(f.image)}" alt="" loading="lazy">` : `<div class="fimg ph" style="--c:${color(i || 0)}">${DECO}<b>🎓</b></div>`;

function fCard(f, i) {
  return `<article class="fcard">${fImg(f, i)}<div class="fbody">${fBadge(f)}<h3 dir="auto">${esc(f.title)}</h3><small>${[fDate(f), f.duration && esc(f.duration)].filter(Boolean).join(' · ')}</small><p><a class="btn pri" href="#/formation/${esc(f.id)}">${t('details')}</a></p></div></article>`;
}
function formationsPage() {
  return `<h1>${t('formations')}</h1>` + (FS().length ? `<div class="grid">${FS().map(fCard).join('')}</div>` : `<p>${t('noF')}</p>`);
}
function formationPage(id) {
  const i = FS().findIndex((f) => f.id === id), f = FS()[i];
  if (!f) return `<p>${t('noF')}</p><p><a class="btn" href="#/formations">${t('allFormations')}</a></p>`;
  const url = location.origin + '/#/formation/' + f.id, L = left(f), s = fStatus(f);
  const rows = [[t('date'), fDate(f)], [t('duration'), esc(f.duration || '')], [t('price'), esc(f.price || '')], [t('places'), L === null ? '' : L]].filter((r) => r[1] !== '');
  const links = (f.links || []).map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener" dir="auto">${esc(l.title)}</a> <a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${t('openL')}</a> <button data-surl="${esc(l.url)}" data-st="${esc(l.title)}">${t('shareF')}</button></li>`).join('');
  const cal = f.date ? `<a class="btn" download="formation.ics" href="${ics({ id: f.id, title: f.title, start: f.date, url })}">${t('cal')}</a>` : '';
  return `<p><a href="#/formations">← ${t('formations')}</a></p><article class="fdetail">${fImg(f, i)}${fBadge(f)}<h1 dir="auto">${esc(f.title)}</h1>` +
    (rows.length ? `<dl class="facts">${rows.map((r) => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl>` : '') +
    (f.desc ? `<p class="fdesc" dir="auto">${esc(f.desc).replace(/\n/g, '<br>')}</p>` : '') +
    (links ? `<h2>${t('materials')}</h2><ul class="flinks">${links}</ul>` : '') +
    `<p class="acts">${s === 'open' && isOpen() ? `<a class="btn pri" href="#/inscription/${esc(f.id)}">${t('register')}</a>` : ''}${cal}<button data-surl="${esc(url)}" data-st="${esc(f.title)}">${t('shareF')}</button></p></article>`;
}
function signupPage(target) {
  if (!isOpen()) return `<div class="closed"><div class="lock">🔒</div><h1>${t('regClosed')}</h1><p>${t('closedMsg')}</p></div>`;
  const I = INS(), F = I.fields || {};
  let opts;
  if (I.template === 'soutien') opts = data.cfg.niveaux.map((n) => `<option ${n.name === target ? 'selected' : ''}>${esc(n.name)}</option>`).join('');
  else opts = FS().filter((f) => fStatus(f) === 'open').map((f) => `<option value="${esc(f.id)}" ${f.id === target ? 'selected' : ''}>${esc(f.title)}</option>`).join('') + `<option value="autre">${t('other')}</option>`;
  return `<h1 dir="auto">${esc(I.title || t('register'))}</h1>${I.intro ? `<p dir="auto">${esc(I.intro)}</p>` : ''}${I.deadline ? `<p><small>${t('before')} : <bdi>${esc(I.deadline)}</bdi></small></p>` : ''}
<form id="signup" class="signup"><label>${t(I.template === 'soutien' ? 'chooseLvl' : 'chooseF')}<select name="target" required>${opts}</select></label>
<label>${t('name')}<input name="name" required minlength="2" maxlength="80" autocomplete="name"></label>
<label>${t('phone')}<input name="phone" type="tel" inputmode="tel" required maxlength="24" autocomplete="tel" dir="ltr"></label>
${F.email ? `<label>${t('email')}<input name="email" type="email" maxlength="120" autocomplete="email" dir="ltr"></label>` : ''}
${F.parent ? `<label>${t('parent')}<input name="parent" maxlength="80"></label>` : ''}
${F.message ? `<label>${t('msg')}<textarea name="message" rows="3" maxlength="500"></textarea></label>` : ''}
<input class="hp" name="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
<label class="chk"><input type="checkbox" name="consent" required> <span>${t('consent')}</span></label>
<button class="pri" type="submit">${t('send')}</button><p id="smsg" role="status"></p></form>`;
}
function homeExtras() {
  const o = isOpen(), L = FS().slice(0, 3);
  return (o ? `<a class="regcta" href="#/inscription">${DECO}<div><span class="pill"><i></i>${t('regOpen')}</span><h3 dir="auto">${esc(INS().title || t('register'))}</h3></div><b>${t('register')} →</b></a>` : '') +
    (L.length ? `<h2>${t('formations')}</h2><div class="grid">${L.map(fCard).join('')}</div><p><a href="#/formations">${t('allFormations')} →</a></p>` : '');
}
function navExtra(k) {
  const r = $('reg');
  if (r) { r.hidden = !isOpen(); r.textContent = t('register'); }
  return `<a style="--c:#7b3fe4" href="#/formations" ${k === 'formations' || k === 'formation' ? 'aria-current="page"' : ''}>🎓 ${t('formations')}</a>` + (isOpen() ? `<a style="--c:#0aa56b" href="#/inscription" ${k === 'inscription' ? 'aria-current="page"' : ''}>✍️ ${t('register')}</a>` : '');
}
document.addEventListener('click', (e) => { const b = e.target.closest('[data-surl]'); if (b) share(b.dataset.st || '', b.dataset.surl); });
document.addEventListener('submit', async (e) => {
  if (e.target.id !== 'signup') return;
  e.preventDefault();
  const f = e.target, v = Object.fromEntries(new FormData(f)), m = $('smsg'), btn = f.querySelector('button');
  v.consent = !!f.consent.checked; v.t0 = f.dataset.t0 || 0;
  btn.disabled = true; m.textContent = '';
  try {
    const r = await fetch('/api/inscriptions', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(v) });
    const d = await r.json().catch(() => ({}));
    if (r.ok) { f.outerHTML = `<div class="thanks"><div class="ok">✓</div><p>${t('thanks')}</p><p><a class="btn" href="#/">${t('home')}</a></p></div>`; return; }
    m.textContent = t('e_' + (d.error || 'server')) || t('e_server');
  } catch (x) { m.textContent = t('e_server'); }
  btn.disabled = false;
});
new MutationObserver(() => { const f = document.getElementById('signup'); if (f && !f.dataset.t0) f.dataset.t0 = Date.now(); }).observe(document.body, { childList: true, subtree: true });

document.body.classList.add('fresh'); setTimeout(() => document.body.classList.remove('fresh'), 1200);
