# Antigravity Instructions — Trip Expense Tracker

## Goal
Build and maintain a beginner-friendly trip expense tracker with React, Node.js, Express, and MongoDB.

## Mandatory technology rules
- Use JavaScript only. Never create `.ts` or `.tsx` files.
- Use React + Vite for the frontend.
- Use Node.js + Express for the backend.
- Backend files must use CommonJS (`require` and `module.exports`), not ES modules.
- Use MongoDB with Mongoose for persistent storage.
- Keep code simple, readable, and suitable for a beginner.

## Features
1. Add expenses with title, amount, category, date, and optional payer.
2. Display all expenses.
3. Calculate and display total trip spending from database records.
4. Filter expenses by category.
5. Delete an expense.
6. Show loading, empty, and error states.

## Categories
Food, Transport, Accommodation, Shopping, Activities, Other.

## MongoDB model
Create an `Expense` model:
- `title`: required, trimmed string, maximum 120 characters
- `amount`: required number greater than zero
- `category`: required enum from the category list
- `paidBy`: optional trimmed string, maximum 80 characters
- `date`: required date
- Enable Mongoose timestamps.

## API
- `GET /api/expenses`: return expenses sorted by date descending.
- `POST /api/expenses`: validate and create an expense.
- `DELETE /api/expenses/:id`: validate MongoDB ID and delete the expense.
- `GET /api/health`: return API health status.
Use JSON and suitable HTTP status codes. Handle invalid IDs, missing titles, invalid amounts, invalid categories, and server errors safely.

## Frontend
- Fetch records from the backend on page load.
- Use `fetch` and the Vite `/api` proxy.
- Display total spending using a calculated sum, formatted as INR with `Intl.NumberFormat`.
- Display title, amount, category, date, and payer.
- Include an All option in the category filter.
- Do not hardcode calculated totals.
- Keep the layout responsive and accessible.

## Project structure
- `frontend/`: React application
- `backend/`: Express API, MongoDB connection, model, and routes
- `README.md`: setup instructions
- `antigravity.md`: these agent instructions

## Agent workflow
1. Inspect files before editing.
2. Preserve JavaScript-only and CommonJS backend requirements.
3. Avoid unrelated features such as authentication or payment processing unless requested.
4. Check syntax and run the frontend build when possible.
5. Update README when setup or behavior changes.
6. Never claim MongoDB was tested unless a real database connection was verified.
