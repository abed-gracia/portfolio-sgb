// Frise du parcours : formations et expériences, de la plus récente à la plus ancienne
export default function Timeline({ etapes }) {
  return (
    <ol className="timeline">
      {etapes.map(({ periode, type, titre, lieu, description }) => (
        <li key={`${periode}-${titre}`} className={`etape etape-${type}`}>
          <p className="etape-meta">
            <span className="etape-periode">{periode}</span>
            <span className="etape-type">
              {type === "formation" ? "Formation" : "Expérience"}
            </span>
          </p>
          <h3>{titre}</h3>
          {lieu && <p className="etape-lieu">{lieu}</p>}
          {description && <p>{description}</p>}
        </li>
      ))}
    </ol>
  );
}
