const express = require('express');
const router = express.Router();
const Product = require('../models/Product'); // Jo model pehle banaya tha

// 1. GET ALL PRODUCTS (Saare products dekhne ke liye)
router.get('/', async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: "Server error while fetching products", error });
    }
});

// 2. ADD NEW PRODUCT (Naya item add karne ke liye - Admin function)
router.post('/add', async (req, res) => {
    try {
        const { name, image, category, description, unitName, unitPrice } = req.body;

        // Validation check
        if (!name || !image || !category || !unitName || !unitPrice) {
            return res.status(400).json({ message: "All fields are required!" });
        }

        const newProduct = new Product({
            name,
            image,
            category,
            description,
            unitName,
            unitPrice
        });

        const savedProduct = await newProduct.save();
        res.status(201).json({ message: "Product Added Successfully!", product: savedProduct });
    } catch (error) {
        res.status(500).json({ message: "Server error while adding product", error });
    }
});

module.exports = router;