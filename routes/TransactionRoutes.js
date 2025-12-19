import express from "express";
import jwt from "jsonwebtoken";
import TollTransaction from "../models/TollTransaction.js";

const router = express.Router();

// 🔐 Middleware to verify token
const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "No token" });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
};

// ✅ GET RECENT TRANSACTIONS (Dashboard)
router.get("/recent", verifyToken, async (req, res) => {
  const transactions = await TollTransaction.find({ userId: req.userId })
    .sort({ date: -1 })
    .limit(5);

  res.json(transactions);
});

// ✅ GET FULL HISTORY
router.get("/history", verifyToken, async (req, res) => {
  const transactions = await TollTransaction.find({ userId: req.userId })
    .sort({ date: -1 });

  res.json(transactions);
});

export default router;
