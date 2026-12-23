// Clue shorthand:
//   ['at',   A, seat]  A sits in that seat number (1 = leftmost)
//   ['end',  A]        A sits at one of the two ends
//   ['imm',  A, B]     A sits immediately to the left of B
//   ['left', A, B]     A sits somewhere to the left of B
//   ['adj',  A, B]     A sits next to B
const KIND = { at: 'atSeat', end: 'endSeat', imm: 'immediatelyLeftOf', left: 'leftOf', adj: 'adjacent' };

const TEXT = {
  at: (a, n) => `${a} sits in seat ${n}.`,
  end: (a) => `${a} sits at one of the two ends.`,
  imm: (a, b) => `${a} sits immediately to the left of ${b}.`,
  left: (a, b) => `${a} sits somewhere to the left of ${b}.`,
  adj: (a, b) => `${a} sits next to ${b}.`,
};

function buildClue([code, a, x]) {
  if (code === 'at') return { kind: KIND.at, a, seat: x, text: TEXT.at(a, x) };
  if (code === 'end') return { kind: KIND.end, a, text: TEXT.end(a) };
  return { kind: KIND[code], a, b: x, text: TEXT[code](a, x) };
}

const puzzle = (title, difficulty, people, clues) => ({
  title,
  difficulty,
  people,
  seatCount: people.length,
  clues: clues.map(buildClue),
});

const list = [
  // ---------- EASY ----------
  puzzle('Warm-up Row', 'easy', ['Ravi', 'Mani', 'Priya'],
    [['at', 'Mani', 1], ['imm', 'Ravi', 'Priya']]),
  puzzle('Four Friends', 'easy', ['Anu', 'Bala', 'Cathy', 'Dev'],
    [['at', 'Cathy', 1], ['end', 'Bala'], ['imm', 'Anu', 'Dev']]),
  puzzle('Three Neighbours', 'easy', ['Arun', 'Bina', 'Chitra'],
    [['at', 'Chitra', 1], ['left', 'Arun', 'Bina']]),
  puzzle('Window Seats', 'easy', ['Dinesh', 'Esha', 'Farhan'],
    [['end', 'Dinesh'], ['imm', 'Farhan', 'Esha'], ['left', 'Dinesh', 'Farhan']]),
  puzzle('Quiet Row', 'easy', ['Gopal', 'Hema', 'Imran', 'Jaya'],
    [['at', 'Gopal', 4], ['imm', 'Hema', 'Imran'], ['left', 'Jaya', 'Hema']]),
  puzzle('Pair Up', 'easy', ['Kiran', 'Latha', 'Mohan', 'Nisha'],
    [['end', 'Mohan'], ['adj', 'Mohan', 'Nisha'], ['left', 'Kiran', 'Latha'], ['left', 'Nisha', 'Kiran']]),
  puzzle('Tea Time', 'easy', ['Om', 'Padma', 'Qureshi', 'Rekha'],
    [['end', 'Padma'], ['adj', 'Padma', 'Om'], ['at', 'Rekha', 2]]),
  puzzle('Bus Queue', 'easy', ['Sita', 'Tarun', 'Uma', 'Vijay'],
    [['left', 'Uma', 'Vijay'], ['left', 'Vijay', 'Sita'], ['left', 'Sita', 'Tarun']]),

  // ---------- MEDIUM ----------
  puzzle('Corner Seat', 'medium', ['Eva', 'Farid', 'Gita', 'Hari'],
    [['end', 'Farid'], ['left', 'Eva', 'Farid'], ['imm', 'Gita', 'Hari'], ['left', 'Gita', 'Eva']]),
  puzzle('Five in a Row', 'medium', ['Isha', 'Jai', 'Kavi', 'Lena', 'Mohan'],
    [['at', 'Mohan', 3], ['imm', 'Isha', 'Mohan'], ['imm', 'Mohan', 'Jai'], ['end', 'Lena'], ['left', 'Kavi', 'Lena']]),
  puzzle('Cinema Night', 'medium', ['Anand', 'Bhavya', 'Charan', 'Divya', 'Elan'],
    [['at', 'Elan', 3], ['imm', 'Anand', 'Elan'], ['adj', 'Bhavya', 'Elan'], ['left', 'Divya', 'Charan']]),
  puzzle('Coffee Table', 'medium', ['Gita', 'Hari', 'Indu', 'Jeeva'],
    [['adj', 'Hari', 'Indu'], ['end', 'Gita'], ['at', 'Jeeva', 2], ['left', 'Hari', 'Indu']]),
  puzzle('Book Club', 'medium', ['Kamal', 'Lakshmi', 'Manoj', 'Nandini', 'Oviya'],
    [['end', 'Lakshmi'], ['end', 'Nandini'], ['left', 'Nandini', 'Lakshmi'], ['imm', 'Kamal', 'Oviya'], ['adj', 'Manoj', 'Oviya']]),
  puzzle('Road Trip', 'medium', ['Pavan', 'Rhea', 'Sanjay', 'Tara', 'Uday'],
    [['at', 'Rhea', 3], ['adj', 'Pavan', 'Rhea'], ['left', 'Tara', 'Pavan'], ['end', 'Sanjay'], ['imm', 'Uday', 'Sanjay']]),
  puzzle('Team Photo', 'medium', ['Vani', 'Waseem', 'Xavier', 'Yamini', 'Zoya'],
    [['imm', 'Zoya', 'Vani'], ['left', 'Xavier', 'Zoya'], ['at', 'Waseem', 4], ['adj', 'Yamini', 'Waseem']]),
  puzzle('Study Group', 'medium', ['Aditi', 'Bharat', 'Chetan', 'Deepa'],
    [['adj', 'Aditi', 'Bharat'], ['adj', 'Bharat', 'Chetan'], ['left', 'Chetan', 'Aditi'], ['at', 'Deepa', 1]]),
  puzzle('Train Compartment', 'medium', ['Ela', 'Fathima', 'Giri', 'Harini', 'Ilan'],
    [['at', 'Harini', 5], ['imm', 'Ilan', 'Fathima'], ['left', 'Giri', 'Ela'], ['adj', 'Ela', 'Ilan'], ['end', 'Giri']]),
  puzzle('Wedding Bench', 'medium', ['Jagan', 'Kavya', 'Lokesh', 'Meena', 'Naveen'],
    [['end', 'Jagan'], ['end', 'Kavya'], ['left', 'Kavya', 'Jagan'], ['left', 'Naveen', 'Lokesh'], ['imm', 'Lokesh', 'Meena']]),
  puzzle('Cricket Practice', 'medium', ['Omkar', 'Priya', 'Quincy', 'Ritu', 'Suresh'],
    [['at', 'Quincy', 2], ['adj', 'Omkar', 'Quincy'], ['imm', 'Ritu', 'Suresh'], ['end', 'Priya'], ['left', 'Omkar', 'Priya']]),

  // ---------- HARD ----------
  puzzle('Final Row', 'hard', ['Nila', 'Omar', 'Pooja', 'Qadir', 'Rani'],
    [['end', 'Omar'], ['end', 'Pooja'], ['left', 'Pooja', 'Omar'], ['at', 'Nila', 3], ['imm', 'Qadir', 'Omar']]),
  puzzle('Classroom Row', 'hard', ['Alok', 'Bela', 'Chirag', 'Disha', 'Eshan', 'Farida'],
    [['end', 'Eshan'], ['left', 'Disha', 'Eshan'], ['imm', 'Alok', 'Farida'], ['imm', 'Chirag', 'Bela'], ['left', 'Farida', 'Chirag'], ['left', 'Disha', 'Alok']]),
  puzzle('Film Premiere', 'hard', ['Gautham', 'Hasini', 'Irfan', 'Jyoti', 'Karthik', 'Leela'],
    [['at', 'Leela', 3], ['imm', 'Irfan', 'Leela'], ['adj', 'Gautham', 'Leela'], ['end', 'Jyoti'], ['left', 'Karthik', 'Hasini'], ['adj', 'Hasini', 'Gautham']]),
  puzzle('Panel Discussion', 'hard', ['Madhan', 'Nithya', 'Oorvi', 'Pranav', 'Ramya'],
    [['imm', 'Madhan', 'Oorvi'], ['adj', 'Ramya', 'Madhan'], ['left', 'Pranav', 'Ramya'], ['end', 'Nithya'], ['left', 'Ramya', 'Nithya']]),
  puzzle('Concert Front Row', 'hard', ['Sanjana', 'Thilak', 'Usha', 'Varun', 'Wasim', 'Yazhini'],
    [['end', 'Usha'], ['end', 'Varun'], ['left', 'Usha', 'Varun'], ['imm', 'Wasim', 'Sanjana'], ['adj', 'Yazhini', 'Sanjana'], ['left', 'Sanjana', 'Thilak']]),
  puzzle('Library Bench', 'hard', ['Zaid', 'Aarav', 'Bhoomi', 'Charu', 'Dhruv', 'Esther'],
    [['imm', 'Charu', 'Aarav'], ['left', 'Esther', 'Charu'], ['imm', 'Dhruv', 'Zaid'], ['adj', 'Aarav', 'Dhruv'], ['end', 'Bhoomi'], ['left', 'Esther', 'Bhoomi']]),
  puzzle('Stadium Stand', 'hard', ['Lavanya', 'Murali', 'Nikhil', 'Padmini', 'Rohan', 'Sheela'],
    [['end', 'Nikhil'], ['imm', 'Murali', 'Nikhil'], ['adj', 'Lavanya', 'Murali'], ['left', 'Rohan', 'Padmini'], ['left', 'Padmini', 'Sheela']]),
  puzzle('Bus Back Seat', 'hard', ['Ugesh', 'Vimal', 'Wilma', 'Xena', 'Yusuf', 'Zara'],
    [['imm', 'Yusuf', 'Zara'], ['imm', 'Wilma', 'Ugesh'], ['adj', 'Vimal', 'Zara'], ['left', 'Vimal', 'Wilma'], ['end', 'Xena'], ['left', 'Xena', 'Yusuf']]),
  puzzle('Interview Panel', 'hard', ['Abinaya', 'Balaji', 'Chitra', 'Deva', 'Eswari', 'Gokul'],
    [['at', 'Abinaya', 3], ['adj', 'Deva', 'Abinaya'], ['imm', 'Eswari', 'Chitra'], ['end', 'Balaji'], ['left', 'Gokul', 'Deva'], ['left', 'Eswari', 'Balaji']]),
  puzzle('Award Ceremony', 'hard', ['Harsha', 'Indira', 'Jothi', 'Kumar', 'Lalitha', 'Mukesh'],
    [['end', 'Indira'], ['left', 'Kumar', 'Indira'], ['imm', 'Harsha', 'Lalitha'], ['adj', 'Kumar', 'Lalitha'], ['left', 'Jothi', 'Harsha'], ['left', 'Mukesh', 'Jothi']]),
  puzzle('Garden Bench', 'hard', ['Nanda', 'Pooja', 'Rajesh', 'Sudha', 'Tejas', 'Vinoth'],
    [['end', 'Tejas'], ['end', 'Rajesh'], ['left', 'Tejas', 'Rajesh'], ['adj', 'Nanda', 'Tejas'], ['adj', 'Vinoth', 'Nanda'], ['imm', 'Pooja', 'Sudha']]),
];

// `order` keeps the list easy -> hard in the app
module.exports = list.map((p, i) => ({ ...p, order: i }));