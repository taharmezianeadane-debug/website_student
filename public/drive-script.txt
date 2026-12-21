// Tahar Learning : publie les PDF des dossiers Drive reliés à chaque niveau.
const SITE = 'https://websitestudent.vercel.app';

function doGet() {
  const cfg = JSON.parse(UrlFetchApp.fetch(SITE + '/api/config?t=' + Date.now()).getContentText());
  const out = [];
  cfg.niveaux.forEach(n => n.drive.forEach(id => {
    try { scan(DriveApp.getFolderById(id), n.name, '', cfg.hidden, out); }
    catch (e) { console.error(n.name + ' : ' + e); }
  }));
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

// Un sous-dossier devient une rubrique (ex. « Suites »)
function scan(folder, niveau, rubrique, hidden, out) {
  const files = folder.getFilesByType(MimeType.PDF);
  while (files.hasNext()) {
    const f = files.next(), id = 'd' + f.getId();
    const masked = hidden.indexOf(id) >= 0 || f.getName().charAt(0) === '_';
    const access = masked ? DriveApp.Access.PRIVATE : DriveApp.Access.ANYONE_WITH_LINK;
    try { if (f.getSharingAccess() !== access) f.setSharing(access, DriveApp.Permission.VIEW); }
    catch (e) { console.error(f.getName() + ' : ' + e); }
    out.push({ id: id, title: f.getName().replace(/\.pdf$/i, ''), niveau: niveau, domaine: rubrique,
      hidden: masked, url: masked ? '' : f.getUrl(), date: f.getDateCreated().toISOString() });
  }
  const subs = folder.getFolders();
  while (subs.hasNext()) {
    const s = subs.next();
    if (s.getName().charAt(0) !== '_') scan(s, niveau, s.getName(), hidden, out);
  }
}
