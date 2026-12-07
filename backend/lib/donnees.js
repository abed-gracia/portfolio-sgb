// Lit les fichiers JSON du dossier data/ une seule fois, au démarrage.
// Pour modifier le contenu du site : on modifie ces fichiers JSON, pas le code.
import { readFileSync } from "node:fs";

function lireJson(url) {
  return JSON.parse(readFileSync(url, "utf8"));
}

// new URL(..., import.meta.url) : chemin relatif à CE fichier,
// quel que soit le dossier d'où on lance node (et Vercel inclut ces fichiers).
export const profil = lireJson(new URL("../data/profil.json", import.meta.url));
export const projets = lireJson(new URL("../data/projets.json", import.meta.url));
export const competences = lireJson(new URL("../data/competences.json", import.meta.url));
export const parcours = lireJson(new URL("../data/parcours.json", import.meta.url));
