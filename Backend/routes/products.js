const express = require("express");
const multer = require("multer");
const Product = require("../models/Product");
const auth = require("../middleware/auth");

const router = express.Router();

// local image upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

// CREATE product
router.post("/", auth, upload.single("image"), async (req, res) => {
  try {
    const product = await Product.create({
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      type: req.body.type,
      city: req.body.city,
      image: req.file ? req.file.path : null,
      seller: req.user._id
    });

    res.json(product);
  } catch (err) {
    res.status(500).json({ message: "Error creating product" });
  }
});

// GET all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find().populate("seller", "name city");
    res.json(products);
  } catch {
    res.status(500).json({ message: "Error fetching products" });
  }
});

// GET single product
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate("seller", "name city");
    res.json(product);
  } catch {
    res.status(500).json({ message: "Error fetching product" });
  }
});

module.exports = router;
