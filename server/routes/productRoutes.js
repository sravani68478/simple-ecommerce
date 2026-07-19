const express = require("express");

const router = express.Router();

const {
  addProduct,
  getProducts,
  getSingleProduct,
  deleteProduct,
} = require("../controllers/productController");

const protect = require("../middleware/authMiddleware");

// Public Routes
router.get("/", getProducts);
router.get("/:id", getSingleProduct);

// Protected Routes
router.post("/", protect, addProduct);
router.delete("/:id", protect, deleteProduct);

module.exports = router;
