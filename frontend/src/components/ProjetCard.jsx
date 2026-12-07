import { Link } from "react-router";

// Carte d'un projet. Toute la carte est cliquable grâce au lien du titre.
export default function ProjetCard({ projet }) {
  const { slug, titre, resume, tags, annee, technos, image, imageAlt } = projet;

  return (
    <article className="card projet-card">
      {image && (
        <img
          className="projet-image"
          src={image} // chemin lu dans le JSON
          alt={imageAlt ?? ""} // description (accessibilité)
          width="800"
          height="450"
          loading="lazy" // chargée seulement si visible
        />
      )}
      <div className="projet-corps">
        <div className="projet-head">
          <h3>
            <Link to={`/projets/${slug}`} className="lien-carte">
              {titre}
            </Link>
          </h3>
          <span className="annee">{annee}</span>
        </div>
        <p>{resume}</p>
        <ul className="tags" aria-label="Thèmes">
          {tags.map((tag) => (
            <li key={tag} className="tag">
              {tag}
            </li>
          ))}
        </ul>
        <p className="technos">{technos.join(" · ")}</p>
      </div>
    </article>
  );
}
