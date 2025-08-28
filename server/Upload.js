const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
  username: String,
  details: String,
  cost: Number,
  pdf: String, // assuming you'll store the filename or base64 string
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Note', noteSchema);
