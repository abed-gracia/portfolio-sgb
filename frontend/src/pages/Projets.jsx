import { useState } from "react";
import useApi from "../hooks/useApi.js";
import ProjetCard from "../components/ProjetCard.jsx";
import FiltreTags from "../components/FiltreTags.jsx";
import BarreRecherche from "../components/BarreRecherche.jsx";
import Etat from "../components/Etat.jsx";

// Texte d'un projet dans lequel on cherche, en minuscules
const texteDe = (p) =>
  [p.titre, p.resume, ...p.tags, ...p.technos].join(" ").toLowerCase();

export default function Projets() {
  const { data: projets, loading, error } = useApi("/api/projets");
  const [tagActif, setTagActif] = useState("Tous");
  const [recherche, setRecherche] = useState("");

  if (!projets) return <Etat loading={loading} error={error} />;

  // Tous les tags, sans doublons, triés
  const tags = [...new Set(projets.flatMap((p) => p.tags))].sort();

  // Les deux filtres s'appliquent l'un après l'autre
  const mot = recherche.trim().toLowerCase();
  const visibles = projets
    .filter((p) => tagActif === "Tous" || p.tags.includes(tagActif))
    .filter((p) => texteDe(p).includes(mot));

  return (
    <section>
      <title>Projets — Abed Gracia</title>
      <meta
        name="description"
        content="Projets Smart & Green Building d'Abed Gracia : GTB, énergie, confort d'été, pilotage à distance."
      />
      <h1 className="section-title">Projets</h1>
      <p className="intro">
        Projets d'école et missions en entreprise, autour de la GTB et de l'énergie.
      </p>

      <div className="outils">
        <BarreRecherche valeur={recherche} onChange={setRecherche} />
        <FiltreTags tags={tags} actif={tagActif} onChange={setTagActif} />
      </div>

      <p className="compteur" aria-live="polite">
        {visibles.length} projet{visibles.length > 1 ? "s" : ""}
      </p>

      {visibles.length === 0 && (
        <p className="vide">Aucun projet ne correspond à cette recherche.</p>
      )}

      <h2 className="sr-only">Liste des projets</h2>
      <div className="grid">
        {visibles.map((p) => (
          <ProjetCard key={p.slug} projet={p} />
        ))}
      </div>
    </section>
  );
}
