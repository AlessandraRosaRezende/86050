const mongoose = require('mongoose');
const { hashPassword } = require('../utils/auth');

const userSchema = new mongoose.Schema({
  first_name: { type: String },
  last_name: { type: String },
  email: { type: String },
  role: { type: String, default: 'user' },
  password: { type: String },
});

userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  this.password = await hashPassword(this.password);
  next();
});

module.exports = mongoose.model('User', userSchema);
