import { Link, useParams } from "react-router";
import useApi from "../hooks/useApi.js";
import Etat from "../components/Etat.jsx";

export default function ProjetDetail() {
  const { slug } = useParams(); // /projets/pilotis -> "pilotis"
  const { data: projet, loading, error } = useApi(`/api/projets/${slug}`);

  if (!projet) {
    return (
      <div className="detail">
        <Link to="/projets" className="retour">
          ← Retour aux projets
        </Link>
        <Etat loading={loading} error={error} />
      </div>
    );
  }

  return (
    <article className="detail">
      {/* React 19 : placés automatiquement dans <head> */}
      <title>{`${projet.titre} — Abed Gracia`}</title>
      <meta name="description" content={projet.resume} />

      <Link to="/projets" className="retour">
        ← Retour aux projets
      </Link>

      <p className="surtitre">
        {projet.cadre} · {projet.annee}
      </p>
      <h1>{projet.titre}</h1>
      <p className="detail-resume">{projet.resume}</p>

      <ul className="tags" aria-label="Thèmes">
        {projet.tags.map((tag) => (
          <li key={tag} className="tag">
            {tag}
          </li>
        ))}
      </ul>

      {projet.image && (
        <img
          className="detail-image"
          src={projet.image}
          alt={projet.imageAlt ?? ""}
          width="1200"
          height="675"
        />
      )}

      <div className="detail-grille">
        <div className="detail-texte">
          <h2>Contexte</h2>
          <p>{projet.contexte}</p>

          <h2>Ce que j'ai réalisé</h2>
          <ul className="liste">
            {projet.realisations.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>

        <aside className="detail-cote">
          <div className="card resultat">
            <h2>Résultat</h2>
            <p>{projet.resultat}</p>
          </div>
          <div className="card">
            <h2>Mon rôle</h2>
            <p>{projet.role}</p>
          </div>
          <div className="card">
            <h2>Technologies</h2>
            <ul className="technos-liste">
              {projet.technos.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </article>
  );
}
