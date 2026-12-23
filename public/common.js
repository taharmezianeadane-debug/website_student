const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
let lang = 'ar';
try { lang = localStorage.getItem('lang') || 'ar'; } catch {}
const loc = () => (lang === 'ar' ? 'ar-DZ-u-nu-latn' : 'fr-FR');
const day = (d) => '<bdi>' + new Date(d).toLocaleDateString(loc()) + '</bdi>';
const safe = (u) => (/^https:\/\//.test(u) ? esc(u) : '#');
const color = (i) => ['#0645d8', '#0f8f7a', '#c2571a', '#8b3fc4', '#b3264a'][i % 5];
const recent = (a, b) => (b.pin | 0) - (a.pin | 0) || b.date.localeCompare(a.date);
const STEPS = ['resume', 'video', 'exos', 'corr'];
const FIL = ['sci', 'math', 'tech', 'gest', 'lit', 'lang'];
const T = {
  fr: { home: 'Accueil', levels: 'Niveaux disponibles', welcome: 'Bienvenue sur Tahar Learning', tagline: 'Cours, exercices et annales de mathématiques, classés par niveau.', recent: 'Activité récente', all: 'Tout', sujets: 'Sujets', chapters: 'Chapitres', bac: 'Banque BAC', notes: 'Annonces', search: 'Rechercher', share: 'Partager', sharePage: 'Partager cette page', copied: 'Lien copié', open: 'Consulter', watch: 'Regarder', nothing: 'Rien à afficher pour le moment.', fresh: 'Nouveau', newNotes: 'Nouvelles annonces', cal: 'Ajouter à mon calendrier', wa: 'Recevoir les annonces sur WhatsApp', waShare: 'Envoyer sur WhatsApp', enter: 'Entrer', newPct: 'nouveau', pinned: 'Épinglé', announcement: 'Annonce', meet: 'Cours en ligne', join: 'Rejoindre le cours', live: 'En direct', startsIn: 'Commence dans', d: 'j', h: 'h', min: 'min', s_resume: 'Résumé', s_video: 'Vidéo', s_exos: 'Exercices', s_corr: 'Corrigé', soon: 'Bientôt disponible', year: 'Année', allYears: 'Toutes les années', allFil: 'Toutes les filières', bacSub: 'Sujets et corrigés classés par année et filière', general: 'Général', nDocs: 'documents', nChap: 'chapitres', nBac: 'sujets BAC', back: '← Retour', noChap: 'Aucun chapitre pour le moment.', err: 'Service momentanément indisponible.', sync: 'Synchronisation…', allLevels: 'Tous les niveaux', menu: 'Menu', lang: 'العربية', path: 'Parcours du chapitre', f_sci: 'Sciences expérimentales', f_math: 'Mathématiques', f_tech: 'Technique mathématique', f_gest: 'Gestion et économie', f_lit: 'Lettres et philosophie', f_lang: 'Langues étrangères', f_: 'Non précisée' },
  ar: { home: 'الرئيسية', levels: 'المستويات المتاحة', welcome: 'مرحبًا بكم في Tahar Learning', tagline: 'دروس وتمارين وحوليات في الرياضيات مرتبة حسب المستوى.', recent: 'آخر النشاطات', all: 'الكل', sujets: 'المواضيع', chapters: 'الدروس', bac: 'بنك البكالوريا', notes: 'الإعلانات', search: 'بحث', share: 'مشاركة', sharePage: 'مشاركة هذه الصفحة', copied: 'تم نسخ الرابط', open: 'فتح', watch: 'مشاهدة', nothing: 'لا يوجد شيء للعرض حاليًا.', fresh: 'جديد', newNotes: 'إعلانات جديدة', cal: 'أضف إلى التقويم', wa: 'تلقّي الإعلانات عبر واتساب', waShare: 'إرسال عبر واتساب', enter: 'دخول', newPct: 'جديد', pinned: 'مثبّت', announcement: 'إعلان', meet: 'درس مباشر', join: 'انضم إلى الدرس', live: 'مباشر الآن', startsIn: 'يبدأ بعد', d: 'يوم', h: 'سا', min: 'د', s_resume: 'ملخص', s_video: 'فيديو', s_exos: 'تمارين', s_corr: 'تصحيح', soon: 'قريبًا', year: 'السنة', allYears: 'كل السنوات', allFil: 'كل الشعب', bacSub: 'مواضيع وتصحيحات مرتبة حسب السنة والشعبة', general: 'عام', nDocs: 'وثيقة', nChap: 'درس', nBac: 'موضوع بكالوريا', back: 'رجوع →', noChap: 'لا توجد دروس حاليًا.', err: 'الخدمة غير متاحة مؤقتًا.', sync: 'جارٍ المزامنة…', allLevels: 'كل المستويات', menu: 'القائمة', lang: 'Français', path: 'مسار الدرس', f_sci: 'علوم تجريبية', f_math: 'رياضيات', f_tech: 'تقني رياضي', f_gest: 'تسيير واقتصاد', f_lit: 'آداب وفلسفة', f_lang: 'لغات أجنبية', f_: 'غير محددة' },
};
const t = (k) => T[lang][k] ?? T.fr[k] ?? k;
function applyLang() { document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'; }
const data = { cfg: { niveaux: [], annonces: [], hidden: [], script: '', meets: [], items: [], meta: {}, insc: {}, formations: [], counts: {} }, docs: [], drive: [], error: '', syncing: false };

async function json(u) {
  const r = await fetch(u);
  const d = await r.json().catch(() => null);
  if (!r.ok || !d) throw new Error((d && d.error) || 'Service indisponible (' + r.status + ')');
  return d;
}
const LS = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } };
const ADM = /^\/admin/.test(location.pathname);
async function loadData(render) {
  const q = ADM ? '?fresh=1' : '', cc = !ADM && LS('tl_cfg'), cd = LS('tl_drive');
  const dp = json('/api/drive' + q).catch(() => null); // lancé tout de suite, en parallèle
  if (cc && !data.loaded) { data.cfg = { ...data.cfg, ...cc }; data.drive = cd || []; data.loaded = true; render(); } // affichage immédiat
  const [c, u] = await Promise.allSettled([json('/api/config' + q), json('/api/sujets' + q)]);
  if (c.value) { data.cfg = { ...data.cfg, ...c.value }; data.error = ''; LS('tl_cfg', c.value); }
  else if (!cc) { data.error = c.reason.message; data.cfg.niveaux = [{ id: 'term', name: 'Terminale', drive: [] }]; }
  data.docs = u.value || data.docs || [];
  data.drive = cd || data.drive || [];
  data.loaded = true;
  data.syncing = !cd;
  render();
  let dv = await dp;
  if (!Array.isArray(dv) && data.cfg.script) dv = await json(data.cfg.script).catch(() => null);
  if (Array.isArray(dv)) { data.drive = dv; data.syncAt = Date.now(); LS('tl_drive', dv); }
  else if (!cd) { data.drive = await json('/drive.json').catch(() => []); }
  data.syncing = false;
  render();
}
// Chapitre, étape, BAC, année et filière : réglages du professeur, sinon déduits du titre
function infer(d) {
  const m = data.cfg.meta[d.id] || {}, ti = String(m.title || d.title).toLowerCase();
  const typeStep = { Cours: 'resume', 'Corrigé': 'corr', Exercices: 'exos', Sujet: 'exos' }[d.type];
  const step = m.step || d.step || typeStep || (/corrig|correction|تصحيح|الحل/.test(ti) ? 'corr' : /r[ée]sum|ملخص|fiche|cours|درس/.test(ti) ? 'resume' : /vid[ée]o|فيديو|youtube/.test(ti) ? 'video' : 'exos');
  const bac = m.bac !== undefined ? m.bac : d.bac ?? /bac(?![a-z])|بكالوريا|باك/.test(ti);
  const year = m.year || d.year || (bac && (ti.match(/20[12]\d/) || [])[0]) || '';
  const guess = /scientifi|exp[ée]rim|علوم/.test(ti) ? 'sci' : /tech|تقني/.test(ti) ? 'tech' : /gestion|تسيير/.test(ti) ? 'gest' : /lettre|philo|آداب/.test(ti) ? 'lit' : /langue|لغات/.test(ti) ? 'lang' : /math|رياض/.test(ti) ? 'math' : '';
  const filiere = m.filiere || d.filiere || (bac ? guess : '');
  const chapter = m.chapter !== undefined ? m.chapter : d.chapter ?? d.domaine ?? '';
  return { ...d, title: m.title || d.title, niveau: m.niveau || d.niveau, step, bac, year, filiere, chapter };
}
const allDocs = () => [...data.docs, ...data.drive, ...data.cfg.items].map(infer).sort(recent);
const isHidden = (d) => d.hidden || data.cfg.hidden.includes(d.id);

/* Fenêtres de dialogue (remplacent confirm/alert) */
function modal(o) {
  return new Promise((done) => {
    const w = document.createElement('div');
    w.className = 'mdl';
    w.innerHTML = `<div class="mbox ${o.danger ? 'danger' : ''}" role="alertdialog" aria-modal="true"><div class="mico">${o.icon || (o.cancel ? '❓' : 'ℹ️')}</div>${o.title ? `<h3></h3>` : ''}<p></p><div class="mbtn">${o.cancel ? '<button class="mc"></button>' : ''}<button class="pri mo"></button></div></div>`;
    if (o.title) w.querySelector('h3').textContent = o.title;
    w.querySelector('p').textContent = o.text || '';
    w.querySelector('.mo').textContent = o.ok || 'OK';
    if (o.cancel) w.querySelector('.mc').textContent = o.cancel;
    const close = (v) => { document.removeEventListener('keydown', key); w.classList.remove('on'); setTimeout(() => w.remove(), 200); done(v); };
    const key = (e) => { if (e.key === 'Escape') close(false); };
    w.addEventListener('click', (e) => { if (e.target === w) close(false); });
    w.querySelector('.mo').onclick = () => close(true);
    if (o.cancel) w.querySelector('.mc').onclick = () => close(false);
    document.addEventListener('keydown', key);
    document.body.appendChild(w);
    requestAnimationFrame(() => { w.classList.add('on'); w.querySelector('.mo').focus(); });
  });
}
const ask = (text, ok, cancel) => modal({ text, ok: ok || 'Supprimer', cancel: cancel || 'Annuler', danger: true, icon: '🗑️' });
