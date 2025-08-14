import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import cors from "cors";
import fetch from "node-fetch";

import route from "./routes/userRoute.js";
import interactionRoutes from "./routes/interactionRoute.js";
import screenshotRoutes from "./routes/screenshotRoute.js";
import webHistoryRoutes from "./routes/webHistoryRoute.js";
import sessionRoutes from "./routes/sessionRoute.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGOURL = process.env.MONGO_URL;

// localhost 5173 ||ongod port 5000 ///cors //h
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.get("/api/drive-image/:id", async (req, res) => {
  const fileId = req.params.id;
  if (!fileId) return res.status(400).send("ID manquant");

  const driveUrl = `https://drive.google.com/uc?export=view&id=${fileId}`;

  try {
    const response = await fetch(driveUrl);
    if (!response.ok) {
      return res.status(response.status).send("Erreur récupération fichier");
    }

    res.setHeader("Content-Type", response.headers.get("content-type"));
    response.body.pipe(res);
  } catch (err) {
    console.error(err);
    res.status(500).send("Erreur serveur");
  }
});

app.use(bodyParser.json());

app.use("/api", route);
app.use("/api/interactions", interactionRoutes);
app.use("/api/screenshots", screenshotRoutes);
app.use("/api/history", webHistoryRoutes);
app.use("/api/session", sessionRoutes);

mongoose
  .connect(MONGOURL)
  .then(() => {
    console.log(" DB connected successfully");
    app.listen(PORT, () => {
      console.log(` Server is running on port: ${PORT}`);
    });
  })
  .catch((error) => {
    console.error(" DB connection error:", error);
  });
  
