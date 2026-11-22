const mongoose = require('mongoose');

module.exports = mongoose.model(
  'Contact',
  new mongoose.Schema(
    {
      firstName: { type: String, required: [true, 'first name required'], trim: true },
      lastName: { type: String, required: [true, 'Last name required'], trim: true },
      email: { type: String, required: [true, 'email required'], trim: true },
      phone: { type: String, trim: true },
      message: { type: String, required: [true, 'Message required'], trim: true },
    },
    { timestamps: true }
  )
);
