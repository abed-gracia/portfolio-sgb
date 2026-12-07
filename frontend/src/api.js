// En local : chaîne vide -> le proxy Vite envoie /api vers localhost:3000.
// Sur Vercel : VITE_API_URL = l'adresse de votre backend (sans / à la fin).
const API_URL = import.meta.env.VITE_API_URL ?? "";

// Appelle l'API et renvoie les données JSON, ou lance une erreur lisible
export async function api(chemin) {
  const reponse = await fetch(API_URL + chemin);
  // Si la réponse n'est pas du JSON (page HTML, serveur arrêté…), on obtient null
  const donnees = await reponse.json().catch(() => null);

  if (donnees === null) {
    throw new Error("Réponse inattendue de l'API : vérifiez qu'elle tourne (et VITE_API_URL en ligne).");
  }
  if (!reponse.ok) {
    throw new Error(donnees.erreur ?? `Erreur ${reponse.status}`);
  }
  return donnees;
}
