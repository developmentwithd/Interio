import mongoose from "mongoose";
import pkg from 'uuid';
const { v4: uuidv4 } = pkg;

const { Schema } = mongoose;

const UserSchema = new Schema(
  {
    user_id: {
      type: String,
      required: true,
      unique: true,
      default: uuidv4,
    },
    is_subscribed: {
      type: Boolean,
      default: false,
    },
    profile: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Profile",
    },
    // products: { type: mongoose.Schema.Types.ObjectId, ref: "Products" },
    firstName: {
      type: String,
      required: true,
      trim: true,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    phone: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["supplier", "user", "admin"],
      default: "user",
    },

    subscription: {
      id: { type: String, default: "" }, // Store subscription ID
      status: { type: String, default: "inactive" }, // Active, inactive, etc.
    },

    is_verified: {
      type: Boolean,
      default: false,
    },
    profileCompleted: {
      type: Boolean,
      default: false,
    },
    location: {
      latitude: {
        type: Number,
        default: null
      },
      longitude: {
        type: Number,
        default: null
      },
      address: {
        type: String,
        default: null
      }
    }
  },
  { timestamps: true }
);

export default mongoose.model("User", UserSchema);
