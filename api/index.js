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

// 5. Récupérer la liste des carriers
app.get("/api/carriers", (req, res) => {
  // Données fictives temporaires
  const carriers = [
    { id: 1, name: "Maersk Line" },
    { id: 2, name: "CMA CGM" },
    { id: 3, name: "Hapag-Lloyd" },
  ];

  // Envoyer la liste au format JSON
  res.json(carriers);
});

// Route permettant de récupérer les auteurs
app.get("/api/authors", (req, res) => {
  // Données fictives temporaires
  const authors = [
    { id: 1, fullName: "Jean Dupont" },
    { id: 2, fullName: "Marie Martin" },
    { id: 3, fullName: "Paul Bernard" },
  ];

  // Envoyer les auteurs au format JSON
  res.json(authors);
});

// 6. Récupérer la liste des feedbacks
app.get("/api/feedbacks", (req, res) => {
  // Données fictives temporaires
  const feedbacks = [
    {
      id: 1,
      carrierId: 1,
      authorId: 2,
      mbrPeriod: "2026-09",
      category: "Communication",
      description: "Plusieurs relances nécessaires.",
      createdAt: "2026-09-18T10:25:00Z",
    },
    {
      id: 2,
      carrierId: 2,
      authorId: 1,
      mbrPeriod: "2026-09",
      category: "Ponctualité",
      description: "Retard dans la transmission des informations.",
      createdAt: "2026-09-20T09:30:00Z",
    },
  ];

  // Récupérer les paramètres présents dans l'URL
  const { mbrPeriod, carrierId, category } = req.query;

  // Filtrer les feedbacks
  const filteredFeedbacks = feedbacks.filter((feedback) => {
    // Vérifier la période MBR
    const matchesPeriod = !mbrPeriod || feedback.mbrPeriod === mbrPeriod;

    // Vérifier le carrier
    const matchesCarrier =
      !carrierId || feedback.carrierId === Number(carrierId);

    // Vérifier la catégorie
    const matchesCategory = !category || feedback.category === category;

    // Le feedback doit respecter les trois conditions
    return matchesPeriod && matchesCarrier && matchesCategory;
  });

  // Envoyer les résultats au format JSON
  res.json(filteredFeedbacks);
});
// 6. Démarrer le serveur
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
