require("dotenv/config");
const mongoose = require("mongoose");
const User = require("./models/User");
const bcrypt = require("bcryptjs");

async function connect() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("connected");
    const admin = await User.findOne({ email: process.env.ADMIN_EMAIL });
    if (admin) {
      console.log("admin already exist");
    } else {
      const password = await bcrypt.hash(process.env.ADMIN_PASSWORD, 10);
      await User.create({
        name: "Admin",
        email: process.env.ADMIN_EMAIL,
        password: password,
        role: "admin",
      });
      console.log("admin created");
    }
  } catch (err) {
    console.error(err.message);
  } finally {
    await mongoose.disconnect();
    console.log("MongoDB disconnected");
  }
}

connect();
