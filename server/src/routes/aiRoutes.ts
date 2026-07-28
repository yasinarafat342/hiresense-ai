import express from "express";
import { coverLetter, recommendations, chat } from "../controllers/aiController";
import { protect } from "../middleware/auth";

const router = express.Router();

router.post("/cover-letter", protect, coverLetter);
router.get("/recommendations", protect, recommendations);
router.post("/chat", protect, chat);

export default router;
