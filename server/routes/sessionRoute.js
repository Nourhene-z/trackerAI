import express from "express";
import { createSession, getSessions } from "../controller/sessionController.js";

const router = express.Router();

router.post("/", createSession);
router.get("/", getSessions);

export default router;
