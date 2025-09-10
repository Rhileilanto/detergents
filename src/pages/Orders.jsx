// src/pages/Orders.jsx
import React from "react";
import "../Styles/orders.css";

const Orders = () => {
  return (
    <div className="orders-page">
      <h1>Your Orders</h1>
      <p>
        Here you can track your past and current orders. (Feature coming soon 🚀)
      </p>
      <div className="orders-placeholder">
        <p>No orders yet. Start shopping to see them here.</p>
      </div>
    </div>
  );
};

export default Orders;
