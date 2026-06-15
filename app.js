require("dotenv").config();

const express = require("express");
const path = require("path");
const methodOverride = require("method-override");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");
const connectDb = require("./config/db");
const User = require("./models/User");

const app = express();
const port = process.env.PORT || 3000;

connectDb();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(cookieParser());

app.use(async (req, res, next) => {
  res.locals.currentUser = null;

  const token = req.cookies.token;
  if (!token) return next();

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");
    res.locals.currentUser = user;
  } catch (error) {
    res.clearCookie("token");
  }

  next();
});

app.use("/", require("./routes/authRoutes"));
app.use("/", require("./routes/postRoutes"));

app.listen(port, () => {
  console.log(`Lostfinder app listening on port ${port}`);
});
