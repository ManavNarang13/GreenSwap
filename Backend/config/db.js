const mongoose = require("mongoose");

const connectDB = async (uri) => {
  try {
    console.log("🔍 Connecting to MongoDB...");
    console.log("🌐 URI =", uri); // debug

    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });

    console.log("✅ MongoDB connected successfully!");
  } catch (err) {
    console.log("❌ MongoDB CONNECTION ERROR:");
    console.error(err);
    process.exit(1);
  }
};

module.exports = connectDB;
