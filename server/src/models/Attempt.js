const mongoose = require('mongoose');

const attemptSchema = new mongoose.Schema(
  {
    puzzle: { type: mongoose.Schema.Types.ObjectId, ref: 'Puzzle', required: true },
    arrangement: [String],
    correct: Boolean,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Attempt', attemptSchema);