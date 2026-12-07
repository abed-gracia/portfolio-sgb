# À lire en premier : mettre ton portfolio en ligne

Tout le code est prêt et testé. Il te reste 4 étapes : compléter tes infos, l'envoyer sur GitHub, le déployer sur Vercel, vérifier.
Compte environ 45 minutes la première fois.

---

## Étape 1 — Compléter tes informations (10 min)

Ouvre les fichiers avec le Bloc-notes, ou mieux avec **VS Code** (gratuit). Ne touche qu'au texte entre guillemets.

| Fichier | À faire |
|---|---|
| `backend/data/profil.json` | Remplir `email`, `linkedin` et `github` (laisser `""` si tu ne veux pas l'afficher). Vérifier les langues. |
| `backend/data/parcours.json` | Mettre le nom de tes employeurs dans `lieu` (laissé vide pour l'instant) et le nom exact de ta licence pro. |
| `backend/data/competences.json` | Ajuster les niveaux : 1 = notions, 2 = autonome, 3 = avancé. |
| `frontend/public/cv-abed-gracia.pdf` | Remplacer par ton vrai CV, **avec exactement le même nom de fichier**. Pas d'adresse ni de téléphone : le site est public. |

> Règles JSON : guillemets doubles `"…"`, une virgule entre deux éléments, **pas de virgule après le dernier**. Une virgule en trop et l'API ne démarre plus.

Les noms de clients (sites, donneurs d'ordre) ne sont volontairement pas cités : vérifie avec ton entreprise avant d'en ajouter.

---

## Étape 2 (facultative) — Voir le site sur ton PC

1. Installer **Node.js** (version LTS) depuis nodejs.org.
2. Ouvrir un terminal dans le dossier `backend`, puis taper :
   ```
   npm install
   npm run dev
   ```
3. Ouvrir un **deuxième** terminal dans le dossier `frontend`, puis taper :
   ```
   npm install
   npm run dev
   ```
4. Ouvrir http://localhost:5173 dans le navigateur.

Sous Windows : dans l'Explorateur, ouvre le dossier, clique dans la barre d'adresse, tape `cmd` puis Entrée : un terminal s'ouvre directement dans ce dossier.

---

## Étape 3 — Envoyer le projet sur GitHub (10 min)

Le plus simple sans ligne de commande : **GitHub Desktop** (desktop.github.com).

1. Créer un compte sur github.com avec une adresse que tu garderas après l'école.
2. Installer GitHub Desktop et te connecter avec ce compte.
3. Menu **File › Add local repository…** › choisir le dossier `portfolio-sgb`.
   GitHub Desktop propose « create a repository » : cliquer dessus, garder le nom `portfolio-sgb`, puis **Create repository**.
4. En bas à gauche, résumé du commit : `Portfolio complet` › **Commit to main**.
5. En haut : **Publish repository**. **Décocher** « Keep this code private » (le dépôt doit être public) › Publish.

Ensuite, à chaque modification : écrire un résumé › **Commit to main** › **Push origin**.

> Pour la note « Code & Git » (commits réguliers, branche, pull request) : fais tes modifications de l'étape 1 sur une branche.
> Dans GitHub Desktop : **Current branch › New branch** `contenu-perso`, un commit par fichier modifié, **Publish branch**, puis **Create Pull Request** et **Merge** sur github.com.

---

## Étape 4 — Déployer sur Vercel (15 min)

Suis le guide PDF de la séance 6 : le projet respecte exactement ce qu'il demande. En résumé :

**A. Le backend (l'API)**
1. vercel.com › Sign Up › offre **Hobby** › **Continue with GitHub**.
2. **Add New… › Project** › `portfolio-sgb` › **Import**.
3. Project Name : `portfolio-api-abed`.
4. **Root Directory › Edit › `backend`** › Continue. C'est l'étape la plus importante.
5. **Deploy**. Vérifier que `https://portfolio-api-abed.vercel.app/api/projets` affiche tes projets.

**B. Le frontend (le site)**
1. **Add New… › Project** › de nouveau `portfolio-sgb` › Import.
2. Project Name : `portfolio-abed` (c'est l'adresse de ton site).
3. **Root Directory › `frontend`**.
4. Environment Variables : `VITE_API_URL` = l'adresse de l'API de l'étape A, **sans `/` à la fin**.
5. **Deploy**, puis **Visit**.

**C. Relier les deux**
1. Projet **backend** › Settings › Environment Variables : `FRONTEND_URL` = l'adresse du site, sans `/` à la fin › Save.
2. **Deployments** › menu `…` du dernier déploiement › **Redeploy**.

> Si Vercel ajoute un suffixe parce que le nom est pris, utilise toujours l'adresse exacte affichée par Vercel.

---

## Étape 5 — Vérifier (5 min)

Ouvre ton site dans une fenêtre de navigation privée, avec la console ouverte (F12) :

- [ ] L'accueil s'affiche et « Télécharger mon CV » télécharge bien le PDF
- [ ] Page Projets : images, filtre par thème et recherche fonctionnent
- [ ] Un clic sur un projet ouvre sa page ; **F5** sur cette page ne donne pas d'erreur 404
- [ ] Le mode sombre reste actif après rechargement
- [ ] Sur téléphone, tout est lisible
- [ ] Aucune erreur rouge dans la console (surtout pas « CORS »)
- [ ] Mettre l'adresse du site dans `README.md`, puis commit et push

Enfin, envoie à l'enseignant : l'adresse du site, l'adresse de l'API et le lien du dépôt GitHub.

---

## En cas de problème

| Ce que tu vois | Solution |
|---|---|
| « Failed to fetch » ou erreur CORS | `FRONTEND_URL` absente ou avec un `/` final dans le backend, puis Redeploy |
| Le site affiche « Réponse inattendue de l'API » | `VITE_API_URL` absente ou fausse dans le frontend, puis Redeploy |
| L'API répond 404 partout | Root Directory du backend pas réglé sur `backend` |
| L'API ne démarre plus après une modification | Erreur dans un fichier JSON (virgule, guillemet) |
| Mes changements n'apparaissent pas | Pas de push, ou build en échec : onglet Deployments |
