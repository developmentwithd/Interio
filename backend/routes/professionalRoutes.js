import express from 'express';
import { 
  getProfessionalsByLocation, 
  createProfessional, 
  updateProfessional, 
  getProfessionalProfile 
} from '../controllers/professionalController.js';
import { protect } from '../middleware/userAuth.js';

const router = express.Router();

// Public routes
router.get('/location/:location', getProfessionalsByLocation);

// Protected routes
router.post('/', protect, createProfessional);
router.put('/', protect, updateProfessional);
router.get('/profile', protect, getProfessionalProfile);

export default router; 