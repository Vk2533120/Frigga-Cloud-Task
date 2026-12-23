const mongoose = require('mongoose');

const clueSchema = new mongoose.Schema(
  {
    kind: {
      type: String,
      required: true,
      enum: ['adjacent', 'immediatelyLeftOf', 'leftOf', 'endSeat', 'atSeat'],
    },
    a: { type: String, required: true },
    b: String,
    seat: Number,
    text: { type: String, required: true },
  },
  { _id: false }
);

const puzzleSchema = new mongoose.Schema({
  title: { type: String, required: true },
  difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'easy' },
  people: { type: [String], required: true },
  seatCount: { type: Number, required: true },
  order: { type: Number, default: 0 },
  clues: [clueSchema],
});

module.exports = mongoose.model('Puzzle', puzzleSchema);