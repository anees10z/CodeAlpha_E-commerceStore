
import express from "express";
import protect from "../middleware/authMiddleware.js";
import { checkout } from "../controllers/orderController.js";

const router = express.Router();

router.use(protect);

router.post("/checkout", checkout);

export default router;
