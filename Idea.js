const mongoose = require("mongoose");

const ideaSchema = new mongoose.Schema({
  studentName: String,
  title: String,
  description: String,
  submittedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Idea", ideaSchema);
