import express from "express";
import Wallet from "../models/Wallet.js";
import Transaction from "../models/Transaction.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/collect", protect(["operator"]), async (req, res) => {
  const { userId, amount } = req.body;

  const wallet = await Wallet.findOne({ userId });
  if (!wallet || wallet.balance < amount) {
    return res.status(400).json({ message: "Insufficient balance" });
  }

  wallet.balance -= amount;
  await wallet.save();

  await Transaction.create({
    amount,
    operatorId: req.user.id,
  });

  res.json({ message: "Toll collected" });
});

export default router;
