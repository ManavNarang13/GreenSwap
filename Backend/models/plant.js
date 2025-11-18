const mongoose = require("mongoose");

const PlantSchema = new mongoose.Schema(
  {
    name: String,
    description: String,
    type: String,
    city: String,
    image: String,
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Plant", PlantSchema);
