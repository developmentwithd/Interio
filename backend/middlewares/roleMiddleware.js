export const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    try {
      // Check if user exists in request (set by auth middleware)
      if (!req.user) {
        return res.status(401).json({ 
          message: "Authentication required" 
        });
      }

      const userRole = req.user.role;

      // Log role check for debugging
      console.log(`Role check - User role: ${userRole}, Allowed roles: ${allowedRoles.join(', ')}`);

      // Check if user's role is in the allowed roles
      if (!allowedRoles.includes(userRole)) {
        console.log(`Access denied for role: ${userRole}`);
        return res.status(403).json({ 
          message: "Access denied: Insufficient permissions",
          requiredRoles: allowedRoles,
          currentRole: userRole
        });
      }

      // Role is authorized, proceed
      next();
    } catch (error) {
      console.error("Role authorization error:", error);
      res.status(500).json({ 
        message: "Error during role authorization",
        error: error.message 
      });
    }
  };
};
