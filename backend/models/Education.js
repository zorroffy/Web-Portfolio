const mongoose = require('mongoose');

module.exports = mongoose.model('Education',
  new mongoose.Schema(
    {

      title: { type: String, required: [true, 'title required'], trim: true },
      firstName: { type: String, trim: true },
      lastName: { type: String, trim: true },
      email: { type: String, trim: true },
      completion: { type: Date, required: [true, 'Completion date required'] },
      description: { type: String, trim: true },
    },
    { timestamps: true }
  )
);
