// Boutons de filtre par thème. onChange reçoit le tag cliqué.
export default function FiltreTags({ tags, actif, onChange }) {
  return (
    <div className="filtres" role="group" aria-label="Filtrer par thème">
      {["Tous", ...tags].map((tag) => (
        <button
          key={tag}
          type="button"
          className={tag === actif ? "filtre actif" : "filtre"}
          aria-pressed={tag === actif}
          onClick={() => onChange(tag)}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}
