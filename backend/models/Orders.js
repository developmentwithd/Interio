import mongoose from 'mongoose';

const OrderSchema = new mongoose.Schema(
  {
    order_id: {
      type: mongoose.Schema.Types.UUID,
      default: () => uuid.v4(),
      primaryKey: true,
      required: true,
    },
    buyer_id: {
      type: mongoose.Schema.Types.UUID,
      ref: 'User',
      required: true,
    },
    supplier_id: {
      type: mongoose.Schema.Types.UUID,
      ref: 'User',
      required: true,
    },
    order_details: {
      type: mongoose.Schema.Types.Mixed, // For JSON object
      required: true,
    },
    total_price: {
      type: mongoose.Schema.Types.Decimal128,
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'shipped', 'completed', 'cancelled'],
      default: 'pending',
    },
    created_at: {
      type: Date,
      default: Date.now,
    },
    updated_at: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true, // automatically manage created_at and updated_at
  }
);

export default mongoose.model("Orders", OrderSchema);

