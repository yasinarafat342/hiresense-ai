import express from "express";
import {
  getJobs,
  getJobById,
  createJob,
  getMyJobs,
  deleteJob,
} from "../controllers/jobController";
import { protect } from "../middleware/auth";

const router = express.Router();

router.get("/", getJobs);
router.get("/mine", protect, getMyJobs);
router.get("/:id", getJobById);
router.post("/", protect, createJob);
router.delete("/:id", protect, deleteJob);

export default router;
