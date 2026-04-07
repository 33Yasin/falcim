import express from "express";
import {
  getFortuneReading,
  getReadingHistory,
} from "../controllers/readingController.js";

const router = express.Router();

// POST isteği ile fal yorumu alacağız
router.post("/read-coffee", getFortuneReading);
router.get("/history", getReadingHistory);

export default router;
