import express from "express";
import { register, login, registerAdmin, adminLogin, updateAdminPassword } from "../controllers/authController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";
import { authorizeRoles } from "../middlewares/roleMiddleware.js";

const router = express.Router();

// Public user routes
router.post("/register", register);
router.post("/login", login);

// Admin routes
router.post("/admin/login", adminLogin);
router.post("/admin/register", verifyToken, authorizeRoles("admin"), registerAdmin);
router.put("/admin/password", updateAdminPassword);

export default router; 