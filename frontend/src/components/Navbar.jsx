import { Link, NavLink } from "react-router";
import BoutonTheme from "./BoutonTheme.jsx";

// Les pages du menu : modifier ce tableau pour ajouter une page
const LIENS = [
  { vers: "/", texte: "Accueil" },
  { vers: "/projets", texte: "Projets" },
  { vers: "/competences", texte: "Compétences" },
  { vers: "/a-propos", texte: "À propos" },
];

export default function Navbar({ nom, theme, onBasculerTheme }) {
  // "Abed Gracia" -> "AG"
  const initiales = nom
    .split(" ")
    .map((mot) => mot[0])
    .join("");

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="marque">
          <span className="marque-badge" aria-hidden="true">{initiales}</span>
          <span>{nom}</span>
        </Link>

        <nav aria-label="Navigation principale">
          <ul className="nav-liens">
            {LIENS.map(({ vers, texte }) => (
              <li key={vers}>
                {/* end : "Accueil" n'est actif que sur "/" exactement */}
                <NavLink to={vers} end={vers === "/"}>
                  {texte}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <BoutonTheme theme={theme} onBasculer={onBasculerTheme} />
      </div>
    </header>
  );
}
