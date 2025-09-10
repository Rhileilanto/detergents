import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

import "../Styles/cart.css"; // Make sure you have styling here

const Cart = () => {
  const { cartItems, removeFromCart, clearCart, totalPrice } = useContext(CartContext);

  return (
    <>
     
      <div className="cart-page">
        <h2>Your Cart</h2>
        {cartItems.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          <div className="cart-items">
            {cartItems.map((item, index) => (
              <div key={index} className="cart-item">
                <img src={item.image} alt={item.name} />
                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p>Price: ${item.price}</p>
                  <p>Quantity: {item.quantity}</p>
                  <button onClick={() => removeFromCart(item.id)}>Remove</button>
                </div>
              </div>
            ))}
            <div className="cart-summary">
              <h3>Total: ${totalPrice}</h3>
              <button onClick={clearCart}>Clear Cart</button>
              <button>Proceed to Checkout</button>
            </div>
          </div>
        )}
      </div>
    
    </>
  );
};

export default Cart;
