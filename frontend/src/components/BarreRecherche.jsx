// Champ de recherche « contrôlé » : sa valeur vient du state du parent
export default function BarreRecherche({ valeur, onChange }) {
  return (
    <div className="recherche">
      <label htmlFor="recherche">Rechercher un projet</label>
      <input
        id="recherche"
        type="search"
        placeholder="ex. BACnet, CTA, pitch…"
        value={valeur}
        onChange={(e) => onChange(e.target.value)}
        autoComplete="off"
      />
    </div>
  );
}
