// 1. Importer Express
import "dotenv/config";
import express from "express";

// 2. Créer notre application Express
const app = express();

// 3. Définir le port
const PORT = process.env.PORT || 3000;

// 4. Créer une première route
app.get("/", (req, res) => {
  res.send("Bienvenue sur l'API Carrier Feedback !");
});

// 5. Démarrer le serveur
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
