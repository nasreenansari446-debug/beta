
const mongoose = require("mongoose");

const freelancerSchema = new mongoose.Schema({
  name: String,
  email: String,
  mobile: String,
  profession: String,
  skills: String,
  bio: String,
  passkey: String,   // Added passkey
});

module.exports = mongoose.model("Freelancer", freelancerSchema);
