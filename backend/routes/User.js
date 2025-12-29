import express from "express";
import {
  createUser,
  getUserById,
  getUsers,
  updateUser,
  deleteUser,
  loginUser,
  getCurrentUser,
  updateProfile,
  //   verifyUser,
} from "../controllers/userController.js";
import { authorizeRoles } from "../middlewares/roleMiddleware.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Specific routes first
router.post("/signup", createUser);
router.post("/login", loginUser);
router.get("/profile", verifyToken, getCurrentUser);
router.put("/profile", verifyToken, updateProfile);
router.get("/all", getUsers);

// Parameterized routes last
router.get("/:id", getUserById);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

// Route to verify a user's account (if verification is implemented)
// router.put("/:id/verify", verifyUser);

// router.get("/users", verifyToken, authorizeRoles("admin"), getUsers);

export default router;
