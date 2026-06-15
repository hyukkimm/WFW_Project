const express = require("express");
const router = express.Router();

const { getLogin, getRegister, registerUser, loginUser, logout } = require("../controllers/authController");

router.route("/login")
  .get(getLogin)
  .post(loginUser);

router.route("/register")
  .get(getRegister)
  .post(registerUser);

router.route("/logout")
  .get(logout);

module.exports = router;
