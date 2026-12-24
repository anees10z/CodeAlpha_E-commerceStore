
import express from "express";
import protect from "../middleware/authMiddleware.js";

import {
  checkout,
  getMyOrders,
  getOrderById,
} from "../controllers/orderController.js";

const router = express.Router();

router.use(protect);

router.post("/checkout", checkout);
router.get("/my-orders", getMyOrders);
router.get("/:orderId", getOrderById);

export default router;
