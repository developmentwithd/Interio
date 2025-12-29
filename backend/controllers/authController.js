import bcrypt from "bcrypt";
import User from "../models/User.js";
import jwt from "jsonwebtoken";
import { config } from "../config/config.js";

// Register a new user
export const register = async (req, res) => {
  try {
    console.log('Registration request body:', JSON.stringify(req.body, null, 2));
    console.log('Content-Type:', req.headers['content-type']);
    
    const {
      firstName,
      lastName,
      email,
      phone,
      password,
      location
    } = req.body;

    // Log each field for debugging
    console.log('Parsed fields:', {
      firstName: !!firstName,
      lastName: !!lastName,
      email: !!email,
      phone: !!phone,
      password: !!password,
      location: !!location
    });

    // Validate required fields
    if (!firstName || !lastName || !email || !phone || !password) {
      const missingFields = [];
      if (!firstName) missingFields.push('firstName');
      if (!lastName) missingFields.push('lastName');
      if (!email) missingFields.push('email');
      if (!phone) missingFields.push('phone');
      if (!password) missingFields.push('password');
      
      return res
        .status(400)
        .json({ 
          message: "All required fields must be provided",
          missingFields: missingFields
        });
    }

    // Check for duplicate email or phone
    const existingUser = await User.findOne({ $or: [{ email }, { phone }] });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "Email or phone number already exists" });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create the user object
    const newUser = new User({
      firstName,
      lastName,
      email,
      phone,
      password: hashedPassword,
      role: "user", // Force role to be "user" for regular registration
      location: location || {
        latitude: null,
        longitude: null,
        address: null
      }
    });

    // Save the user to the database
    const savedUser = await newUser.save();

    // Remove the password from the response object
    const userWithoutPassword = savedUser.toObject();
    delete userWithoutPassword.password;

    res.status(201).json({
      message: "User registered successfully",
      user: userWithoutPassword,
    });
  } catch (error) {
    console.error("Error during registration:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Register a new admin (protected route)
export const registerAdmin = async (req, res) => {
  try {
    // Only existing admins can create new admins
    if (req.user.role !== "admin") {
      return res.status(403).json({ message: "Only admins can create new admin accounts" });
    }

    const {
      firstName,
      lastName,
      email,
      phone,
      password,
    } = req.body;

    // Validate required fields
    if (!firstName || !lastName || !email || !phone || !password) {
      return res
        .status(400)
        .json({ message: "All required fields must be provided" });
    }

    // Check for duplicate email or phone
    const existingUser = await User.findOne({ $or: [{ email }, { phone }] });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "Email or phone number already exists" });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create the admin user object
    const newAdmin = new User({
      firstName,
      lastName,
      email,
      phone,
      password: hashedPassword,
      role: "admin",
      is_verified: true, // Admins are automatically verified
    });

    // Save the admin to the database
    const savedAdmin = await newAdmin.save();

    // Remove the password from the response object
    const adminWithoutPassword = savedAdmin.toObject();
    delete adminWithoutPassword.password;

    res.status(201).json({
      message: "Admin registered successfully",
      admin: adminWithoutPassword,
    });
  } catch (error) {
    console.error("Error during admin registration:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Login user
export const login = async (req, res) => {
  try {
    console.log('Login request body:', JSON.stringify(req.body, null, 2));
    console.log('Content-Type:', req.headers['content-type']);

    // Check if request body exists
    if (!req.body) {
      console.error('Request body is missing');
      return res.status(400).json({ message: "Request body is missing" });
    }

    const { email, password } = req.body;

    // Log parsed fields
    console.log('Parsed fields:', {
      email: !!email,
      password: !!password
    });

    // Validate input
    if (!email || !password) {
      const missingFields = [];
      if (!email) missingFields.push('email');
      if (!password) missingFields.push('password');
      
      return res
        .status(400)
        .json({ 
          message: "Email and password are required",
          missingFields: missingFields
        });
    }

    // Find the user by email
    const user = await User.findOne({ email, role: "user" });
    if (!user) {
      console.error('User not found:', email);
      return res.status(404).json({ message: "Invalid email or password" });
    }

    // Validate the password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      console.error('Invalid password for user:', email);
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Generate a JWT token
    const token = jwt.sign(
      { 
        userId: user._id, 
        role: user.role,
        email: user.email 
      },
      config.jwtSecret,
      { expiresIn: "24h" }
    );

    // Remove sensitive fields like password before sending the user object
    const { password: _, ...userWithoutPassword } = user.toObject();

    // Send response
    res.status(200).json({
      message: "Login successful",
      token,
      user: userWithoutPassword,
    });
  } catch (error) {
    console.error("Error during login:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Admin login
export const adminLogin = async (req, res) => {
  try {
    console.log('Admin login request body:', JSON.stringify(req.body, null, 2));

    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    // Log the email being searched
    console.log('Searching for admin with email:', email);

    // Find the admin by email and role
    const admin = await User.findOne({ email });
    
    // Log the search result
    console.log('Found user:', admin ? {
      email: admin.email,
      role: admin.role,
      isVerified: admin.is_verified,
      id: admin._id
    } : 'No user found');

    if (!admin) {
      // Check if any admin exists
      const anyAdmin = await User.findOne({ role: 'admin' });
      console.log('Any admin exists:', anyAdmin ? {
        email: anyAdmin.email,
        role: anyAdmin.role
      } : 'No admin found');
      
      return res.status(404).json({ 
        message: "Admin account not found",
        details: "No account exists with this email address",
        searchedEmail: email
      });
    }

    if (admin.role !== "admin") {
      return res.status(403).json({ 
        message: "Invalid admin credentials",
        details: "This account is not an admin account",
        foundRole: admin.role
      });
    }

    // Validate the password
    const isPasswordValid = await bcrypt.compare(password, admin.password);
    console.log('Password validation result:', isPasswordValid);

    if (!isPasswordValid) {
      return res.status(401).json({ 
        message: "Invalid admin credentials",
        details: "Incorrect password"
      });
    }

    // Generate a JWT token
    const token = jwt.sign(
      { 
        userId: admin._id, 
        role: admin.role,
        email: admin.email 
      },
      config.jwtSecret,
      { expiresIn: "24h" }
    );

    // Remove sensitive fields like password before sending the admin object
    const { password: _, ...adminWithoutPassword } = admin.toObject();

    // Send response
    res.status(200).json({
      message: "Admin login successful",
      token,
      admin: adminWithoutPassword,
    });
  } catch (error) {
    console.error("Error during admin login:", error);
    res.status(500).json({ 
      message: "Server error", 
      error: error.message,
      details: "An unexpected error occurred during admin login"
    });
  }
};

// Update admin password
export const updateAdminPassword = async (req, res) => {
  try {
    const { email, currentPassword, newPassword } = req.body;

    // Validate input
    if (!email || !currentPassword || !newPassword) {
      return res.status(400).json({
        message: "Email, current password, and new password are required"
      });
    }

    // Find the admin by email
    const admin = await User.findOne({ email });
    if (!admin) {
      return res.status(404).json({
        message: "Admin account not found",
        details: "No account exists with this email address"
      });
    }

    // Verify current password
    const isPasswordValid = await bcrypt.compare(currentPassword, admin.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid current password",
        details: "The current password you provided is incorrect"
      });
    }

    // Hash the new password
    const hashedNewPassword = await bcrypt.hash(newPassword, 10);

    // Update the password
    admin.password = hashedNewPassword;
    await admin.save();

    res.status(200).json({
      message: "Password updated successfully",
      email: admin.email
    });
  } catch (error) {
    console.error("Error updating admin password:", error);
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
}; 