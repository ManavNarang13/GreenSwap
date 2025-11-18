const express = require("express");
const multer = require("multer");
const Plant = require("../models/Plant");
const auth = require("../middleware/auth");

const router = express.Router();

// local image upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

// CREATE plant
router.post("/", auth, upload.single("image"), async (req, res) => {
  try {
    const plant = await Plant.create({
      name: req.body.name,
      description: req.body.description,
      type: req.body.type,
      city: req.body.city,
      image: req.file ? req.file.path : null,
      owner: req.user._id
    });

    res.json(plant);
  } catch (err) {
    res.status(500).json({ message: "Error creating plant" });
  }
});

// GET all plants
router.get("/", async (req, res) => {
  try {
    const plants = await Plant.find().populate("owner", "name city");
    res.json(plants);
  } catch {
    res.status(500).json({ message: "Error fetching plants" });
  }
});

// GET single
router.get("/:id", async (req, res) => {
  try {
    const plant = await Plant.findById(req.params.id).populate("owner", "name city");
    res.json(plant);
  } catch {
    res.status(500).json({ message: "Error fetching plant" });
  }
});

module.exports = router;
