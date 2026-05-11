const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  identifier: { type: String, required: true, unique: true }, // will store "id"
  password: { type: String, required: true }, // hashed password
});

module.exports = mongoose.model('User', UserSchema);
