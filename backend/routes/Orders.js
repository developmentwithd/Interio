import express from "express";
import {
  createOrder,
  getOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
} from "../controllers/ordersController.js";
// import { verifyToken } from "../middlewares/authMiddleware.js"; // Uncomment if authentication is required

const router = express.Router();

// Route to create a new order (protected route)
router.post("/", /* verifyToken, */ createOrder);

// Route to get all orders (public route)
router.get("/", getOrders);

// Route to get a single order by ID (public route)
router.get("/:id", getOrderById);

// Route to update an order (protected route)
router.put("/:id", /* verifyToken, */ updateOrder);

// Route to delete an order (protected route)
router.delete("/:id", /* verifyToken, */ deleteOrder);

export default router;
