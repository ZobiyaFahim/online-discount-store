const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    image: { type: String, required: true }, // Cloudinary URL yahan save hoga
    category: { type: String, required: true }, // Dropdown se aayega
    description: { type: String, maxLength: 300 }, // Max 300 characters limit
    unitName: { type: String, required: true }, // e.g., kg, liter, pcs
    unitPrice: { type: Number, required: true }  // Price in PKR
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);