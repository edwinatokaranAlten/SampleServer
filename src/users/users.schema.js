const mongoose = require('mongoose');

class Users {}

// Counter collection to auto-increment numeric ids
const CounterSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  seq: { type: Number, default: 0 },
});

const Counter = mongoose.models.Counter || mongoose.model('Counter', CounterSchema);

const UsersSchema = new mongoose.Schema(
  {
    id: { type: Number, unique: true, index: true },
    first_name: { type: String, required: true, trim: true },
    last_name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true },
    admin: { type: Boolean, default: false },
  },
  { timestamps: true },
);

// Auto-increment id on new documents
UsersSchema.pre('save', function (next) {
  if (!this.isNew || this.id != null) return next();
  Counter.findOneAndUpdate(
    { _id: 'users_id' },
    { $inc: { seq: 1 } },
    { upsert: true, returnDocument: 'after' },
  )
    .then((counter) => {
      this.id = counter.seq;
      next();
    })
    .catch((err) => next(err));
});

module.exports = { Users, UsersSchema };
