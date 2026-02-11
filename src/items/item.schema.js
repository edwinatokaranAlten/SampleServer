const mongoose = require('mongoose');

class Item {}
const ItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    done: { type: Boolean, default: false },
  },
  { timestamps: true },
);

module.exports = { Item, ItemSchema };