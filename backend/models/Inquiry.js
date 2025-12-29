import mongoose from "mongoose";

const InquirySchema = new mongoose.Schema(
  {
    inquiry_id: { 
      type: String, 
      required: true, 
      unique: true 
    },
    buyer_id: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    supplier_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    product_id: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "Product",
    },
    message: {
      type: String,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
      default: 1
    },
    status: {
      type: String,
      enum: ["pending", "accepted", "rejected"],
      default: "pending",
    }
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Inquiry", InquirySchema);
