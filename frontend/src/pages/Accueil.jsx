import { Link } from "react-router";
import useApi from "../hooks/useApi.js";
import Hero from "../components/Hero.jsx";
import ProjetCard from "../components/ProjetCard.jsx";
import Etat from "../components/Etat.jsx";

export default function Accueil({ profil }) {
  const { data: projets, loading, error } = useApi("/api/projets");
  // Les 3 premiers projets du JSON = les plus récents
  const recents = projets?.slice(0, 3) ?? [];

  return (
    <>
      <title>{`${profil.nom} — Portfolio GTB · Smart & Green Building`}</title>
      <Hero profil={profil} />

      <section aria-labelledby="titre-recents">
        <div className="section-head">
          <h2 id="titre-recents" className="section-title">
            Projets récents
          </h2>
          <Link to="/projets" className="lien-fleche">
            Tous les projets <span aria-hidden="true">→</span>
          </Link>
        </div>
        {!projets && <Etat loading={loading} error={error} />}
        <div className="grid">
          {recents.map((p) => (
            <ProjetCard key={p.slug} projet={p} />
          ))}
        </div>
      </section>

      <section className="bandeau" aria-labelledby="titre-bandeau">
        <div>
          <h2 id="titre-bandeau">Du terrain GTB au pilotage énergétique</h2>
          <p>
            Formations, postes et alternance : tout mon parcours est sur la page À propos.
          </p>
        </div>
        <Link to="/a-propos" className="btn">
          Mon parcours
        </Link>
      </section>
    </>
  );
}
