import express from "express";
import { registerUser, loginUser, googleLogin, getMe, updateMe } from "../controllers/authController";
import { protect } from "../middleware/auth";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/google", googleLogin);
router.get("/me", protect, getMe);
router.put("/me", protect, updateMe);

export default router;
