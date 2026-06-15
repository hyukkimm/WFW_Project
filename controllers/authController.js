require("dotenv").config();

const asyncHandler = require("express-async-handler");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const jwtSecret = process.env.JWT_SECRET;

const getLogin = (req, res) => {
  res.render("auth/login", { title: "로그인", error: null });
};

const getRegister = (req, res) => {
  res.render("auth/register", { title: "회원가입", error: null });
};

const registerUser = asyncHandler(async (req, res) => {
  const { username, password, password2, name, phone, email } = req.body;

  if (!username || !password || !password2 || !name || !phone || !email) {
    return res.render("auth/register", { title: "회원가입", error: "모든 항목을 입력하세요." });
  }

  if (password !== password2) {
    return res.render("auth/register", { title: "회원가입", error: "비밀번호가 서로 다릅니다." });
  }

  const duplicatedUsername = await User.findOne({ username });
  if (duplicatedUsername) {
    return res.render("auth/register", { title: "회원가입", error: "이미 사용 중인 아이디입니다." });
  }

  const duplicatedEmail = await User.findOne({ email });
  if (duplicatedEmail) {
    return res.render("auth/register", { title: "회원가입", error: "이미 사용 중인 이메일입니다." });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await User.create({ username, password: hashedPassword, name, phone, email });

  res.redirect("/login");
});

const loginUser = asyncHandler(async (req, res) => {
  const { username, password } = req.body;

  const user = await User.findOne({ username });
  if (!user) {
    return res.render("auth/login", { title: "로그인", error: "일치하는 사용자가 없습니다." });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.render("auth/login", { title: "로그인", error: "비밀번호가 일치하지 않습니다." });
  }

  const token = jwt.sign({ id: user._id }, jwtSecret, { expiresIn: "1h" });

  res.cookie("token", token, { httpOnly: true });
  res.redirect("/posts");
});

const logout = (req, res) => {
  res.clearCookie("token");
  res.redirect("/");
};

module.exports = { getLogin, getRegister, registerUser, loginUser, logout };
