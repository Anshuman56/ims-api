const jwt = require("jsonwebtoken");
const User = require("../models/User");
require("dotenv/config");
async function protect(req, res, next) {
  if (!req.headers.authorization || req.headers.authorization[0] !== "Bearer")
    return res.status(401).json({ error: "No authorization token" });
  const token = req.headers.authorization.split(" ")[1];
  try {
    const verify = jwt.verify(token, process.env.MY_SECRET);

    req.user = await User.findOne({ _id: verify.user }).select("-password");
    next();
  } catch (err) {
    return res.status(401).json({ error: "request invalid" });
  }
}

module.exports = protect;
