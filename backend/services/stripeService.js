import stripe from "../config/stripe.js";
import Subscription from "../models/Subscription.js";
import User from "../models/User.js";

const PLAN_PRICES = {
  basic: 4999,
  silver: 14999,
  gold: 49999,
  platinum: 99999,
  diamond: 149999,
};

const STRIPE_PLAN_IDS = {
  basic: "price_basic",
  silver: "price_silver",
  gold: "price_gold",
  platinum: "price_platinum",
  diamond: "price_diamond",
};

export const createStripeSubscription = async (user, planId) => {
  try {
    // Create Stripe customer if not exists
    let customer = user.stripe_customer_id;
    if (!customer) {
      customer = await stripe.customers.create({
        email: user.email,
        name: user.name,
      });

      // Update user with Stripe customer ID
      user.stripe_customer_id = customer.id;
      await user.save();
    }

    // Create subscription
    const subscription = await stripe.subscriptions.create({
      customer: customer.id,
      items: [
        {
          price: STRIPE_PLAN_IDS[planId],
        },
      ],
      payment_behavior: "default_incomplete",
      expand: ["latest_invoice.payment_intent"],
    });

    // Save subscription in your database
    const newSubscription = new Subscription({
      user_id: user._id,
      plan_id: planId,
      stripe_subscription_id: subscription.id,
      status: "pending",
      start_date: new Date(),
      end_date: new Date(new Date().setFullYear(new Date().getFullYear() + 1)),
      price_paid: PLAN_PRICES[planId],
    });

    await newSubscription.save();

    return {
      subscriptionId: subscription.id,
      clientSecret: subscription.latest_invoice.payment_intent.client_secret,
    };
  } catch (error) {
    console.error("Stripe Subscription Error:", error);
    throw error;
  }
};

export const handleSubscriptionWebhook = async (event) => {
  switch (event.type) {
    case "customer.subscription.created":
      // Update subscription status
      break;
    case "invoice.payment_succeeded":
      // Activate subscription
      break;
    case "customer.subscription.deleted":
      // Handle cancellation
      break;
  }
};
