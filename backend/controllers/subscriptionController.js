import { instance } from "../index.js";
import User from "../models/User.js";
import createError from "../utils/createError.js";
import crypto from "crypto";
import Payment from "../models/Subscription.js";

export const buySubscription = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.userId);

    if (!user) return next(createError(404, "User not found!"));

    const plan_id = process.env.PLAN_ID || "plan_QEPJ5XVuNrkbZy";

    const subscription = await instance.subscriptions.create({
      plan_id,
      customer_notify: 1,
      total_count: 12,
    });

    // Ensure subscription field exists
    if (!user.subscription) {
      user.subscription = {};
    }

    user.subscription.id = subscription.id;
    user.subscription.status = subscription.status;

    await user.save();
    res.status(201).json({
      success: true,
      subscriptionId: subscription.id,
      // subscription,
    });
  } catch (error) {
    console.error("Error creating subscription:", error);
    next(createError(500, "Subscription creation failed!"));
  }
};

export const paymentVerification = async (req, res, next) => {
  try {
    console.log("Received Payment Verification Request:", req.body);

    const {
      razorpay_signature,
      razorpay_payment_id,
      razorpay_subscription_id,
    } = req.body;

    const user = await User.findById(req.user.userId);
    if (!user) return next(createError(404, "User not found!"));

    const subscription_id = user.subscription.id;

    console.log("🔹 User Subscription ID:", subscription_id);
    console.log("🔹 Received Payment ID:", razorpay_payment_id);
    console.log("🔹 Received Signature:", razorpay_signature);

    // ✅ Correct Signature Generation
    const generated_signature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(razorpay_payment_id + "|" + subscription_id, "utf-8")
      .digest("hex");

    console.log("🔹 Generated Signature:", generated_signature);

    if (generated_signature !== razorpay_signature) {
      console.error("❌ Signature Mismatch! Payment verification failed.");
      return res.status(400).json({
        success: false,
        message: "Payment verification failed! Invalid signature.",
      });
    }

    // ✅ Save Payment Details in Database
    const payment = await Payment.create({
      userId: user._id,
      razorpay_signature,
      razorpay_payment_id,
      razorpay_subscription_id,
      status: "successful",
    });

    user.subscription.status = "active";
    await user.save();

    console.log("✅ Payment Verified Successfully!");

    res.status(200).json({
      success: true,
      message: "Payment successful!",
      paymentId: razorpay_payment_id,
      subscriptionId: razorpay_subscription_id,
    });
  } catch (error) {
    console.error("❌ Error in payment verification:", error);
    next(createError(500, "Payment verification failed!"));
  }
};

export const getRazorpayKey = async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      key: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {}
};

export const cancelSubscription = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    const subscription_id = user.subscription.id;
    let refund = false;

    await instance.subscriptions.cancel(subscription_id);
    const payment = await Payment.findOne({
      razorpay_subscription_id: subscription_id,
    });

    const gap = Date.now() - payment.createdAt();

    const refundTime = process.env.REFUND_DAYS * 24 * 60 * 60 * 1000;

    if (refundTime > gap) {
      await instance.payments.refund(payment.razorpay_payment_id);
      refund = true;
    }

    await payment.remove();
    user.subscription.id = undefined;
    user.subscription.status = undefined;
    await user.save();

    res.status(200).json({
      success: true,
      message: refund
        ? "Subscription Canceled You will recieve refund within 7 days!"
        : "Subscription Canceled, now refund initiated as subscription was cancelled after 7 days.",
    });
  } catch (error) {}
};
