require('dotenv').config(); 
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const productRoutes = require('./routes/productRoutes'); // Naya add kiya
const authRoutes = require('./routes/authRoutes'); // Naya add kiya

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes Linking
app.use('/api/products', productRoutes); // Naya add kiya

// Database Connection
mongoose.connect(process.env.MONGODB_URL)
    .then(() => console.log('MongoDB Connected Successfully for Saylani Store!'))
    .catch((err) => console.error('Database Connection Error:', err));

// Test Route
app.get('/', (req, res) => {
    res.send('Saylani Welfare Store Backend Running...');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

