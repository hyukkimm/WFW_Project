const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, trim: true, maxlength: 50 },
  password: { type: String, required: true },
  name: { type: String, required: true, maxlength: 20 },
  phone: { type: String, required: true, maxlength: 15 },
  email: { type: String, required: true, unique: true, maxlength: 50 }
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
