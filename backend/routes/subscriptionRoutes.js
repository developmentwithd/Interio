import express from "express";
import {
  buySubscription,
  cancelSubscription,
  getRazorpayKey,
  paymentVerification,
} from "../controllers/subscriptionController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/subscribe", verifyToken, buySubscription);

// verify payment and save refrence in db
router.post("/paymentverification", verifyToken, paymentVerification);

// get razorpay key
router.get("/razorpaykey", verifyToken, getRazorpayKey);

// cancel subscription
router.delete("/subscribe/cancel", verifyToken, cancelSubscription);

export default router;
