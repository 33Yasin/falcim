import express from "express";
import multer from "multer";
import {
  getFortuneReading,
  getReadingHistory,
  deleteReading,
} from "../controllers/readingController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

const upload = multer({ storage: multer.memoryStorage() });

router.post(
  "/read-coffee",
  verifyToken,
  upload.single("image"),
  getFortuneReading,
);
router.get("/history", verifyToken, getReadingHistory);
router.delete("/history/:id", verifyToken, deleteReading);

export default router;
