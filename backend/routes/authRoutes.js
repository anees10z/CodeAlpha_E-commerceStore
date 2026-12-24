
import express from "express";
import rateLimit from "express-rate-limit";

import {
  registerUser,
  loginUser,
  getCurrentUser,
} from "../controllers/authController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

const authAttemptLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  skipSuccessfulRequests: true,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message:
      "Too many unsuccessful authentication attempts. Please try again after 15 minutes.",
  },
});

router.post("/register", authAttemptLimiter, registerUser);
router.post("/login", authAttemptLimiter, loginUser);
router.get("/me", protect, getCurrentUser);

export default router;
