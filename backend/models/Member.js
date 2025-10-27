const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const memberSchema = new Schema({
  email: { type: String, required: true },
  name: { type: String, required: true },
  password: { type: String, required: true },
  YOB: { type: Number, required: true },
  gender: { type: String, required: true },
  isAdmin: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model("Members", memberSchema);
