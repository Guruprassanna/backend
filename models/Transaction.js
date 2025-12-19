import mongoose from "mongoose";

const txSchema = new mongoose.Schema({
  vehicleNumber: String,
  amount: Number,
  operatorId: mongoose.Schema.Types.ObjectId,
  date: { type: Date, default: Date.now },
});

export default mongoose.model("Transaction", txSchema);
