import express from "express";
import Wallet from "../models/Wallet.js";
import { protect } from "../middleware/authMiddleware.js";
import User from "../models/User.js";
const router = express.Router();

// GET WALLET
router.get("/wallet", protect(["user"]), async (req, res) => {
  const wallet = await Wallet.findOne({ userId: req.user.id });
  res.json(wallet);
});

// RECHARGE WALLET
router.post("/wallet/recharge", protect(["user"]), async (req, res) => {
  const { amount } = req.body;

  let wallet = await Wallet.findOne({ userId: req.user.id });
  if (!wallet) {
    wallet = await Wallet.create({ userId: req.user.id, balance: 0 });
  }

  wallet.balance += amount;
  await wallet.save();

  res.json(wallet);
});
router.get("/profile",protect(), async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
