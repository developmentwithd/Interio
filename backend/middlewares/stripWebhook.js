import express from "express";
import stripe from "../config/stripe.js";
import { handleSubscriptionWebhook } from "../services/stripeService.js";

export const stripeWebhook = express.raw({ type: "application/json" });

export const processStripeWebhook = async (req, res) => {
  const sig = req.headers["stripe-signature"];

  try {
    const event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );

    await handleSubscriptionWebhook(event);

    res.json({ received: true });
  } catch (err) {
    console.error(err);
    res.status(400).send(`Webhook Error: ${err.message}`);
  }
};
