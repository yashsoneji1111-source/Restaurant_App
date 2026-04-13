// routes/orderRoutes.js

const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const Food = require("../models/Food");
const { protect, admin } = require("../middleware/authMiddleware");

// =======================
// @route   POST /api/order
// @desc    Place an order
// =======================
router.post("/", protect, async (req, res) => {
  try {
    const { userId, items } = req.body;

    let totalPrice = 0;

    // Calculate total price
    for (let item of items) {
      const food = await Food.findById(item.food);

      if (!food) {
        return res.status(404).json({ message: "Food item not found" });
      }

      totalPrice += food.price * item.quantity;
    }

    const order = new Order({
      user: userId,
      items,
      totalPrice,
    });

    await order.save();

    res.status(201).json({
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

// =======================
// @route   GET /api/order
// @desc    Get all orders (Admin)
// =======================
router.get("/", protect, admin, async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("items.food", "name price");

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

// =======================
// @route   GET /api/order/:userId
// @desc    Get orders of a specific user
// =======================
router.get("/:userId", protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.params.userId })
      .populate("items.food", "name price");

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

module.exports = router;