# Library Book Management System — ITUE301 Set B

A basic Library Book Management System built with **React** (frontend), **Express.js** (backend REST API), and **MongoDB / Mongoose** (schema design).

> Replace `[RollNo]` and `[Batch]` below with your actual roll number and batch before submission, and rename this repo to `itue301-exam-[your-roll-number]-[batch]`.

## Project Structure

```
itue301-exam-[roll-number]-[batch]/
├── frontend/          React app (Vite)
├── backend/           Express API + Mongoose models
├── .env.example
├── .gitignore
└── README.md
```

## Frontend Setup and Run

```bash
cd frontend
npm install
npm run dev
```

Runs at `http://localhost:5173`. Routes:
- `/` – HomePage
- `/books` – BooksPage (fetches books from the Express API)
- `/borrow` – BorrowPage (controlled borrowing form)

## Backend Setup and Run

```bash
cd backend
npm install
npm start
```

Runs at `http://localhost:5000`.

Endpoints:
| Method | Endpoint              | Purpose                          |
|--------|------------------------|-----------------------------------|
| GET    | /api/v1/books           | Return all books (in-memory)     |
| GET    | /api/v1/borrowings      | Return all borrowing records     |
| POST   | /api/v1/borrowings      | Create a new borrowing record    |

Every request is logged by a custom `requestLogger` middleware in the format:
```
[METHOD] [PATH] [TIMESTAMP]
```

A global error-handling middleware is registered last and returns structured JSON errors instead of raw stack traces.

## MongoDB Setup (Task 5)

1. Create a MongoDB Atlas cluster (or run MongoDB locally).
2. Copy `.env.example` to `.env` inside `backend/` and set `MONGO_URI`.
3. Start the backend (`npm start`) — it will connect to MongoDB automatically via `db.js`.
4. To demonstrate the Mongoose schemas working (one successful write + two validation failures), run:
   ```bash
   cd backend
   npm run seed:demo
   ```
   This creates a `Book`, `Member`, and `Borrowing` document, then intentionally triggers:
   - a missing required field (`Member.name`)
   - an invalid `Borrowing.status` enum value

   Each failure is caught and printed as a clean JSON error response instead of the raw Mongoose error.

## Required Environment Variables

Set these in `backend/.env` (see `backend/.env.example`):

| Variable    | Description                              |
|-------------|--------------------------------------------|
| `PORT`      | Port for the Express server (default 5000) |
| `MONGO_URI` | MongoDB connection string                   |

## Notes

- Task 3/Task 4 use an in-memory `books` / `borrowings` array in `backend/data/` for simplicity, as permitted by the exam brief.
- Task 5's Mongoose schemas (`backend/models/Book.js`, `Member.js`, `Borrowing.js`) are the graded database implementation and are used by `seedDemo.js`.
- Screenshots for the PDF report (React app running, Postman/Thunder Client request, MongoDB Compass/Atlas document) should be taken separately and combined into `[RollNo]_SetB_Report.pdf`.
