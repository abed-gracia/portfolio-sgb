# Mes prompts IA

Méthode RCTCF : **R**ôle, **C**ontexte, **T**âche, **C**ontraintes, **F**ormat.
Le prompt P0 se colle au début de chaque nouvelle conversation : l'IA ne se souvient pas d'une conversation à l'autre.

> Règles : jamais de mot de passe ni de donnée personnelle sensible dans un prompt ; une seule chose à la fois ; je teste et je comprends avant de committer.

## P0 — Contexte du projet

```
Tu es un développeur full-stack expérimenté et un formateur bienveillant.
Je suis Abed, technicien GTB (BACnet, LonWorks, Honeywell CARE) en M2
« Manager en ingénierie informatique — Smart & Green Building » à l'ESIEE-IT,
et je débute en développement web.

Projet : mon portfolio personnel, que je garderai après mes études.
Stack imposée :
- frontend/ : React 19 + Vite, React Router (package "react-router")
- backend/  : Node.js 22 + Express 5, ES modules ("type": "module")
- contenu : backend/data/*.json (pas de base de données)
- GitHub + déploiement Vercel (2 projets : frontend et backend)

Règles pour tes réponses :
- code simple, commenté en français, noms de variables en français
- donne le chemin du fichier et le fichier complet
- explique en 3 à 5 phrases ce que fait le code
- propose la solution la plus simple pour un débutant
```

## P3 — Faire expliquer un fichier

```
[P0]
Voici le fichier frontend/src/hooks/useApi.js : [coller le fichier]
Explique-le ligne par ligne, comme à un débutant.
Puis pose-moi 3 questions pour vérifier que j'ai compris.
```

## P4 — Transformer mon CV en JSON

```
[P0]
Voici le texte de mon CV : [coller, sans adresse ni téléphone]
Transforme-le en objets pour backend/data/parcours.json, au format :
{ "periode": "2023 – 2024", "type": "experience", "titre": "…", "lieu": "…", "description": "…" }
Du plus récent au plus ancien. Guillemets doubles, pas de virgule finale.
```

## P5 — Débogage (le plus utile)

```
[P0]
J'ai une erreur.
1. Ce que je fais : …
2. Ce que j'attends : …
3. Ce qui se passe : …
4. Message exact (terminal ou console F12) : …
5. Fichier concerné : [coller]
Explique la cause avant de proposer la correction, et ne change que le nécessaire.
```

## P8 — Ajouter un projet

```
[P0]
Voici un objet de mon fichier backend/data/projets.json : [coller pilotis]
Rédige un nouvel objet au même format pour ce projet : [décrire le projet].
Champs obligatoires : slug, titre, resume, annee, tags, technos, image, imageAlt,
cadre, role, contexte, realisations (4 points), resultat (chiffré si possible).
```

## P12 — Erreur de déploiement

```
[P0]
Mon site déployé sur Vercel n'affiche pas les projets.
Erreur de la console : [coller]. En local tout marche.
Donne les 3 causes les plus probables et comment vérifier chacune.
```

## P13 — Revue qualité

```
[P0]
Fais une revue de ce composant : lisibilité, accessibilité (labels, contrastes,
clavier), responsive, bonnes pratiques React. Classe par priorité. [coller]
```

## P14 — README

```
[P0]
Rédige le README de mon dépôt pour un recruteur : présentation en 2 phrases,
lien du site, stack, fonctionnalités, lancer en local, structure, auteur.
```

## Mes prompts à moi

*Ajouter ici les prompts qui ont bien marché, avec la date et ce qu'ils ont produit.*
