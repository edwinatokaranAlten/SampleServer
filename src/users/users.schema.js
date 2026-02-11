const mongoose = require('mongoose');

class Users {}
const UsersSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    first_name: { type: String, required: true, trim: true },
    last_name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true },
    admin: { type: Boolean, default: false },
  },
  { timestamps: true },
);

module.exports = { Users, UsersSchema };