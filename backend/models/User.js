const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  airtableUserId: String,
  profile: Object,
  accessToken: String,
  refreshToken: String,
  lastLogin: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
