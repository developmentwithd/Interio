import express from "express";
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getSupplierProducts,
} from "../controllers/productsController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Route to create a product (protected route)
router.post("/add", verifyToken, createProduct);

// Route to get all products (public route)
router.get("/all", getProducts);

router.get("/products", verifyToken, getSupplierProducts);

// Route to get a single product by ID (public route)
router.get("/:id", getProductById);

// Route to update a product (protected route)
router.put("/:id", /* verifyToken, */ updateProduct);

// Route to delete a product (protected route)
router.delete("/:id", /* verifyToken, */ deleteProduct);

export default router;
