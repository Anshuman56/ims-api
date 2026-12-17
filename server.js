require("dotenv/config");

const express = require("express");
const { default: mongoose } = require("mongoose");
const User = require("./models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const app = express();
app.use(express.json());

async function protect(req, res, next) {
  if (
    !req.headers.authorization ||
    !req.headers.authorization.startsWith("Bearer ")
  )
    return res.status(401).json({ error: "No authorization token" });
  const token = req.headers.authorization.split(" ")[1];
  try {
    const verify = jwt.verify(token, process.env.JWT_SECRET);

    req.user = await User.findOne({ _id: verify.userId }).select("-password");
    next();
  } catch (err) {
    return res.status(401).json({ error: "request invalid" });
  }
}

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

app.get("/api/auth/me", protect, (req, res) => {
  return res.status(200).json(req.user);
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
