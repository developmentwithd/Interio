import mongoose from "mongoose";
import pkg from 'uuid';
const { v4: uuidv4 } = pkg;

const { Schema } = mongoose;

const PaymentSchema = new Schema(
  {
    razorpay_signature: {
      type: String,
      required: true,
    },
    razorpay_payment_id: {
      type: String,
      required: true,
    },
    razorpay_subscription_id: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Payment", PaymentSchema);
