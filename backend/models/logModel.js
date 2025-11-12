const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const logSchema = new Schema({
  version: String,
  message: String,
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Log", logSchema);
