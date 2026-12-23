# Seating Arrangement Puzzles

A full-stack MERN web app for practising **seating-arrangement reasoning questions**, the kind found in aptitude and competitive exams. Students read the clues, drag people into seats, submit, and get instant feedback showing which clues they broke. Accounts and a progress dashboard let them track what they have solved.

> Built as the Frigga Cloud Software Developer Intern technical assessment.

## The problem it solves

Reasoning practice usually means pen, paper and an answer key. Here the student arranges the seats directly on screen, the server checks the answer against the clues (not against one stored answer), and the dashboard shows progress over time.

## Features

- **30 puzzles** in three difficulty levels (8 easy, 11 medium, 11 hard), with 3 to 6 people each
- **Drag and drop seating**: drag people into seats, drop onto an occupied seat to swap, drag back to the "People" box to unseat
- **Server-side answer checking**: every clue is evaluated, and the clues that failed are highlighted in red
- **Retry** after a wrong answer; success message after a correct one
- **Register / login** with hashed passwords and JWT sessions that survive a page refresh
- **Progress dashboard**: puzzles solved, total attempts, accuracy, and a per-puzzle table (attempts, status, last attempt) with Play/Replay buttons
- **Validation and error handling** on both sides (see [Error handling](#error-handling))
- **Seed script that proves every puzzle has exactly one solution** before saving anything

## Technologies used

| Layer | Tools |
|---|---|
| Database | MongoDB, Mongoose |
| Backend | Node.js, Express.js, `bcryptjs`, `jsonwebtoken`, `cors`, `dotenv`, `nodemon` |
| Frontend | React (Vite), plain CSS, HTML5 drag and drop, React Context for auth |
| Testing | Jest (unit tests), Thunder Client (API tests), manual UI checklist |
| AI tool | Code0 VS Code extension |

## Application architecture

```
┌────────────────────┐   HTTP / JSON    ┌──────────────────────┐   Mongoose   ┌───────────┐
│  React (Vite)      │ ───────────────► │  Express API         │ ───────────► │  MongoDB  │
│  localhost:5173    │ ◄─────────────── │  localhost:5000      │ ◄─────────── │           │
└────────────────────┘                  └──────────────────────┘              └───────────┘
 puzzle list, board,                     routes → controllers →                users, puzzles,
 auth forms, dashboard                   utils (clue checking)                 attempts
```

### Folder structure

```
seating-puzzle/
├── README.md
├── CODE0_LOG.md                  Detailed notes on each Code0 task
├── docs/screenshots/             Screenshots used in this README
├── server/
│   ├── server.js                 Connects to MongoDB, starts the server
│   ├── .env.example
│   ├── tests/checkClues.test.js  Jest unit tests for the clue checker
│   └── src/
│       ├── app.js                Middleware, routes, 404 and error handlers
│       ├── config/db.js
│       ├── models/               User, Puzzle, Attempt
│       ├── controllers/          auth, puzzle, dashboard
│       ├── routes/               auth, puzzle, dashboard
│       ├── middleware/requireAuth.js
│       ├── utils/checkClues.js   Validation and clue-checking logic
│       └── seed/                 puzzleData.js, seedPuzzles.js
└── client/
    └── src/
        ├── App.jsx               Screen switching
        ├── api/puzzleApi.js      All server calls and token handling
        ├── context/AuthContext.jsx
        └── components/           Navbar, PuzzleList, PuzzlePage, SeatingBoard,
                                  ClueList, AuthForm, Dashboard
```

### Data models

- **Puzzle**: `title`, `difficulty`, `people[]`, `seatCount`, `order`, and `clues[]` (each with `kind`, `a`, `b`, `seat`, `text`)
- **User**: `name`, unique lowercase `email`, `passwordHash`
- **Attempt**: `puzzle` (ref), `user` (ref), `arrangement[]`, `correct`, timestamps

### How answers are checked

Seats are numbered 1 to n from left to right. Puzzles store their **clues as data**, not a single answer key. The server turns the submitted arrangement into a lookup of each person's seat number and tests every clue. Five clue kinds are supported: `atSeat`, `endSeat`, `leftOf`, `immediatelyLeftOf` and `adjacent`.

This design has two benefits: the response can say exactly which clues failed, and the seed script can brute-force every possible seating to confirm that each puzzle has **one and only one** valid solution.

## API reference

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/puzzles` | No | List puzzles (title, difficulty, seat count), easy to hard |
| GET | `/api/puzzles/:id` | No | One puzzle with its clues |
| POST | `/api/puzzles/:id/check` | Yes | Body `{ "arrangement": ["A","B","C"] }`. Returns `{ correct, failedClues }` and saves the attempt |
| POST | `/api/auth/register` | No | Body `{ name, email, password }`. Returns `{ token, user }` |
| POST | `/api/auth/login` | No | Body `{ email, password }`. Returns `{ token, user }` |
| GET | `/api/auth/me` | Yes | The logged-in user |
| GET | `/api/dashboard` | Yes | Solved count, total attempts, accuracy, per-puzzle stats |

Protected routes expect the header `Authorization: Bearer <token>`.

### Error handling

| Status | When |
|---|---|
| 400 | Invalid puzzle id, wrong arrangement (wrong length, repeated or unknown person), missing or invalid register/login fields, malformed JSON |
| 401 | Missing, invalid or expired token; wrong email or password |
| 404 | Puzzle or route not found |
| 409 | Email already registered |
| 413 | Request body too large |
| 500 | Unexpected server error (logged on the server, generic message to the client) |

On the frontend, API failures and network failures show readable messages, and a rejected token logs the user out cleanly.

## Setup and installation

**Prerequisites:** Node.js 18 or newer, npm, and MongoDB (local installation or a free MongoDB Atlas cluster).

```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>
```

### 1. Backend

```bash
cd server
npm install
cp .env.example .env        # on Windows PowerShell: copy .env.example .env
```

Edit `server/.env`:

```
MONGO_URI=mongodb://127.0.0.1:27017/seating_puzzle
PORT=5000
JWT_SECRET=<a long random string>
```

Generate a secret with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Load the puzzles (this first checks that each one has exactly one solution):

```bash
npm run seed
```

### 2. Frontend

```bash
cd client
npm install
```

Optional: if the API is not at `http://localhost:5000/api`, create `client/.env` with `VITE_API_URL=<your api url>`.

## Running the application

Use two terminals.

```bash
# Terminal 1: API
cd server
npm run dev            # http://localhost:5000

# Terminal 2: React app
cd client
npm run dev            # http://localhost:5173
```

Open http://localhost:5173, register an account, and pick a puzzle.

Run the backend unit tests with:

```bash
cd server
npm test
```

## Screenshots

> Replace these with your own images in `screenshots/`. Crop out tokens and unrelated windows.

| | |
|---|---|
| ![Puzzle list](screenshots/puzzle-list.png) | ![Seating board](screenshots/puzzle.png) |
| Puzzle list | Seating board with clues |
| ![Wrong answer](screenshots/wrong-answer.png) | ![Correct answer](screenshots/correct-answer.png) |
| Wrong answer: failed clues in red | Correct answer |
| ![Login](screenshots/login-page.png) | ![Dashboard](screenshots/dashboard.png) |
| Login | Progress dashboard |



## Testing and debugging

### API tests (Thunder Client)

| Test | Expected | Result |
|---|---|---|
| List puzzles | 200, 30 puzzles | Pass |
| Get one puzzle | 200 with clues | Pass |
| Check a correct arrangement | 200, `correct: true` | Pass |
| Check a wrong arrangement | 200, `correct: false`, failed clues listed | Pass |
| Wrong number of people / repeated person | 400 with message | Pass |
| Invalid id (`abc`) / unknown id | 400 / 404 | Pass |
| Register: duplicate email / bad email / short password | 409 / 400 / 400 | Pass |
| Login with wrong password | 401 | Pass |
| Check or dashboard without a token | 401 | Pass |
| Dashboard with a token | 200, stats match the attempts made | Pass |
| Malformed JSON body | 400 "Invalid JSON in request body" | Pass |
| Oversized body | 413 | Pass |

Database operations were also checked directly in MongoDB Compass: hashed passwords in `users`, and attempts linked to the correct `user` and `puzzle`.

Screenshots of these runs are in `screenshots/`.

### Automated tests

`npm test` runs Jest unit tests for `src/utils/checkClues.js`, covering each clue kind passing and failing, and every arrangement validation rule.

### Manual UI checklist

Drag into seats, swap, unseat, submit with an empty seat, wrong then correct answer, Retry, register/login/logout, staying logged in after refresh, a tampered token being rejected, and the "cannot reach the server" message with the backend stopped.

### Bugs found and fixed

- `Route not found` on register: the 404 handler was registered before the auth routes
- Malformed JSON returned 500 instead of 400
- Oversized body returned 500 instead of 413
- Test tokens had been committed to the repo: the files were removed from tracking and the JWT secret was rotated

## Known limitations

- **No URL routing**: screens switch with React state, so refreshing returns to the puzzle list
- **JWT stored in `localStorage`**: simple, but readable by injected scripts; an httpOnly cookie would be safer
- **No rate limiting** on login and register, and **no password reset** or email verification
- **CORS is open** to all origins, which is fine for local development but should be restricted in production
- **Drag and drop uses the HTML5 API**, which does not work on touch screens; the app is desktop-only
- **Row seating only**: no circular tables, and clue types are limited to the five listed above
- **Puzzles are added through the seed file**, with no admin interface
- **Tests cover the clue-checking logic and API manually**; there are no automated frontend or end-to-end tests
- **Not deployed**: it runs locally only

## AI development experience: Code0

### Setup

I installed the **Code0** VS Code extension, signed in, and connected it to OpenRouter with the free "Auto" model. I kept it in the mode where it **asks my approval before writing any file**, so I read every diff before accepting it.

### How I worked with it

The free tier ran out of credits partway through the project, and Code0 handled large, multi-file requests poorly. I switched to **small, single-purpose tasks** and treated its output as a draft to verify rather than something to trust. Where its answer was wrong or incomplete, I said so below and wrote or fixed that part myself.

I also used a general-purpose AI assistant (Claude) for planning, code review and explanations while building. I can explain every file in this repository.

### Tasks where I used Code0

Full notes are in [CODE0_LOG.md](CODE0_LOG.md).

### Debugging: "Route not found" on /api/auth/register
- I asked: why POST /api/auth/register returns "Route not found" (told it not to edit files)
- Code0 said: the 404 handler in app.js was registered before the auth routes, so requests never reached them
- I verified by: opening app.js and confirming the order, moving the 404 and error handlers below all route mounts, restarting, and retesting
- Outcome: register returns 201 and login returns 200

### Debugging: 404 on /check
- I asked: why POST /check returns "Route not found" with a valid token
- Code0 said: my URL had a double slash (/api//puzzles/...), which matches no route
- I verified by: correcting the URL and resending
- Outcome: the check route responded normally


### Debugging review: malformed and unusual request bodies
- I asked: what status a malformed JSON body returns and which other express.json() errors should be 4xx (explain only)
- Code0 said: 400 for bad JSON, 413 for too large, 400 or 415 for a missing Content-Type
- I verified by: reading app.js (the handler Code0 quoted did not match mine), then testing three cases myself
- Found: bad JSON gave 400 after my fix; oversized body gave 500 (fixed to 413); no JSON content type gave 500 (fixed with `req.body || {}`)
- Outcome: Code0's explanation was partly wrong, but it pointed me to cases I then tested and fixed

## Design decisions I can explain

- Clues are stored as data and checked on the server, so the same logic powers feedback, tests and the uniqueness check in the seed script
- The pool of unseated people is **derived** from the seat array, so the two can never disagree
- API calls live in one file, so components never deal with URLs, tokens or error parsing
- Passwords are hashed with bcrypt, and login gives the same error for a wrong email and a wrong password
- Seeding upserts by title, so existing puzzles keep their ids and past attempts stay linked

## Author

Vishnu Kumar M