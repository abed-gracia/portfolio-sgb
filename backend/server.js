// Point d'entrée de l'API du portfolio
import express from "express";
import cors from "cors";
import contenu from "./routes/contenu.js";

const app = express();
const PORT = process.env.PORT ?? 3000;

// CORS : autorise le site React (autre adresse) à appeler l'API.
// FRONTEND_URL = adresse(s) du site, séparées par des virgules (défini sur Vercel).
// Sans FRONTEND_URL (en local), tout est autorisé.
app.use(cors({ origin: process.env.FRONTEND_URL?.split(",") ?? "*" }));

// Page d'accueil de l'API : sert à vérifier qu'elle tourne
app.get("/", (req, res) => {
  res.json({ message: "API Portfolio SGB opérationnelle" });
});

// Toutes les routes de contenu commencent par /api
app.use("/api", contenu);

// Route inconnue -> 404 en JSON
app.use((req, res) => res.status(404).json({ erreur: "Route inconnue" }));

// En local : on démarre le serveur sur le port 3000.
// Sur Vercel : la variable VERCEL existe, Vercel utilise l'app exportée.
if (!process.env.VERCEL) {
  app.listen(PORT, () => console.log(`API sur http://localhost:${PORT}`));
}

export default app;
