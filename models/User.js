const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,

  profileImage: {
    filename: String,
    path: String,
    mimetype: String,
    size: Number,
    url: String
  }
});

module.exports = mongoose.model("User", userSchema);
