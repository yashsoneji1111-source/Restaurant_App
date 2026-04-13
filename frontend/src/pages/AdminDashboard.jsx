// src/pages/AdminDashboard.jsx

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser || storedUser.role !== "admin") {
      navigate("/");
    } else {
      setUser(storedUser);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div style={styles.container}>
      
      {/* Top Bar */}
      <div style={styles.topBar}>
        <h2>Admin Panel</h2>

        <div style={styles.right}>
          {user && <span style={styles.user}>👑 {user.name}</span>}

          <button style={styles.logoutBtn} onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>
      </div>

      {/* Options */}
      <div style={styles.cardContainer}>
        
        <div style={styles.card} onClick={() => navigate("/admin/menu")}>
          🍔 Edit Menu
        </div>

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
    alignItems: "center",
    marginBottom: "40px",
  },
  right: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  user: {
    fontWeight: "bold",
    backgroundColor: "#fff",
    padding: "8px 15px",
    borderRadius: "20px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  logoutBtn: {
    padding: "8px 15px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#dc3545",
    color: "#fff",
    cursor: "pointer",
  },
  cardContainer: {
    display: "flex",
    justifyContent: "center",
  },
  card: {
    width: "220px",
    height: "120px",
    backgroundColor: "#fff",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "18px",
    fontWeight: "bold",
    cursor: "pointer",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
};

export default AdminDashboard;