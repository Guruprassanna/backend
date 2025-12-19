import mongoose from "mongoose";

const tollTransactionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  vehicleNumber: {
    type: String,
    required: true,
  },
  tollPlaza: {
    type: String,
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("TollTransaction", tollTransactionSchema);
