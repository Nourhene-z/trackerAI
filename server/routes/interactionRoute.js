import express from "express";
import {
  createInteraction,
  getInteractions,
  getClicksPerDay,
  getInteractionsByUserId,
  getUserInteractionsStats,
  getInteractionsPerDayByUser,
  getInteractionsCountByTypeByUser,
  getAllDatesFromCreatedAt,
} from "../controller/interactionController.js";

const router = express.Router();

// Ordre corrigé
router.get("/user/:id/types", getInteractionsCountByTypeByUser);
router.get("/user/:id/per-day", getInteractionsPerDayByUser);
router.get("/user/:id", getInteractionsByUserId);

router.get("/interactions-per-created-date", getAllDatesFromCreatedAt);


router.post("/", createInteraction);
router.get("/", getInteractions);
router.get("/stats/clicks-per-day", getClicksPerDay);
router.get("/stats/user-interactions", getUserInteractionsStats);

router.get("/test", (req, res) => {
  res.json({ message: "Interaction route test OK" });
});

export default router;
