import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router";
import useApi from "./hooks/useApi.js";
import useTheme from "./hooks/useTheme.js";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Etat from "./components/Etat.jsx";
import Accueil from "./pages/Accueil.jsx";
import Projets from "./pages/Projets.jsx";
import ProjetDetail from "./pages/ProjetDetail.jsx";
import Competences from "./pages/Competences.jsx";
import APropos from "./pages/APropos.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  const { data: profil, loading, error } = useApi("/api/profil");
  const { theme, basculer } = useTheme();
  const { pathname } = useLocation();

  // À chaque changement de page, on remonte en haut
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Tant que le profil n'est pas chargé : « Chargement… » ou l'erreur
  if (!profil) {
    return (
      <main className="container page">
        <Etat loading={loading} error={error} />
      </main>
    );
  }

  return (
    <>
      <a href="#contenu" className="lien-evitement">
        Aller au contenu
      </a>
      <Navbar nom={profil.nom} theme={theme} onBasculerTheme={basculer} />
      <main id="contenu" className="container page">
        <Routes>
          <Route path="/" element={<Accueil profil={profil} />} />
          <Route path="/projets" element={<Projets />} />
          <Route path="/projets/:slug" element={<ProjetDetail />} />
          <Route path="/competences" element={<Competences />} />
          <Route path="/a-propos" element={<APropos profil={profil} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer profil={profil} />
    </>
  );
}
