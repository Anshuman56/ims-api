require("dotenv/config");

const express = require("express");
const { default: mongoose } = require("mongoose");
const app = express();

app.get("/", (req, res) => {
  return res.json({ message: "IMS API running" });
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
