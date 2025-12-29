import mongoose from "mongoose";

const PromotionSchema = new mongoose.Schema(
  {
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    discount_type: {
      type: String,
      enum: ["percentage", "fixed_price"],
      required: true,
    },
    discount_rate: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    start_date: {
      type: Date,
      required: true,
    },
    expiration_date: {
      type: Date,
      required: true,
    },
    usage: {
      type: String,
      enum: ["expiration", "max_redemptions"],
      required: true,
    },
    max_redemptions: {
      type: Number,
      default: null,
    },
    discount_code: {
      type: String,
      unique: true,
      sparse: true,
    },
    service_ids: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
      },
    ],
    is_active: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Promotion", PromotionSchema);
