require("dotenv").config();
const connectDB = require("../config/db");
const User = require("../models/User");
const Plant = require("../models/Plant");
const Product = require("../models/Product");
const bcrypt = require("bcryptjs");

const seed = async () => {
  await connectDB(process.env.MONGO_URI);

  await User.deleteMany();
  await Plant.deleteMany();
  await Product.deleteMany();

  const hashed = await bcrypt.hash("password123", 10);

  const user1 = await User.create({
    name: "Asha",
    email: "asha@example.com",
    password: hashed,
    city: "Delhi"
  });

  await Plant.create([
    { name: "Money Plant", type: "Indoor", city: "Delhi", owner: user1._id },
    { name: "Tulsi", type: "Herb", city: "Delhi", owner: user1._id }
  ]);

  await Product.create([
    { name: "Clay Pot", price: 120, type: "Pot", city: "Delhi", seller: user1._id }
  ]);

  console.log("Seed done");
  process.exit();
};

seed();
