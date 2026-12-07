# Portfolio — Abed Gracia

Technicien GTB depuis 2022 (BACnet, LonWorks, Honeywell) et apprenti en Master Smart & Green Building à l'ESIEE-IT.
Ce site présente mes projets, mes compétences et mon parcours.

**Site en ligne :** https://portfolio-sgb-six.vercel.app (API : https://portfolio-api-abed.vercel.app)

## Stack

- **Frontend** : React 19 + Vite, React Router (`frontend/`)
- **Backend** : Node.js + Express 5, API JSON en lecture seule (`backend/`)
- **Contenu** : fichiers `backend/data/*.json` versionnés par Git, sans base de données
- **Hébergement** : Vercel (2 projets reliés au même dépôt GitHub)

## Fonctionnalités

- 5 pages : Accueil, Projets, détail d'un projet, Compétences, À propos
- Recherche et filtre par thème combinés sur les projets
- Mode sombre mémorisé dans le navigateur
- CV téléchargeable en PDF, images optimisées (WebP, chargement différé)
- Responsive, titres et descriptions par page, navigation au clavier

## Lancer en local

Il faut Node.js 22.12 ou plus récent. Ouvrir deux terminaux :

```bash
# Terminal 1 : l'API sur http://localhost:3000
cd backend
npm install
npm run dev

# Terminal 2 : le site sur http://localhost:5173
cd frontend
npm install
npm run dev
```

## Structure

```
portfolio-sgb/
├── backend/
│   ├── data/          ← le contenu du site (profil, projets, compétences, parcours)
│   ├── lib/donnees.js ← lit les fichiers JSON
│   ├── routes/        ← routes GET /api/...
│   ├── server.js      ← point d'entrée (local + Vercel)
│   └── tests.http     ← requêtes de test
├── frontend/
│   ├── public/        ← CV PDF, images, favicon
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/     ← useApi, useTheme
│   │   └── pages/
│   └── vercel.json    ← réécriture pour React Router
└── docs/PROMPTS.md    ← prompts IA utilisés
```

## Mettre à jour le site

Modifier un fichier de `backend/data/`, puis `git add .`, `git commit -m "…"` et `git push` : Vercel redéploie tout seul.

## Auteur

Abed Gracia — Master Smart & Green Building, ESIEE-IT (2025-2027)
