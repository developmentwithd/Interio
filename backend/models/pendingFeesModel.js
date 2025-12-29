import mongoose from "mongoose";

const { Schema } = mongoose;

const UserSchema = new Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  charge_id: {
    type: String,
    required: true,
  },
  customer_id: {
    type: String,
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
});

export default mongoose.model("PendingFees", UserSchema);
