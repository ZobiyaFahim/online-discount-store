const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [
        {
            productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
            name: String,
            quantity: { type: Number, default: 1 },
            price: Number
        }
    ],
    totalPrice: { type: Number, required: true },
    customerDetails: {
        address: String,
        phone: String
    },
    status: { 
        type: String, 
        enum: ['Pending', 'In-Progress', 'delivered', 'Canceled'], 
        default: 'Pending' 
    }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);