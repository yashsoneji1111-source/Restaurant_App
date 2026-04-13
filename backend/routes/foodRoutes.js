// routes/foodRoutes.js

const express = require("express");
const router = express.Router();
const Food = require("../models/Food");
const multer = require("multer");
const path = require("path");
const { protect, admin } = require("../middleware/authMiddleware");

// =======================
// 📸 Multer Setup
// =======================
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage: storage });

// =======================
// @route   POST /api/food
// =======================
router.post("/", protect, admin, upload.single("image"), async (req, res) => {
  try {
    const { name, description, price, category } = req.body;

    const image = req.file ? req.file.filename : "";

    const food = new Food({
      name,
      description,
      price,
      image,
      category,
    });

    await food.save();

    res.status(201).json({
      message: "Food item added successfully",
      food,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

// =======================
// @route   GET /api/food
// =======================
router.get("/", async (req, res) => {
  try {
    const foods = await Food.find();
    res.json(foods);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

// =======================
// @route   PUT /api/food/:id
// =======================
router.put("/:id", protect, admin, upload.single("image"), async (req, res) => {
  try {
    const { name, description, price, category } = req.body;

    const updateData = {
      name,
      description,
      price,
      category,
    };

    if (req.file) {
      updateData.image = req.file.filename;
    }

    const updatedFood = await Food.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!updatedFood) {
      return res.status(404).json({ message: "Food item not found" });
    }

    res.json({
      message: "Food item updated successfully",
      food: updatedFood,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

// =======================
// @route   DELETE /api/food/:id
// =======================
router.delete("/:id", protect, admin, async (req, res) => {
  try {
    const food = await Food.findByIdAndDelete(req.params.id);

    if (!food) {
      return res.status(404).json({ message: "Food item not found" });
    }

    res.json({ message: "Food item deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

module.exports = router;