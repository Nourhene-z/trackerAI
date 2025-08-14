import express from "express";
import {
  createScreenshot,
  getScreenshots,
  getScreenshotsByUserId,
} from "../controller/screenshotController.js";

const router = express.Router();

router.post("/", createScreenshot);
router.get("/", getScreenshots);
router.get("/user/:id", getScreenshotsByUserId);

export default router;
