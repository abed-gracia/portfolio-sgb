import useApi from "../hooks/useApi.js";
import CompetenceGroupe, { LIBELLES } from "../components/CompetenceGroupe.jsx";
import Etat from "../components/Etat.jsx";

export default function Competences() {
  const { data: competences, loading, error } = useApi("/api/competences");

  if (!competences) return <Etat loading={loading} error={error} />;

  return (
    <section>
      <title>Compétences — Abed Gracia</title>
      <meta
        name="description"
        content="Compétences d'Abed Gracia : BACnet, LonWorks, Honeywell CARE, décret BACS, confort d'été, gestion de projet."
      />
      <h1 className="section-title">Compétences</h1>

      {/* Légende des niveaux, construite à partir des libellés */}
      <ul className="legende" aria-label="Légende des niveaux">
        {[1, 2, 3].map((niveau) => (
          <li key={niveau}>
            <span className="niveau" aria-hidden="true">
              {[1, 2, 3].map((n) => (
                <i key={n} className={n <= niveau ? "on" : ""} />
              ))}
            </span>
            {LIBELLES[niveau]}
          </li>
        ))}
      </ul>

      <div className="grid grid-competences">
        {competences.map((g) => (
          <CompetenceGroupe key={g.groupe} groupe={g.groupe} items={g.items} />
        ))}
      </div>
    </section>
  );
}
