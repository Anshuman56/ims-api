require("dotenv/config");

const express = require("express");
const { default: mongoose } = require("mongoose");
const User = require("./models/User");

const app = express();

app.get("/", (req, res) => {
  return res.json({ message: "IMS API running" });
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "bad input" });
  }
  const user = await User.find({ email: email });
  if (!user) {
    return res.status(401).json({ message: "Invalid email or password" });
  }
  const userPassword = user[0].password;
  const compare = await bcrypt.compare(password, userPassword);
});

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("mongoDB connected");
  } catch (err) {
    console.error(err.message);
  }
}

connectDB();

app.listen(process.env.PORT, () => {
  console.log("project is running on " + process.env.PORT);
});
