import { Link } from "react-router";

// Bandeau d'accueil : nom, titre, accroche, boutons et encadré « En bref »
export default function Hero({ profil }) {
  const { nom, titre, accroche, disponibilite, cv, chiffres } = profil;

  return (
    <section className="hero">
      <div className="hero-texte">
        <p className="surtitre">{disponibilite}</p>
        <h1>{nom}</h1>
        <p className="hero-titre">{titre}</p>
        <p className="hero-accroche">{accroche}</p>
        <div className="boutons">
          <Link to="/projets" className="btn">
            Voir mes projets
          </Link>
          {cv && (
            <a className="btn btn-ghost" href={cv} download>
              Télécharger mon CV (PDF)
            </a>
          )}
        </div>
      </div>

      {chiffres?.length > 0 && (
        <aside className="panneau" aria-label="En bref">
          <p className="panneau-titre">
            <span className="voyant" aria-hidden="true" /> En bref
          </p>
          <dl>
            {chiffres.map(({ valeur, libelle }) => (
              <div className="panneau-ligne" key={libelle}>
                <dt>{libelle}</dt>
                <dd>{valeur}</dd>
              </div>
            ))}
          </dl>
        </aside>
      )}
    </section>
  );
}
