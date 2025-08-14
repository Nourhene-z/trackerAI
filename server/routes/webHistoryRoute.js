import express from "express";
import {
  createWebHistory,
  getWebHistories,
  getWebHistoryByUserId,
  getMostVisitedByUser,
  getMostVisitedGlobal,
} from "../controller/webHistoryController.js";

const router = express.Router();

router.post("/", createWebHistory);
router.get("/", getWebHistories);
router.get("/user/:id", getWebHistoryByUserId);
router.get("/most-visited/:id", getMostVisitedByUser);
router.get("/most-visited", getMostVisitedGlobal);

export default router;
