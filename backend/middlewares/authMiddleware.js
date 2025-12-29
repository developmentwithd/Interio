import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"];

    // Log headers to check if token is being passed
    console.log("Authorization header:", authHeader);

    if (!authHeader) {
      return res.status(401).json({ 
        message: "No token provided. Please include an Authorization header with a valid JWT token.",
        format: "Authorization: Bearer your_token_here"
      });
    }

    // Check if the token format is correct
    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ 
        message: "Invalid token format. Token should be prefixed with 'Bearer '",
        format: "Authorization: Bearer your_token_here"
      });
    }

    const token = authHeader.split(" ")[1]; // Extract the token from "Bearer <token>" format

    // If no token is found, return an error
    if (!token) {
      return res.status(401).json({ 
        message: "Token is missing. Please provide a valid JWT token.",
        format: "Authorization: Bearer your_token_here"
      });
    }

    // Verify the token and decode it
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded; // Attach the decoded user data to req.user

    console.log("Authenticated user:", {
      userId: decoded.userId,
      role: decoded.role,
      email: decoded.email
    });

    next(); // Proceed to the next middleware/controller
  } catch (error) {
    console.error("Token verification failed:", error);
    
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({ 
        message: "Invalid token. Please provide a valid JWT token.",
        error: error.message 
      });
    }
    
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ 
        message: "Token has expired. Please login again to get a new token.",
        error: error.message 
      });
    }

    res.status(403).json({ 
      message: "Authentication failed", 
      error: error.message 
    });
  }
};
