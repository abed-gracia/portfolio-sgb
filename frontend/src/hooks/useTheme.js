import { useEffect, useState } from "react";

// Thème au premier chargement : choix enregistré, sinon préférence du système
function themeInitial() {
  const enregistre = localStorage.getItem("theme");
  if (enregistre) return enregistre;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "sombre" : "clair";
}

export default function useTheme() {
  const [theme, setTheme] = useState(themeInitial);

  // À chaque changement : on l'applique sur <html> et on le mémorise
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const basculer = () => setTheme(theme === "sombre" ? "clair" : "sombre");
  return { theme, basculer };
}
