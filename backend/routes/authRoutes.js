const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// 1. SIGNUP API (Naye user account banane ke liye)
router.post('/signup', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields are required!" });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists with this email!" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            role: 'user'
        });

        await newUser.save();
        res.status(201).json({ message: "Account Created Successfully!" });
    } catch (error) {
        res.status(500).json({ message: "Signup failed", error: error.message });
    }
});

// 2. LOGIN API (⚠️ Fixed 500 Error & Setup Your Custom Admin Credentials)
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Please enter email and password!" });
        }

        // 🟢 ADMIN RULE: Yahan aapne jo signup me credentials diye thay (laibarao@gmail.com) woh set kar diye hain
        if (email === "laibarao@gmail.com" && password === "123569") {
            // Secret key fallback taakay .env missing hone par bhi server crash na ho
            const secret = process.env.JWT_SECRET || "saylani_store_fallback_secret_key_999";
            const token = jwt.sign({ role: 'admin' }, secret, { expiresIn: '1d' });
            return res.status(200).json({
                message: "Admin Logged In Successfully!",
                token,
                user: { name: "Laiba Rao (Admin)", email, role: "admin" }
            });
        }

        // Normal User ke liye check karein
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid Email or Password!" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid Email or Password!" });
        }

        // 🟢 FIX: Fallback secret key lagayi hai taakay 500 error na aaye
        const secretKey = process.env.JWT_SECRET || "saylani_store_fallback_secret_key_999";
        const token = jwt.sign({ id: user._id, role: user.role }, secretKey, { expiresIn: '1d' });

        res.status(200).json({
            message: "Login Successful!",
            token,
            user: { id: user._id, name: user.name, email: user.email, role: user.role }
        });
    } catch (error) {
        console.error("Login Server Error:", error);
        res.status(500).json({ message: "Server error during login", error: error.message });
    }
});

module.exports = router;