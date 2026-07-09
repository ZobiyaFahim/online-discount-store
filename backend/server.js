require('dotenv').config(); 
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const productRoutes = require('./routes/productRoutes'); 
const authRoutes = require('./routes/authRoutes'); // Imported correctly

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes Linking
app.use('/api/products', productRoutes); 
app.use('/api/auth', authRoutes); // 🔴 FIX: Yeh line aapki purani file me missing thi!

// Database Connection (🔴 Direct stable local connection link applied)
mongoose.connect('mongodb://127.0.0.1:27017/saylaniStore')
    .then(() => console.log('MongoDB Connected Successfully for Saylani Store!'))
    .catch((err) => {
        mongoose.connect('mongodb://localhost:27017/saylaniStore')
            .then(() => console.log('MongoDB Connected Successfully for Saylani Store!'))
            .catch((error) => console.error('Database connection fully failed:', error));
    });

// Test Route
app.get('/', (req, res) => {
    res.send('Saylani Welfare Store Backend Running...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});