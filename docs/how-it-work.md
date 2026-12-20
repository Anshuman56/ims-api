1. Comment out the line that lets the app read JSON → log in. What happens?

- It will not read the req.body json. So it will assign null in that value. So you can't access the email and password destructed value.

2. Get a token. Change JWT_SECRET, restart, and call /me with the old token.

- It will give an error like it's a invalid token. it will verity with the secret if it will not match that error show.

3. Delete next() from protect → call /me.

- it just processing and not give me any error. Like it stuck in that particular step.

4. Delete .select("-password") → call /me. What leaks?

- Without the .select("-password") it will add the password field in the user with the hash password.

require("dotenv/config");

- This line give access to the env variables. The require is common js syntax for importing a package. And I don't know what /config mean.

const express = require("express");
const { default: mongoose } = require("mongoose");
const User = require("./models/User");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

- This give the access to express package. And mongoose package User module jwt package and bcrypt package for hashing.

const app = express();
app.use(express.json());

- I don't know what app part do did it call the express function and store that value in app or some thing. But after that app.use(express.json()) is use for read the request body.

async function protect(req, res, next) {
if (
!req.headers.authorization ||
!req.headers.authorization.startsWith("Bearer ")
)
return res.status(401).json({ error: "No authorization token" });
const token = req.headers.authorization.split(" ")[1];
try {
const verify = jwt.verify(token, process.env.JWT_SECRET);

    req.user = await User.findOne({ _id: verify.userId });
    next();

} catch (err) {
return res.status(401).json({ error: "request invalid" });
}
}

- This is the middle ware part where it will check the user has a token or not and it is verify that token withe the secret and find the user and send that user to the in the request body. if anything wrong with the token it will throw an error.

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
const token = jwt.sign({ userId: user.\_id }, process.env.JWT_SECRET, {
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

- These code are for connecting to DB and and two get routes and one post route where you can enter the email and password and after login they will generate a token and when they get that token in the header you will access the protected routes.

const { default: mongoose, model, Model } = require("mongoose");

const userSchema = new mongoose.Schema({
name: { type: String, required: true },
email: { type: String, required: true, unique: true, lowercase: true },
password: { type: String, required: true },
role: { type: String, enum: ["intern", "admin"], default: "intern" },
});

const User = new mongoose.model("User", userSchema);
module.exports = User;

- This think will create a blue print fo the user schema and it will exports as User.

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

- This think create an admin user with the password and email you provide in env variable.
