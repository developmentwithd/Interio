import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config/constants.js';
import Admin from '../models/Admin.js';

// Middleware to verify JWT token
export const verifyToken = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ 
        success: false,
        message: 'Access denied. No token provided.' 
      });
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    const admin = await Admin.findById(decoded.adminId);

    if (!admin) {
      return res.status(401).json({ 
        success: false,
        message: 'Invalid token. Admin not found.' 
      });
    }

    if (!admin.isActive) {
      return res.status(401).json({ 
        success: false,
        message: 'Account is inactive. Please contact super admin.' 
      });
    }

    req.admin = admin;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ 
        success: false,
        message: 'Invalid token.' 
      });
    }
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ 
        success: false,
        message: 'Token expired.' 
      });
    }
    res.status(500).json({ 
      success: false,
      message: 'Server error' 
    });
  }
};

// Middleware to check if user is super admin
export const isSuperAdmin = (req, res, next) => {
  if (req.admin.role !== 'super_admin') {
    return res.status(403).json({ 
      success: false,
      message: 'Access denied. Super admin privileges required.' 
    });
  }
  next();
};

// Middleware to check if user is admin or super admin
export const isAdmin = (req, res, next) => {
  if (req.admin.role !== 'admin' && req.admin.role !== 'super_admin') {
    return res.status(403).json({ 
      success: false,
      message: 'Access denied. Admin privileges required.' 
    });
  }
  next();
};

// Middleware to check if user is accessing their own data
export const isSelfOrSuperAdmin = (req, res, next) => {
  const requestedAdminId = req.params.id;
  
  if (req.admin.role !== 'super_admin' && req.admin._id.toString() !== requestedAdminId) {
    return res.status(403).json({ 
      success: false,
      message: 'Access denied. You can only access your own data.' 
    });
  }
  next();
}; 