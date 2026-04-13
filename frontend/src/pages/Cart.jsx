// src/pages/Cart.jsx

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Cart() {
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  const getTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const placeOrder = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) {
        setMessage("Please login first");
        return;
      }

      const orderData = {
        userId: user._id,
        items: cart.map((item) => ({
          food: item._id,
          quantity: item.quantity,
        })),
      };

      const token = localStorage.getItem("token");

      const response = await fetch("http://127.0.0.1:5000/api/order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(orderData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Order placed successfully!");
        setCart([]);
        localStorage.removeItem("cart");
      } else {
        setMessage(data.message || "Failed to place order");
      }
    } catch (error) {
      console.error(error);
      setMessage("Error placing order");
    }
  };

  return (
    <div style={styles.container}>
      
      {/* Top Bar */}
      <div style={styles.topBar}>
        <button style={styles.button} onClick={() => navigate("/menu")}>
          🍔 Back to Menu
        </button>

        <button style={styles.button} onClick={() => navigate("/dashboard")}>
          🏠 Dashboard
        </button>
      </div>

      <h2>🛒 Your Cart</h2>

      {message && <div style={styles.message}>{message}</div>}

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item._id} style={styles.item}>
              <span>{item.name}</span>
              <span>₹{item.price}</span>
              <span>x {item.quantity}</span>
            </div>
          ))}

          <h3>Total: ₹{getTotal()}</h3>

          <button style={styles.placeBtn} onClick={placeOrder}>
            Place Order
          </button>
        </>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    backgroundColor: "#f8f9fa",
    minHeight: "100vh",
  },
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "20px",
  },
  button: {
    padding: "8px 15px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#333",
    color: "#fff",
    cursor: "pointer",
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px",
    backgroundColor: "#fff",
    marginBottom: "10px",
    borderRadius: "8px",
  },
  placeBtn: {
    marginTop: "20px",
    padding: "10px 20px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#28a745",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "bold",
  },
  message: {
    marginBottom: "10px",
    padding: "10px",
    borderRadius: "5px",
    backgroundColor: "#d4edda",
    color: "#155724",
  },
};

export default Cart;