import express from "express";
import { applyToJob, getMyApplications } from "../controllers/applicationController";
import { protect } from "../middleware/auth";

const router = express.Router();

router.post("/", protect, applyToJob);
router.get("/mine", protect, getMyApplications);

export default router;
