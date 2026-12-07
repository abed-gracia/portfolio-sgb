// Bouton clair / sombre : affiche l'icône du thème vers lequel on va basculer
export default function BoutonTheme({ theme, onBasculer }) {
  const sombre = theme === "sombre";
  return (
    <button
      type="button"
      className="bouton-theme"
      onClick={onBasculer}
      aria-label={sombre ? "Passer en thème clair" : "Passer en thème sombre"}
      title={sombre ? "Thème clair" : "Thème sombre"}
    >
      <span aria-hidden="true">{sombre ? "☀" : "☾"}</span>
    </button>
  );
}
