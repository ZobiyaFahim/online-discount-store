const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// 1. SIGNUP API (Sirf aam users ke liye)
router.post('/signup', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields are required!" });
        }

        // Check karein user pehle se to nahi hai
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists with this email!" });
        }

        // Password ko encrypt (hash) karein
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name,
            email,
            password: hashedPassword,
            role: 'user' // Default role user hoga
        });

        await newUser.save();
        res.status(201).json({ message: "Account Created Successfully!" });
    } catch (error) {
        res.status(500).json({ message: "Signup failed", error });
    }
});

// 2. LOGIN API (User aur Fix Admin dono ke liye)
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Please enter email and password!" });
        }

        // ⚠️ ADMIN RULE: Aapki requirement ke mutabiq fix admin login check
        if (email === "admin@saylani.com" && password === "admin123") {
            const token = jwt.sign({ role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '1d' });
            return res.status(200).json({
                message: "Admin Logged In Successfully!",
                token,
                user: { name: "Mr. Ahmed (Admin)", email, role: "admin" }
            });
        }

        // Aam User ke liye check karein
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid Email or Password!" });
        }

        // Password check karein
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid Email or Password!" });
        }

        // JWT Token banayein login session save rakhne ke liye
        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });

        res.status(200).json({
            message: "Login Successful!",
            token,
            user: { id: user._id, name: user.name, email: user.email, role: user.role }
        });
    } catch (error) {
        res.status(500).json({ message: "Login failed", error });
    }
});

module.exports = router;