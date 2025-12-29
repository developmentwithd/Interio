import express from 'express';
import {
  loginAdmin,
  createAdmin,
  getAllAdmins,
  updateAdmin,
  deleteAdmin
} from '../controllers/adminController.js';
import { verifyToken, isSuperAdmin, isSelfOrSuperAdmin } from '../middleware/auth.js';

const router = express.Router();

// Debug middleware
router.use((req, res, next) => {
  console.log('Admin Route:', req.method, req.path);
  next();
});

// Public route
router.post('/login', loginAdmin);

// Protected routes
router.use(verifyToken);

// Super admin only routes
router.post('/', isSuperAdmin, createAdmin);
router.get('/', isSuperAdmin, getAllAdmins);
router.delete('/:id', isSuperAdmin, deleteAdmin);

// Admin routes (self or super admin)
router.put('/:id', isSelfOrSuperAdmin, updateAdmin);

export default router; 