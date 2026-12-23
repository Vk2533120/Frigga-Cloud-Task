require('dotenv').config();
const mongoose = require('mongoose');
const Puzzle = require('../models/Puzzle');

const puzzles = [
  {
    title: 'Warm-up Row', difficulty: 'easy',
    people: ['Ravi', 'Mani', 'Priya'], seatCount: 3,
    clues: [
      { kind: 'atSeat', a: 'Mani', seat: 1, text: 'Mani sits in seat 1 (the leftmost seat).' },
      { kind: 'immediatelyLeftOf', a: 'Ravi', b: 'Priya', text: 'Ravi sits immediately to the left of Priya.' },
    ],
  },
  {
    title: 'Four Friends', difficulty: 'easy',
    people: ['Anu', 'Bala', 'Cathy', 'Dev'], seatCount: 4,
    clues: [
      { kind: 'atSeat', a: 'Cathy', seat: 1, text: 'Cathy sits in seat 1.' },
      { kind: 'endSeat', a: 'Bala', text: 'Bala sits at one of the two ends.' },
      { kind: 'immediatelyLeftOf', a: 'Anu', b: 'Dev', text: 'Anu sits immediately to the left of Dev.' },
    ],
  },
  {
    title: 'Corner Seat', difficulty: 'medium',
    people: ['Eva', 'Farid', 'Gita', 'Hari'], seatCount: 4,
    clues: [
      { kind: 'endSeat', a: 'Farid', text: 'Farid sits at one of the two ends.' },
      { kind: 'leftOf', a: 'Eva', b: 'Farid', text: 'Eva sits somewhere to the left of Farid.' },
      { kind: 'immediatelyLeftOf', a: 'Gita', b: 'Hari', text: 'Gita sits immediately to the left of Hari.' },
      { kind: 'leftOf', a: 'Gita', b: 'Eva', text: 'Gita sits somewhere to the left of Eva.' },
    ],
  },
  {
    title: 'Five in a Row', difficulty: 'medium',
    people: ['Isha', 'Jai', 'Kavi', 'Lena', 'Mohan'], seatCount: 5,
    clues: [
      { kind: 'atSeat', a: 'Mohan', seat: 3, text: 'Mohan sits in the middle seat (seat 3).' },
      { kind: 'immediatelyLeftOf', a: 'Isha', b: 'Mohan', text: 'Isha sits immediately to the left of Mohan.' },
      { kind: 'immediatelyLeftOf', a: 'Mohan', b: 'Jai', text: 'Mohan sits immediately to the left of Jai.' },
      { kind: 'endSeat', a: 'Lena', text: 'Lena sits at one of the two ends.' },
      { kind: 'leftOf', a: 'Kavi', b: 'Lena', text: 'Kavi sits somewhere to the left of Lena.' },
    ],
  },
  {
    title: 'Final Row', difficulty: 'hard',
    people: ['Nila', 'Omar', 'Pooja', 'Qadir', 'Rani'], seatCount: 5,
    clues: [
      { kind: 'endSeat', a: 'Omar', text: 'Omar sits at one of the two ends.' },
      { kind: 'endSeat', a: 'Pooja', text: 'Pooja sits at one of the two ends.' },
      { kind: 'leftOf', a: 'Pooja', b: 'Omar', text: 'Pooja sits somewhere to the left of Omar.' },
      { kind: 'atSeat', a: 'Nila', seat: 3, text: 'Nila sits in the middle seat (seat 3).' },
      { kind: 'immediatelyLeftOf', a: 'Qadir', b: 'Omar', text: 'Qadir sits immediately to the left of Omar.' },
    ],
  },
];

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Puzzle.deleteMany({});
    await Puzzle.insertMany(puzzles);
    console.log(`Seeded ${puzzles.length} puzzles`);
  } catch (err) {
    console.error('Seeding failed:', err.message);
  } finally {
    await mongoose.disconnect();
  }
})();