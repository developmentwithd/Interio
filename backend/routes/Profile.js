import express from "express";
import {
  createProfile,
  updateProfile,
  deleteProfile,
  getAllProfiles,
  getProfile,
  getSupplierProfile,
} from "../controllers/profileController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Route to create a new profile (protected route, requires authentication)
router.post("/add", verifyToken, createProfile);

// get supplier profile
router.get("/:id", getSupplierProfile);

// Route to get all profiles (public route)
router.get("/all", getAllProfiles);

// Route to get a single profile by its ID (public route)
// router.get("/:id", getProfile);

// Route to update a profile (protected route, requires authentication)
router.put("/:id", updateProfile);

// Route to delete a profile (protected route, requires authentication)
router.delete("/:id", deleteProfile);

export default router;
