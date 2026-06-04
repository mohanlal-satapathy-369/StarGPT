import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

// Register
router.post("/register", async(req, res) => {
    const {email, password} = req.body;

    if(!email || !password) {
        return res.status(400).json({error: "Email and password required"});
    }

    try {
        const existingUser = await User.findOne({email});
        if(existingUser) {
            return res.status(400).json({error: "User already exists"});
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({email, password: hashedPassword});
        await user.save();

        const token = jwt.sign({userId: user._id, email}, process.env.JWT_SECRET, {expiresIn: "7d"});
        res.status(201).json({token, email});

    } catch(err) {
        console.log(err);
        res.status(500).json({error: "Registration failed"});
    }
});

// Login
router.post("/login", async(req, res) => {
    const {email, password} = req.body;

    if(!email || !password) {
        return res.status(400).json({error: "Email and password required"});
    }

    try {
        const user = await User.findOne({email});
        if(!user) {
            return res.status(400).json({error: "Invalid credentials"});
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) {
            return res.status(400).json({error: "Invalid credentials"});
        }

        const token = jwt.sign({userId: user._id, email}, process.env.JWT_SECRET, {expiresIn: "7d"});
        res.json({token, email});

    } catch(err) {
        console.log(err);
        res.status(500).json({error: "Login failed"});
    }
});

export default router;