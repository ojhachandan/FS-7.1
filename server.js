// server.js
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

// Sample product data
const products = [
    { id: 1, name: 'Laptop', price: 1200 },
    { id: 2, name: 'Mouse', price: 25 },
    { id: 3, name: 'Keyboard', price: 45 },
];

// Middleware to allow cross-origin requests from the React app
app.use(cors({
    origin: 'http://localhost:3000' // Adjust if your React app uses a different port
}));

// API endpoint to get the list of products
app.get('/api/products', (req, res) => {
    console.log('Request received for /api/products');
    res.json(products);
});

// Start the server
app.listen(PORT, () => {
    console.log(`Express API listening at http://localhost:${PORT}`);
});