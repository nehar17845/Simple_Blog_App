const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  image: String,
  content: String,
});

module.exports = mongoose.model("User", UserSchema);
