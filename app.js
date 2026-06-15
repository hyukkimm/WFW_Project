require("dotenv").config();

const express = require("express");
const path = require("path");
const methodOverride = require("method-override");
const cookieParser = require("cookie-parser");
const connectDb = require("./config/db");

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

app.use("/", require("./routes/authRoutes"));
app.use("/", require("./routes/postRoutes"));

app.listen(port, () => {
  console.log(`Lostfinder app listening on port ${port}`);
});
