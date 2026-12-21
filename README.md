# Tahar Learning — déploiement sur Vercel

## 1. Mettre le projet en ligne
- Pousse ce dossier sur GitHub, puis sur vercel.com : **Add New → Project → Import** (framework : *Other*).
- Ou en terminal : `npm i -g vercel` puis `vercel` dans ce dossier.

## 2. Activer le stockage des fichiers
Dans le projet Vercel : **Storage → Create → Blob** → connecte-le au projet.
La variable `BLOB_READ_WRITE_TOKEN` est ajoutée automatiquement.

## 3. Mot de passe enseignant
**Settings → Environment Variables** → ajoute `ADMIN_PASSWORD` (choisis un mot de passe fort).

## 4. Redéployer
**Deployments → Redeploy**. Ensuite :
- Élèves : `https://ton-projet.vercel.app/`
- Toi : `https://ton-projet.vercel.app/admin`

Limite : 4 Mo par fichier (limite des fonctions Vercel).
