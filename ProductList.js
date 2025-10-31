// src/components/ProductList.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './ProductList.css'; // For styling

const API_URL = 'http://localhost:5000/api/products'; // URL of the Express API endpoint

function ProductList() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Fetch data when the component mounts
        axios.get(API_URL)
            .then(response => {
                // Success: Update products state with the data array
                setProducts(response.data);
                setLoading(false);
            })
            .catch(err => {
                // Error: Update error state and stop loading
                console.error("Error fetching data: ", err);
                setError('Failed to fetch product data.');
                setLoading(false);
            });
    }, []); // Empty dependency array ensures it runs only once on mount

    // --- Conditional Rendering for State Management ---
    if (loading) {
        return <div className="app-container"><p>Loading products...</p></div>;
    }

    if (error) {
        return <div className="app-container"><p className="error-message">Error: {error}</p></div>;
    }

    // --- Render Product List ---
    return (
        <div className="app-container">
            <h1 className="main-title">Product List</h1>
            <div className="product-list-container">
                {products.map(product => (
                    <div className="product-card" key={product.id}>
                        <h2 className="product-name">{product.name}</h2>
                        <p className="product-price">Price: ${product.price.toLocaleString()}</p>
                        <button className="buy-button">Buy Now</button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ProductList;