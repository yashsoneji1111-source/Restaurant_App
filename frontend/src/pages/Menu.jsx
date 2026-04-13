// src/pages/Menu.jsx

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Menu() {
  const [foods, setFoods] = useState([]);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchFoods();
  }, []);

  const fetchFoods = async () => {
    try {
      const response = await fetch("http://127.0.0.1:5000/api/food");
      const data = await response.json();
      setFoods(data);
    } catch (error) {
      console.error(error);
    }
  };

  const addToCart = (food) => {
    let updatedCart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingItem = updatedCart.find((item) => item._id === food._id);

    if (existingItem) {
      updatedCart = updatedCart.map((item) =>
        item._id === food._id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    } else {
      updatedCart.push({ ...food, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart));

    setMessage("Item added to cart!");
    setTimeout(() => setMessage(""), 1500);
  };

  return (
    <div style={styles.container}>
      
      {/* Top Bar */}
      <div style={styles.topBar}>
        <button style={styles.button} onClick={() => navigate("/dashboard")}>
          🏠 Dashboard
        </button>

        <button style={styles.button} onClick={() => navigate("/cart")}>
          🛒 Cart
        </button>
      </div>

      <h2 style={styles.title}>Menu</h2>

      {message && <div style={styles.message}>{message}</div>}

      <div style={styles.grid}>
        {foods.map((food) => (
          <div key={food._id} style={styles.card}>
            {/* Fixed Image URL path */}
            <img 
              src={`http://127.0.0.1:5000/uploads/${food.image}`} 
              alt={food.name} 
              style={styles.image} 
            />
            
            <div style={styles.info}>
              <h3>{food.name}</h3>
              <p>{food.description}</p>
              <p style={{ fontWeight: "bold" }}>₹{food.price}</p>

              <button style={styles.addBtn} onClick={() => addToCart(food)}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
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
  title: {
    textAlign: "center",
    marginBottom: "20px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr", // Vertical stacking
    gap: "20px",
    maxWidth: "900px",
    margin: "0 auto",
  },
  card: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    display: "flex", // Flex for side-by-side image and text
    gap: "25px",
    alignItems: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  image: {
    width: "180px",
    height: "120px",
    objectFit: "cover",
    borderRadius: "10px",
    flexShrink: 0,
  },
  info: {
    textAlign: "left",
    flex: 1,
  },
  addBtn: {
    marginTop: "10px",
    padding: "10px 20px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#ff4d4f",
    color: "#fff",
    cursor: "pointer",
  },
  message: {
    textAlign: "center",
    marginBottom: "10px",
    padding: "10px",
    backgroundColor: "#d4edda",
    color: "#155724",
    borderRadius: "5px",
  },
};

export default Menu;