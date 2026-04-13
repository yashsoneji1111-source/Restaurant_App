// src/pages/Orders.jsx

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) {
        setMessage("Please login first");
        return;
      }

      const token = localStorage.getItem("token");

      const response = await fetch(`http://127.0.0.1:5000/api/order/${user._id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      const data = await response.json();

      setOrders(data);
    } catch (error) {
      console.error(error);
      setMessage("Error fetching orders");
    }
  };

  return (
    <div style={styles.container}>
      
      {/* Top Bar */}
      <div style={styles.topBar}>
        <button style={styles.button} onClick={() => navigate("/dashboard")}>
          🏠 Dashboard
        </button>
      </div>

      <h2 style={styles.title}>📦 Your Orders</h2>

      {message && <div style={styles.message}>{message}</div>}

      {orders.length === 0 ? (
        <p>No orders found</p>
      ) : (
        orders.map((order, index) => (
          <div key={index} style={styles.card}>
            <h4>Order #{index + 1}</h4>

            {order.items.map((item, i) => (
              <div key={i} style={styles.item}>
                <span>{item.food?.name || "Food Item"}</span>
                <span>x {item.quantity}</span>
              </div>
            ))}
          </div>
        ))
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
  title: {
    marginBottom: "20px",
  },
  card: {
    backgroundColor: "#fff",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "15px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    padding: "5px 0",
  },
  message: {
    marginBottom: "10px",
    padding: "10px",
    borderRadius: "5px",
    backgroundColor: "#d4edda",
    color: "#155724",
  },
};

export default Orders;