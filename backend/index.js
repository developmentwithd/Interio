import express from "express";
import Razorpay from "razorpay";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import connectDB from "./config/db.js";
import userRoutes from "./routes/User.js";
import authRoutes from "./routes/auth.js";
import productRoutes from "./routes/Products.js";
import profileRoutes from "./routes/Profile.js";
import InquiryRoutes from "./routes/Inquiry.js";
import OrdersRoutes from "./routes/Orders.js";
import uploadFile from "./routes/uploadFile.js";
import categoriesRoute from "./routes/categoryRoutes.js";
import promotionRoutes from "./routes/promotionRoutes.js";
import subscriptionRoutes from "./routes/subscriptionRoutes.js";
import adminRoutes from './routes/adminRoutes.js';
import professionalRoutes from './routes/professionalRoutes.js';

// Get the directory name
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

// Stripe setup

dotenv.config();
console.log('JWT_SECRET:', process.env.JWT_SECRET);

const app = express();

// Connect to the database
connectDB();

// Middlewares - Order is important!
app.use(cors({
  origin: "*",
  methods: ["POST", "GET", "PUT", "DELETE"],
  credentials: true,
}));

// Body parsing middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use(cookieParser());

export const instance = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Routes
app.use("/api/auth", authRoutes);  // Auth routes for registration and login
app.use("/api/users", userRoutes); // User management routes
app.use("/api/product", productRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/inquiry", InquiryRoutes);
app.use("/api/orders", OrdersRoutes);
app.use("/api/categories", categoriesRoute);
app.use("/api/promotion", promotionRoutes);
app.use("/api/file", uploadFile);
app.use("/api/payment", subscriptionRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/professionals', professionalRoutes);

// Global Error Handler
app.use((err, req, res, next) => {
  const errorStatus = err.status || 500;
  const errorMessage = err.message || "Something went wrong";
  res.status(errorStatus).json({
    success: false,
    status: errorStatus,
    message: errorMessage,
    stack: process.env.NODE_ENV === "development" ? err.stack : {}, // Hide stack trace in production
  });
});

// Start Server
const PORT = process.env.PORT || 8800;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
