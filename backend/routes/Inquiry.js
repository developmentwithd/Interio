import express from "express";
import {
  createInquiry,
  updateInquiry,
  deleteInquiry,
  getInquiriesBySupplier,
} from "../controllers/inquiryController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Route to create a new inquiry (protected route)
// Assumes user is authenticated
router.post("/add", verifyToken, createInquiry);

// Route to get all inquiries (public route)
// router.get("/all", verifyToken, getInquiriesByBuyer);
router.get("/forsupllier", verifyToken, getInquiriesBySupplier);

// Route to get a single inquiry by ID (public route)
// router.get("/:id", verifyToken, getInquiryById);

// Route to update an inquiry (protected route)
// Only the buyer or supplier can update the inquiry
router.put("/:id", /* verifyToken, */ updateInquiry);

// Route to delete an inquiry (protected route)
// Only the buyer or supplier can delete the inquiry
router.delete("/:id", /* verifyToken, */ deleteInquiry);

export default router;
