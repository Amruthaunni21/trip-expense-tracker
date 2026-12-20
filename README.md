# Trip Expense Tracker

A beginner-friendly, responsive Trip Expense Tracker built with **React + Vite**, **Node.js + Express** (CommonJS), and **MongoDB + Mongoose**.

## Features

- Add trip expenses with title, amount (INR), category, date, and optional payer (`paidBy`)
- View all recorded expenses sorted by date descending
- Automatic total trip spending calculation formatted in INR (`Intl.NumberFormat`)
- Filter expenses by category (`All`, `Food`, `Transport`, `Accommodation`, `Shopping`, `Activities`, `Other`)
- Delete expenses with instant UI updates
- Loading, empty, and error states with retry support

## Project Structure

```text
expense-tracker/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Expense.js
│   ├── routes/
│   │   └── expenses.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── CategoryFilter.jsx
│   │   │   ├── ExpenseForm.jsx
│   │   │   └── ExpenseList.jsx
│   │   ├── utils/
│   │   │   └── formatters.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── antigravity.md
└── README.md
```

## Prerequisites

- Node.js (v18 or newer recommended)
- MongoDB running locally (default: `mongodb://127.0.0.1:27017/trip-expense-tracker`) or a MongoDB Atlas connection string

## Setup & Running Locally

### 1. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/` (you can copy `backend/.env.example`):

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/trip-expense-tracker
```

Start the backend server:

```bash
npm run dev
```

Or without watch mode:

```bash
npm start
```

The API will run at `http://localhost:5000`.

### 2. Frontend Setup

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

The React app will run at `http://localhost:5173` and proxy `/api/*` requests to `http://localhost:5000`.

## API Endpoints

- `GET /api/health` — Returns API and MongoDB connection status
- `GET /api/expenses` — Returns all expenses sorted by `date` descending (supports optional `?category=<Category>`)
- `POST /api/expenses` — Validates and creates a new expense
- `DELETE /api/expenses/:id` — Validates the MongoDB ObjectId and deletes the expense
## Deployment

Deployed on AWS EC2 using Docker Compose and GitHub Actions CI/CD.
