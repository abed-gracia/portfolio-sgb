// niveau : 1 = notions, 2 = autonome, 3 = avancé
export const LIBELLES = ["", "Notions", "Autonome", "Avancé"];

export default function CompetenceGroupe({ groupe, items }) {
  return (
    <div className="card competence-groupe">
      <h2>{groupe}</h2>
      <ul className="skills">
        {items.map(({ nom, niveau }) => (
          <li key={nom}>
            <span>{nom}</span>
            <span className="niveau" title={LIBELLES[niveau]}>
              {[1, 2, 3].map((n) => (
                <i key={n} className={n <= niveau ? "on" : ""} />
              ))}
              {/* texte lu par les lecteurs d'écran à la place des barres */}
              <span className="sr-only">{LIBELLES[niveau]}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
