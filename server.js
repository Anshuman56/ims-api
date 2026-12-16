require("dotenv/config");

const express = require("express");
const { default: mongoose } = require("mongoose");
const User = require("./models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  return res.json({ message: "IMS API running" });
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(req.body);
    if (!email || !password) {
      return res.status(400).json({ message: "bad input" });
    }
    const user = await User.findOne({ email: email });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    const userPassword = user.password;
    const compare = await bcrypt.compare(password, userPassword);
    if (!compare) {
      return res.status(401).json({ message: "Invalid email or password" });
    } else {
      const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
        expiresIn: "7d",
      });
      return res.status(200).json({
        token: token,
        name: user.name,
        email: email,
        role: user.role,
      });
    }
  } catch (err) {
    console.error(err.message);
  }
});

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("mongoDB connected");
    app.listen(process.env.PORT, () => {
      console.log("project is running on " + process.env.PORT);
    });
  } catch (err) {
    console.error(err.message);
  }
}

connectDB();
