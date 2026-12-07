import { Link } from "react-router";

export default function NotFound() {
  return (
    <section className="notfound">
      <title>Page introuvable — Abed Gracia</title>
      <p className="code-404" aria-hidden="true">404</p>
      <h1>Cette page n'existe pas</h1>
      <p>Le lien est peut-être incorrect, ou la page a été déplacée.</p>
      <Link to="/" className="btn">
        Retour à l'accueil
      </Link>
    </section>
  );
}
