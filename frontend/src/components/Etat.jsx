// Affiche « Chargement… » ou le message d'erreur pendant un appel à l'API
export default function Etat({ loading, error }) {
  if (error) {
    return (
      <p className="etat etat-erreur" role="alert">
        ⚠️ {error}
      </p>
    );
  }
  if (loading) {
    return (
      <p className="etat" role="status">
        Chargement…
      </p>
    );
  }
  return null;
}
