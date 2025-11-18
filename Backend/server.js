require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");

const app = express();
const PORT = process.env.PORT || 5000;

// connect database
connectDB(process.env.MONGO_URI);

// middlewares
app.use(cors());
app.use(express.json());

// serve uploaded images
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// routes
app.use("/auth", require("./routes/auth"));
app.use("/plants", require("./routes/plants"));
app.use("/products", require("./routes/products"));

// base route
app.get("/", (req, res) => {
  res.send("GreenSwap API running");
});

// start server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
