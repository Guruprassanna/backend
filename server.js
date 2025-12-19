import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import operatorRoutes from "./routes/operatorRoutes.js";
dotenv.config();
connectDB();
const app=express();
import transactionRoutes from "./routes/TransactionRoutes.js";

app.use("/api/transactions", transactionRoutes);

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/operator", operatorRoutes);
app.listen(5000, () =>
  console.log("Server running on port 5000")
);
