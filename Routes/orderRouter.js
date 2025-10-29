import express from "express";
import {
  createOrder,
  listOrders,
  updateOrderStatus,
} from "../Controllers/orderController.js";
import AuthAdmin from "../middlewares/adminauth.js";

const router = express.Router();

// Public - Create order
router.post("/create", createOrder);

// Admin - List all orders
router.get("/list", AuthAdmin, listOrders);

// Admin - Update order status
router.post("/update-status", AuthAdmin, updateOrderStatus);

export default router;
