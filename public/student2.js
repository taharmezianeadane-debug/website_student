/* Inscriptions + formations (espace élèves) */
Object.assign(T.fr, { formations: 'Formations', register: "S'inscrire", regClosed: 'Inscriptions fermées', regOpen: 'Inscriptions ouvertes', closedMsg: "Les inscriptions sont fermées pour le moment. Revenez bientôt !", name: 'Nom et prénom', phone: 'Téléphone', email: 'E-mail (facultatif)', parent: 'Nom du parent (facultatif)', msg: 'Message (facultatif)', consent: "J'accepte que mes informations soient utilisées pour me contacter au sujet de cette inscription.", send: 'Envoyer ma demande', thanks: 'Merci ! Votre demande est enregistrée. Vous serez contacté(e) bientôt.', full: 'Complet', places: 'places restantes', date: 'Date', duration: 'Durée', price: 'Tarif', materials: 'Cours et liens', ended: 'Terminée', upcoming: 'À venir', open: 'Ouverte', details: 'Voir le détail', allFormations: 'Toutes les formations', chooseLvl: 'Niveau', chooseF: 'Formation', other: 'Autre', noF: 'Aucune formation pour le moment.', shareF: 'Partager', openL: 'Ouvrir', e_closed: 'Les inscriptions sont fermées.', e_full: 'Cette formation est complète.', e_dup: 'Vous êtes déjà inscrit(e) avec ce numéro.', e_invalid: 'Vérifiez les champs (nom, téléphone, e-mail).', e_consent: 'Veuillez accepter la case de consentement.', e_server: 'Erreur du serveur, réessayez.', before: 'Date limite', wait: 'Chargement des sujets en cours…', pickReg: 'Choisissez une inscription', gallery: 'Photos' });
Object.assign(T.ar, { formations: 'التكوينات', register: 'سجّل الآن', regClosed: 'التسجيل مغلق', regOpen: 'التسجيل مفتوح', closedMsg: 'التسجيل مغلق حاليًا. عُد قريبًا!', name: 'الاسم واللقب', phone: 'الهاتف', email: 'البريد الإلكتروني (اختياري)', parent: 'اسم الولي (اختياري)', msg: 'رسالة (اختياري)', consent: 'أوافق على استخدام معلوماتي للتواصل معي بخصوص هذا التسجيل.', send: 'إرسال طلبي', thanks: 'شكرًا! تم تسجيل طلبك وسيتم التواصل معك قريبًا.', full: 'مكتمل', places: 'مقاعد متبقية', date: 'التاريخ', duration: 'المدة', price: 'السعر', materials: 'الدروس والروابط', ended: 'منتهية', upcoming: 'قريبًا', open: 'مفتوحة', details: 'عرض التفاصيل', allFormations: 'كل التكوينات', chooseLvl: 'المستوى', chooseF: 'التكوين', other: 'آخر', noF: 'لا توجد تكوينات حاليًا.', shareF: 'مشاركة', openL: 'فتح', e_closed: 'التسجيل مغلق.', e_full: 'هذا التكوين مكتمل.', e_dup: 'أنت مسجّل بالفعل بهذا الرقم.', e_invalid: 'تحقق من الحقول (الاسم، الهاتف، البريد).', e_consent: 'يرجى الموافقة على خانة الموافقة.', e_server: 'خطأ في الخادم، أعد المحاولة.', before: 'آخر أجل', wait: 'جاري تحميل المواضيع ...', pickReg: 'اختر التسجيل', gallery: 'الصور' });
Object.assign(T.fr, { fAll: 'Toutes', fSub: 'Choisissez la formation qui vous convient et inscrivez-vous en ligne.', level: 'Niveau demandé', subject: 'Matière', teacher: 'Enseignant', objectives: 'Objectifs pédagogiques', program: 'Programme détaillé', degYes: 'Formation diplômante', degNo: 'Non diplômante', news: 'Nouveautés et annonces', updated: 'Mis à jour', c_cours: 'Cours PDF', c_resume: 'Résumés', c_exos: 'Exercices', c_corriges: 'Séries corrigées', c_examens: "Anciens sujets d'examens", c_videos: 'Vidéos explicatives', closedTitle: 'Inscription indisponible' });
Object.assign(T.ar, { fAll: 'الكل', fSub: 'اختر التكوين المناسب لك وسجّل عبر الإنترنت.', level: 'المستوى المطلوب', subject: 'المادة', teacher: 'الأستاذ', objectives: 'الأهداف البيداغوجية', program: 'البرنامج المفصل', degYes: 'تكوين مؤهِّل (شهادة)', degNo: 'غير مؤهِّل', news: 'المستجدات والإعلانات', updated: 'آخر تحديث', c_cours: 'دروس PDF', c_resume: 'ملخصات', c_exos: 'تمارين', c_corriges: 'سلاسل مصححة', c_examens: 'مواضيع امتحانات سابقة', c_videos: 'فيديوهات شرح', closedTitle: 'التسجيل غير متاح' });
Object.assign(T.fr, { bio1: 'Licencié en systèmes informatiques', bio2: 'Spécialiste en intelligence artificielle', bio3: 'Professeur de mathématiques', rights: 'Tous droits réservés' });
Object.assign(T.ar, { bio1: 'ليسانس في نظم المعلومات', bio2: 'متخصص في الذكاء الاصطناعي', bio3: 'أستاذ رياضيات', rights: 'جميع الحقوق محفوظة' });

/* Vraies icônes (SVG) */
const ICO = {
  mail: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><rect x="1.5" y="4" width="21" height="16" rx="3" fill="#fff"/><path d="M3 7l9 6.5L21 7" fill="none" stroke="#EA4335" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/><path d="M3 7v11M21 7v11" stroke="#4285F4" stroke-width="2.6" stroke-linecap="round"/><path d="M3 18h0M21 18h0" stroke="#34A853" stroke-width="2.6"/></svg>',
  ig: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><defs><linearGradient id="igg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#feda75"/><stop offset=".35" stop-color="#fa7e1e"/><stop offset=".6" stop-color="#d62976"/><stop offset=".85" stop-color="#962fbf"/><stop offset="1" stop-color="#4f5bd5"/></linearGradient></defs><rect width="24" height="24" rx="6.5" fill="url(#igg)"/><rect x="5" y="5" width="14" height="14" rx="4.2" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="3.3" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="16.3" cy="7.7" r="1.1" fill="#fff"/></svg>',
  fb: '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#1877F2"/><path fill="#fff" d="M13.6 21v-7.4h2.5l.4-3h-2.9V8.8c0-.9.3-1.4 1.5-1.4h1.6V4.7c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.1H7.9v3h2.7V21z"/></svg>',
};
function footHtml() {
  const c = data.cfg.contact || {}, ig = (c.instagram || '').replace(/^@/, ''), fb = c.facebook || '';
  const fbUrl = /^https:\/\//.test(fb) ? fb : 'https://www.facebook.com/search/top?q=' + encodeURIComponent(fb);
  const link = (u, ic, l, n) => `<a class="soc ${n}" href="${esc(u)}" target="_blank" rel="noopener" aria-label="${n}">${ic}<span dir="ltr">${esc(l)}</span></a>`;
  return `<div class="fwrap">${DECO}<div class="fid"><img src="/logo-96.png" alt="" width="48" height="36"><div><b dir="auto">${esc(c.name || 'Adane Tahar Meziane')}</b><ul><li>${t('bio1')}</li><li>${t('bio2')}</li><li>${t('bio3')}</li></ul></div></div><div class="fsoc">` +
    (c.email ? link('mailto:' + c.email, ICO.mail, c.email, 'gmail') : '') + (ig ? link('https://instagram.com/' + ig, ICO.ig, ig, 'instagram') : '') + (fb ? link(fbUrl, ICO.fb, fb, 'facebook') : '') +
    `</div><small>© ${new Date().getFullYear()} Tahar Learning · ${t('rights')}</small></div>`;
}

/* Fenêtre d'attente pendant le chargement des sujets */
let waitSince = 0;
function waitPill() {
  let w = document.getElementById('wait');
  if (!w) { w = document.createElement('div'); w.id = 'wait'; w.setAttribute('role', 'alertdialog'); w.setAttribute('aria-modal', 'true'); w.setAttribute('aria-live', 'polite'); w.innerHTML = '<div class="wbox"><img src="/logo-96.png" alt="" width="64" height="49"><i></i><b></b></div>'; document.body.appendChild(w); }
  w.querySelector('b').textContent = t('wait');
  const busy = (!data.loaded || !!data.syncing) && !data.error;
  if (busy && !waitSince) waitSince = Date.now();
  if (!busy) waitSince = 0;
  w.classList.toggle('on', busy && Date.now() - waitSince < 15000); // ne bloque jamais plus de 15 s
  if (busy) setTimeout(waitPill, 15100 - (Date.now() - waitSince));
}

/* Inscriptions (plusieurs formulaires) */
const IFS = () => data.cfg.inscs || [];
const formOpen = (F) => !!F.open && !(F.deadline && Date.now() > Date.parse(F.deadline + 'T23:59:59'));
const openForms = () => IFS().filter(formOpen);
const isOpen = () => openForms().length > 0;
const FS = () => data.cfg.formations || [];
const left = (f) => f.places > 0 ? Math.max(0, f.places - ((data.cfg.counts || {})[f.id] || 0)) : null;
const fStatus = (f) => (f.date && Date.parse(f.date) < Date.now()) ? 'ended' : (left(f) === 0 ? 'full' : 'open');
const fDate = (f) => f.date ? `<bdi>${new Date(f.date).toLocaleString(loc(), { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</bdi>` : '';
const fBadge = (f) => { const s = fStatus(f); return `<span class="pill st-${s}">${t(s === 'ended' ? 'ended' : s === 'full' ? 'full' : 'open')}</span>`; };
const cover = (f) => f.image || (f.gallery || [])[0] || '';
const fImg = (f, i) => cover(f) ? `<img class="fimg" src="${esc(cover(f))}" alt="" loading="lazy">` : `<div class="fimg ph" style="--c:${f.color || color(i || 0)}">${DECO}<b>🎓</b></div>`;
const shareBtn = (url, title) => `<button data-surl="${esc(url)}" data-st="${esc(title)}">${t('shareF')}</button>`;

function fCard(f, i) {
  const st = fStatus(f), L = left(f);
  const meta = [f.level && [PI.level, f.level], f.subject && [PI.subject, f.subject], f.teacher && [PI.teacher, f.teacher]].filter(Boolean).map((m) => `<span class="fm">${m[0]}<span dir="auto">${esc(m[1])}</span></span>`).join('');
  const pct = f.places > 0 ? Math.min(100, Math.round(((f.places - L) / f.places) * 100)) : 0;
  const bar = L === null ? '' : `<div class="fplaces"><div class="fbar"><i style="width:${pct}%"></i></div><small>${L === 0 ? t('full') : L + ' ' + t('places')}</small></div>`;
  const when = [fDate(f), f.duration && esc(f.duration)].filter(Boolean).join(' · ');
  return `<article class="fcard" data-st="${st}" style="--c:${f.color || '#0645d8'}"><a class="fcover" href="#/formation/${esc(f.id)}" aria-label="${esc(f.title)}">${fImg(f, i)}${f.price ? `<b class="ptag">${esc(f.price)}</b>` : ''}</a><div class="fbody"><div class="badges">${fBadge(f)}${f.degree === 'oui' ? `<span class="pill st-open">${PI.degree}${t('degYes')}</span>` : ''}</div><h3 dir="auto">${esc(f.title)}</h3>${meta ? `<div class="fmeta">${meta}</div>` : ''}${f.desc ? `<p class="fdsc" dir="auto">${esc(f.desc)}</p>` : ''}${when ? `<small class="fwhen">${PI.prog}${when}</small>` : ''}${bar}<p class="fact"><a class="btn pri" href="#/formation/${esc(f.id)}">${t('details')}</a></p></div></article>`;
}
function formationsPage() {
  const all = FS();
  if (!all.length) return `<h1>${t('formations')}</h1><p>${t('noF')}</p>`;
  const n = (k) => all.filter((f) => fStatus(f) === k).length;
  const ch = [['all', t('fAll'), all.length], ['open', t('open'), n('open')], ['full', t('full'), n('full')], ['ended', t('ended'), n('ended')]].filter((c) => c[0] === 'all' || c[2]);
  return `<section class="fhero"><h1>${t('formations')}</h1><p>${t('fSub')}</p></section>` + (ch.length > 2 ? `<div class="ffilter" role="tablist">${ch.map((c, k) => `<button class="${k ? '' : 'on'}" data-ff="${c[0]}">${c[1]} <b>${c[2]}</b></button>`).join('')}</div>` : '') + `<div class="grid fgrid">${all.map(fCard).join('')}</div>`;
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-ff]'); if (!b) return;
  document.querySelectorAll('[data-ff]').forEach((x) => x.classList.toggle('on', x === b));
  document.querySelectorAll('.fgrid .fcard').forEach((c) => { c.hidden = b.dataset.ff !== 'all' && c.dataset.st !== b.dataset.ff; });
});
const SV = (d) => `<svg class="ic" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const PI = {
  cours: SV('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>'),
  resume: SV('<path d="M4 6h16M4 12h16M4 18h10"/>'),
  exos: SV('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>'),
  corriges: SV('<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>'),
  examens: SV('<path d="M22 10 12 5 2 10l10 5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>'),
  videos: SV('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>'),
  level: SV('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>'),
  subject: SV('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5"/>'),
  teacher: SV('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
  degree: SV('<path d="M22 10 12 5 2 10l10 5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>'),
  obj: SV('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'),
  prog: SV('<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>'),
  mat: SV('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'),
  news: SV('<path d="M18 8a6 6 0 0 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M10 21a2 2 0 0 0 4 0"/>'),
  reg: SV('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>')
};
const RCATS = ['cours', 'resume', 'exos', 'corriges', 'examens', 'videos'].map((c) => [c, PI[c]]);
function formationPage(id) {
  const i = FS().findIndex((f) => f.id === id), f = FS()[i];
  if (!f) return `<p>${t('noF')}</p><p><a class="btn" href="#/formations">${t('allFormations')}</a></p>`;
  const url = location.origin + '/f/' + f.id, L = left(f), s = fStatus(f);
  const rows = [[t('date'), fDate(f)], [t('duration'), esc(f.duration || '')], [t('places'), L === null ? '' : L]].filter((r) => r[1] !== '');
  const cal = f.date ? `<a class="btn" download="formation.ics" href="${ics({ id: f.id, title: f.title, start: f.date, url })}">${t('cal')}</a>` : '';
  const gal = (f.gallery || []).slice(1);
  const reg = s === 'open' && isOpen() ? `<a class="btn pri big" href="#/inscription/${esc(f.id)}">${PI.reg} ${t('register')}</a>` : `<button class="pri big" data-closed>${t(s === 'ended' ? 'ended' : s === 'full' ? 'full' : 'regClosed')}</button>`;
  const chips = [f.level && [PI.level, t('level'), f.level], f.subject && [PI.subject, t('subject'), f.subject], f.teacher && [PI.teacher, t('teacher'), f.teacher]].filter(Boolean).map((c) => `<span class="chip">${c[0]} <small>${c[1]}</small> <b dir="auto">${esc(c[2])}</b></span>`).join('');
  const deg = f.degree ? `<span class="pill ${f.degree === 'oui' ? 'st-open' : 'st-ended'}">${f.degree === 'oui' ? PI.degree + ' ' + t('degYes') : t('degNo')}</span>` : '';
  const sec = (ic, title, body) => body ? `<section class="fsec"><h2>${ic} ${title}</h2>${body}</section>` : '';
  const obj = (f.objectives || []).length ? `<ul class="objs">${f.objectives.map((o) => `<li dir="auto">${esc(o)}</li>`).join('')}</ul>` : '';
  const prog = (f.program || []).length ? `<ol class="prog">${f.program.map((l) => { const [a, ...r] = l.split('|'); return `<li><b dir="auto">${esc(a.trim())}</b>${r.length ? `<span dir="auto">${esc(r.join('|').trim())}</span>` : ''}</li>`; }).join('')}</ol>` : '';
  const FL = Array.isArray(f.links) ? f.links : String(f.links || '').split('\n').map((x) => x.split('|')).filter((x) => /^https?:/.test((x[1] || x[0]).trim())).map((x) => ({ title: x.length > 1 ? x[0].trim() : x[0].trim(), url: (x[1] || x[0]).trim() }));
  const res = RCATS.map(([c, ic]) => { const L2 = FL.filter((l) => (l.cat || 'cours') === c); return L2.length ? `<details class="rcat" open><summary>${ic} ${t('c_' + c)} <small>(${L2.length})</small></summary><ul class="flinks">${L2.map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener" dir="auto">${esc(l.title)}</a> <a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${t('openL')}</a> ${shareBtn(l.url, l.title)}</li>`).join('')}</ul></details>` : ''; }).join('');
  const news = (f.news || []).length ? `<ul class="news">${f.news.map((n) => `<li dir="auto">${esc(n)}</li>`).join('')}</ul>${f.newsAt ? `<small>${t('updated')} : ${day(f.newsAt)}</small>` : ''}` : '';
  return `<p><a href="#/formations">← ${t('formations')}</a></p><article class="fdetail" style="--c:${f.color || '#0645d8'}">${fImg(f, i)}${gal.length ? `<div class="gal">${gal.map((u) => `<a href="${esc(u)}" target="_blank" rel="noopener"><img src="${esc(u)}" alt="" loading="lazy"></a>`).join('')}</div>` : ''}<div class="badges">${fBadge(f)}${deg}</div><h1 dir="auto">${esc(f.title)}</h1>${chips ? `<div class="chips">${chips}</div>` : ''}` +
    (f.price ? `<div class="bigprice"><small>${t('price')}</small><b>${esc(f.price)}</b></div>` : '') +
    (rows.length ? `<dl class="facts">${rows.map((r) => `<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('')}</dl>` : '') +
    (f.desc ? `<p class="fdesc" dir="auto">${esc(f.desc).replace(/\n/g, '<br>')}</p>` : '') +
    sec(PI.obj, t('objectives'), obj) + sec(PI.prog, t('program'), prog) + sec(PI.mat, t('materials'), res) + sec(PI.news, t('news'), news) +
    `<p class="acts sticky">${reg}${cal}${shareBtn(url, f.title)}</p></article>`;
}

function formFields(F, target) {
  const Fl = F.fields || {};
  let opts;
  if (F.template === 'soutien') opts = data.cfg.niveaux.map((n) => `<option ${n.name === target ? 'selected' : ''}>${esc(n.name)}</option>`).join('');
  else opts = FS().filter((f) => fStatus(f) === 'open').map((f) => `<option value="${esc(f.id)}" ${f.id === target ? 'selected' : ''}>${esc(f.title)}</option>`).join('') + `<option value="autre">${t('other')}</option>`;
  return `<h1 dir="auto">${esc(F.title || t('register'))}</h1>${F.intro ? `<p dir="auto">${esc(F.intro)}</p>` : ''}${F.deadline ? `<p><small>${t('before')} : <bdi>${esc(F.deadline)}</bdi></small></p>` : ''}
<form id="signup" class="signup"><input type="hidden" name="form" value="${esc(F.id)}"><label>${t(F.template === 'soutien' ? 'chooseLvl' : 'chooseF')}<select name="target" required>${opts}</select></label>
<label>${t('name')}<input name="name" required minlength="2" maxlength="80" autocomplete="name"></label>
<label>${t('phone')}<input name="phone" type="tel" inputmode="tel" required maxlength="24" autocomplete="tel" dir="ltr"></label>
${Fl.email ? `<label>${t('email')}<input name="email" type="email" maxlength="120" autocomplete="email" dir="ltr"></label>` : ''}
${Fl.parent ? `<label>${t('parent')}<input name="parent" maxlength="80"></label>` : ''}
${Fl.message ? `<label>${t('msg')}<textarea name="message" rows="3" maxlength="500"></textarea></label>` : ''}
<input class="hp" name="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
<label class="chk"><input type="checkbox" name="consent" required> <span>${t('consent')}</span></label>
<button class="pri" type="submit">${t('send')}</button><p id="smsg" role="status"></p></form>`;
}
function signupPage(a, b) {
  const open = openForms();
  if (!open.length) return `<div class="closed"><div class="lock">🔒</div><h1>${t('regClosed')}</h1><p>${t('closedMsg')}</p></div>`;
  let F = IFS().find((x) => x.id === a), target = b || '';
  if (F && !formOpen(F)) return `<div class="closed"><div class="lock">🔒</div><h1>${t('regClosed')}</h1><p>${t('closedMsg')}</p></div>`;
  if (!F) { // ancien lien : #/inscription/<formation>
    if (a) { target = a; F = open.find((x) => x.template !== 'soutien') || open[0]; }
    else if (open.length > 1) return `<h1>${t('pickReg')}</h1><div class="grid">${open.map((x) => `<a class="card" href="#/inscription/${esc(x.id)}"><h3 dir="auto">${esc(x.title)}</h3><small>${t('register')} →</small></a>`).join('')}</div>`;
    else F = open[0];
  }
  return formFields(F, target);
}
function homeExtras() {
  const L = FS().slice(0, 3);
  const cta = openForms().map((F) => `<div class="regcta">${DECO}<div><span class="pill"><i></i>${t('regOpen')}</span><h3 dir="auto">${esc(F.title || t('register'))}</h3></div><p class="acts"><a class="go" href="#/inscription/${esc(F.id)}">${t('register')} →</a>${shareBtn(location.origin + '/#/inscription/' + F.id, F.title)}</p></div>`).join('');
  return cta + (L.length ? `<h2>${t('formations')}</h2><div class="grid">${L.map(fCard).join('')}</div><p><a href="#/formations">${t('allFormations')} →</a></p>` : '');
}
function navExtra(k) {
  const r = $('reg');
  if (r) { r.hidden = !isOpen(); r.textContent = t('register'); r.href = openForms().length === 1 ? '#/inscription/' + openForms()[0].id : '#/inscription'; }
  return `<a style="--c:#7b3fe4" href="#/formations" ${k === 'formations' || k === 'formation' ? 'aria-current="page"' : ''}>🎓 ${t('formations')}</a>` +
    openForms().map((F) => `<a style="--c:#0aa56b" href="#/inscription/${esc(F.id)}">✍️ ${esc(F.title || t('register'))}</a>`).join('');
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
    if (r.ok) { modal({ icon: '🎉', text: t('thanks'), ok: 'OK' }); f.outerHTML = `<div class="thanks"><div class="ok">✓</div><p>${t('thanks')}</p><p><a class="btn" href="#/">${t('home')}</a></p></div>`; return; }
    m.textContent = t('e_' + (d.error || 'server')) || t('e_server');
    modal({ icon: '⚠️', text: m.textContent, ok: 'OK' });
  } catch (x) { m.textContent = t('e_server'); }
  btn.disabled = false;
});
new MutationObserver(() => { const f = document.getElementById('signup'); if (f && !f.dataset.t0) f.dataset.t0 = Date.now(); }).observe(document.body, { childList: true, subtree: true });
document.body.classList.add('fresh'); setTimeout(() => document.body.classList.remove('fresh'), 1200);

document.addEventListener('click', (e) => { if (e.target.closest('[data-closed]')) modal({ icon: '🔒', title: t('closedTitle'), text: isOpen() ? t('e_full') : t('closedMsg'), ok: 'OK' }); });
