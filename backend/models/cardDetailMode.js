import mongoose from "mongoose";

const { Schema } = mongoose;

const UserSchema = new Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  customer_id: {
    type: String,
    required: true,
  },
  card_id: {
    type: String,
    required: false,
  },
  card_name: {
    type: String,
    required: false,
  },
  card_no: {
    type: String,
    required: false,
  },
  brnad: {
    type: String,
    required: false,
  },
  month: {
    type: String,
    required: false,
  },
  year: {
    type: String,
    required: false,
  },
});

export default mongoose.model("CardDetail", UserSchema);
