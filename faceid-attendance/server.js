import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// ✅ Enregistrement d’un utilisateur
app.post("/register", async (req, res) => {
  const { name, email, password, faceDescriptor } = req.body;
  try {
    const user = await prisma.user.create({
      data: { name, email, password, faceDescriptor },
    });
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ✅ Connexion avec reconnaissance faciale
app.post("/login", async (req, res) => {
  const { faceDescriptor } = req.body;

  const euclideanDistance = (a, b) => {
    if (a.length !== b.length) return Infinity;
    return Math.sqrt(a.reduce((sum, ai, i) => sum + Math.pow(ai - b[i], 2), 0));
  };

  const threshold = 0.4; // seuil de reconnaissance

  try {
    const users = await prisma.user.findMany();
    if (users.length === 0) {
      return res.status(404).json({ message: "Aucun utilisateur enregistré" });
    }

    let bestMatch = null;
    let bestDistance = Infinity;

    for (const user of users) {
      const distance = euclideanDistance(faceDescriptor, user.faceDescriptor);
      if (distance < bestDistance && distance < threshold) {
        bestDistance = distance;
        bestMatch = user;
      }
    }

    if (bestMatch) {
      const attendance = await prisma.attendance.create({
        data: { userId: bestMatch.id },
      });
      res.json({
        message: "Connexion réussie",
        user: {
          id: bestMatch.id,
          name: bestMatch.name,
          email: bestMatch.email,
        },
        attendance,
        confidence: (1 - bestDistance).toFixed(3),
      });
    } else {
      res.status(401).json({ message: "Visage non reconnu" });
    }
  } catch (err) {
    console.error("Erreur lors de la connexion:", err);
    res.status(400).json({ error: err.message });
  }
});

// ✅ Pointage manuel
app.post("/attendance", async (req, res) => {
  const { userId } = req.body;
  try {
    const attendance = await prisma.attendance.create({
      data: { userId },
    });
    res.json(attendance);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.listen(4000, () => console.log("🚀 Server running on http://localhost:4000"));

