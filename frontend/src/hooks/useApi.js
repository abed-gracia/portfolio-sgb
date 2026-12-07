import { useEffect, useState } from "react";
import { api } from "../api.js";

// Charge des données depuis l'API et gère les 3 états : loading, error, data
export default function useApi(chemin) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let annule = false; // devient true si le composant est démonté
    setLoading(true);
    setError(null);
    api(chemin)
      .then((d) => !annule && setData(d))
      .catch((e) => !annule && setError(e.message))
      .finally(() => !annule && setLoading(false));
    return () => {
      annule = true;
    };
  }, [chemin]); // relancé si le chemin change (page détail)

  return { data, loading, error };
}
