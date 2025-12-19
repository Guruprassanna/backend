import express from "express";
import bcrypt from "bcryptjs"; 
import jwt from "jsonwebtoken"; 
import User from "../models/User.js";
const router=express.Router();
router.post("/register",async(req,res)=>{
    try {
    const { name, email, password, confirmPassword } = req.body;

    // 1️⃣ Check all fields
    if (!name || !email || !password || !confirmPassword) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // 2️⃣ Check password match
    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Passwords do not match" });
    }

    // 3️⃣ Check existing user
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered" });
    }
     const hashedPassword = await bcrypt.hash(password, 10);

    // 5️⃣ Create user (ROLE FIXED TO USER)
    await User.create({
      name,
      email,
      password: hashedPassword,
      role: "user",
    });
 res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});
router.post("/login",async(req,res)=>{
    try{
        const {email,password}=req.body;
        console.log("LOGIN HIT:", email, password);
        if(!email||!password){
            return res.status(400).json({message:"All fields are required"});
        }
        const user=await User.findOne({email});
        if(!user){
            return res.status(400).json({ message: "Invalid email or password" });
        }

        const isMatch= await bcrypt.compare(password,user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }
    const token=jwt.sign(
        {id:user._id,role:user.role},
        process.env.JWT_SECRET
       
    );
    res.json({
      token,
      role: user.role,
     
    });
    }
 catch (error) {
    res.status(500).json({ message: "Server error" });
  }


});
export default router;