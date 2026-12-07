import useApi from "../hooks/useApi.js";
import Timeline from "../components/Timeline.jsx";
import Etat from "../components/Etat.jsx";

export default function APropos({ profil }) {
  const parcours = useApi("/api/parcours");
  const initiales = profil.nom
    .split(" ")
    .map((m) => m[0])
    .join(""); // "AG"

  return (
    <section className="apropos">
      <title>À propos — Abed Gracia</title>
      <meta
        name="description"
        content="Parcours d'Abed Gracia : technicien GTB depuis 2022, en Master Smart & Green Building à l'ESIEE-IT."
      />

      <div className="apropos-entete">
        <div className="avatar" aria-hidden="true">
          {initiales}
        </div>
        <div>
          <h1 className="section-title">À propos</h1>
          <p className="intro">
            {profil.titre} · {profil.localisation}
          </p>
        </div>
      </div>

      <div className="apropos-grille">
        <div className="apropos-texte">
          {profil.apropos?.map((texte) => (
            <p key={texte}>{texte}</p>
          ))}
          {profil.cv && (
            <a className="btn" href={profil.cv} download>
              Télécharger mon CV (PDF)
            </a>
          )}
        </div>

        <aside className="apropos-cote">
          <div className="card">
            <h2>Langues</h2>
            <ul className="liste-simple">
              {profil.langues?.map((l) => (
                <li key={l.langue}>
                  <strong>{l.langue}</strong> : {l.niveau}
                </li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h2>Centres d'intérêt</h2>
            <ul className="tags">
              {profil.interets?.map((i) => (
                <li key={i} className="tag">
                  {i}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <h2 className="section-title">Parcours</h2>
      {parcours.data ? (
        <Timeline etapes={parcours.data} />
      ) : (
        <Etat loading={parcours.loading} error={parcours.error} />
      )}
    </section>
  );
}
