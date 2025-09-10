// src/pages/Products.jsx
import React, { useContext, useState } from "react";
import { CartContext, CartProvider } from "../context/CartContext";

import "../Styles/products.css"; 

const Products = () => {
  const { addToCart } = useContext(CartContext);
  

  const products = [
    { id: 1, name: "Detergent A", price: 10, image: "/images/detergent1.jpg" },
    { id: 2, name: "Detergent B", price: 12, image: "/images/detergent2.jpg" },
    { id: 3, name: "Detergent C", price: 8, image: "/images/detergent3.jpg" },
    { id: 4, name: "Detergent D", price: 15, image: "/images/detergent4.jpg" },
  ];

  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  const filteredProducts = products
    .filter((p) => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => (sortOrder === "asc" ? a.price - b.price : b.price - a.price));

  return (
    <div className="products-page">
      <h2>Our Products</h2>

      <div className="product-controls">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
          <option value="asc">Sort by price: Low to High</option>
          <option value="desc">Sort by price: High to Low</option>
        </select>
      </div>

      <div className="product-grid">
        {filteredProducts.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>${product.price}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};



export default Products;
