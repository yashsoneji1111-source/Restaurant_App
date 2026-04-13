// src/pages/AdminMenu.jsx

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminMenu() {
  const navigate = useNavigate();

  const [foods, setFoods] = useState([]);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState(null); 

  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user || user.role !== "admin") {
      navigate("/");
    }

    fetchFoods();
  }, []);

  const fetchFoods = async () => {
    try {
      const res = await fetch("http://127.0.0.1:5000/api/food");
      const data = await res.json();
      setFoods(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async () => {
    try {
      const url = editingId
        ? `http://127.0.0.1:5000/api/food/${editingId}`
        : "http://127.0.0.1:5000/api/food";

      const method = editingId ? "PUT" : "POST";

      const formData = new FormData();
      formData.append("name", name);
      formData.append("price", price);
      formData.append("description", description);
      formData.append("category", category);

      if (image) {
        formData.append("image", image);
      }

      const token = localStorage.getItem("token");

      const res = await fetch(url, {
        method: method,
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        setMessage(
          editingId ? "Item updated successfully!" : "Item added successfully!"
        );

        setName("");
        setPrice("");
        setDescription("");
        setCategory("");
        setImage(null);
        setEditingId(null);

        fetchFoods();
      } else {
        setMessage(data.message || "Operation failed");
      }
    } catch (err) {
      console.error(err);
      setMessage("Error processing request");
    }
  };

  const handleEdit = (food) => {
    setName(food.name);
    setPrice(food.price);
    setDescription(food.description);
    setCategory(food.category);
    setImage(null);
    setEditingId(food._id);
  };

  const deleteFood = async (id) => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch(`http://127.0.0.1:5000/api/food/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        setMessage("Item deleted");
        fetchFoods();
      } else {
        setMessage("Failed to delete");
      }
    } catch (err) {
      console.error(err);
      setMessage("Error deleting");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.topBar}>
        <button style={styles.button} onClick={() => navigate("/admin")}>
          Dashboard
        </button>
      </div>

      <h2>Manage Menu</h2>

      {message && <div style={styles.message}>{message}</div>}

      <div style={styles.form}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
        />

        <input
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={styles.input}
        />

        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={styles.input}
        />

        <input
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={styles.input}
        />

        <input
          type="file"
          onChange={(e) => setImage(e.target.files[0])}
          style={styles.input}
        />

        <button style={styles.addBtn} onClick={handleSubmit}>
          {editingId ? "Update Item" : "Add Item"}
        </button>
      </div>

      <div style={styles.grid}>
        {foods.map((food) => (
          <div key={food._id} style={styles.card}>
            <img
              src={`http://127.0.0.1:5000/uploads/${food.image}`}
              alt={food.name}
              style={styles.image}
            />

            <div style={styles.info}>
              <h3>{food.name}</h3>
              <p>{food.description}</p>
              <p><strong>Price:</strong> ₹{food.price}</p>
              <p><strong>Category:</strong> {food.category}</p>

              <div style={{ marginTop: "10px" }}>
                <button
                  style={styles.editBtn}
                  onClick={() => handleEdit(food)}
                >
                  Edit
                </button>

                <button
                  style={styles.deleteBtn}
                  onClick={() => deleteFood(food._id)}
                >
                  Delete
                </button>
              </div>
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
  form: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    marginBottom: "20px",
  },
  input: {
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  addBtn: {
    padding: "8px 15px",
    backgroundColor: "#28a745",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "20px",
    maxWidth: "900px",
    margin: "0 auto",
  },
  card: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    display: "flex",
    gap: "25px",
    alignItems: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  image: {
    width: "180px",
    height: "120px",
    objectFit: "cover",
    borderRadius: "8px",
    flexShrink: 0,
  },
  info: {
    textAlign: "left",
    flex: 1,
  },
  editBtn: {
    marginRight: "5px",
    padding: "6px 12px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  deleteBtn: {
    padding: "6px 12px",
    backgroundColor: "#dc3545",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  message: {
    marginBottom: "10px",
    padding: "10px",
    borderRadius: "5px",
    backgroundColor: "#d4edda",
    color: "#155724",
  },
};

export default AdminMenu;