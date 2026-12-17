import { useState } from 'react';
import { CATEGORIES } from '../utils/formatters';

function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function ExpenseForm({ onAddExpense }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [date, setDate] = useState(getTodayDateString);
  const [paidBy, setPaidBy] = useState('');
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setFormError('');

    const trimmedTitle = title.trim();
    const numericAmount = Number(amount);

    if (!trimmedTitle) {
      setFormError('Please enter an expense title.');
      return;
    }
    if (trimmedTitle.length > 120) {
      setFormError('Title cannot exceed 120 characters.');
      return;
    }
    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setFormError('Please enter an amount greater than 0.');
      return;
    }
    if (!date) {
      setFormError('Please select a date.');
      return;
    }

    setIsSubmitting(true);
    try {
      await onAddExpense({
        title: trimmedTitle,
        amount: numericAmount,
        category,
        date,
        paidBy: paidBy.trim(),
      });

      setTitle('');
      setAmount('');
      setCategory('Food');
      setDate(getTodayDateString());
      setPaidBy('');
    } catch (error) {
      setFormError(error.message || 'Could not add expense.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="card form-card" aria-labelledby="add-expense-heading">
      <h2 id="add-expense-heading" className="card-title">
        Add Expense
      </h2>

      {formError && (
        <div className="alert alert-error" role="alert">
          {formError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="expense-form" noValidate>
        <div className="form-group">
          <label htmlFor="expense-title">Title</label>
          <input
            id="expense-title"
            name="title"
            type="text"
            placeholder="e.g., Airport taxi, Hotel booking"
            maxLength={120}
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="expense-amount">Amount (INR)</label>
            <input
              id="expense-amount"
              name="amount"
              type="number"
              inputMode="decimal"
              min="0.01"
              step="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="expense-category">Category</label>
            <select
              id="expense-category"
              name="category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="expense-date">Date</label>
            <input
              id="expense-date"
              name="date"
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="expense-paid-by">Paid By (optional)</label>
            <input
              id="expense-paid-by"
              name="paidBy"
              type="text"
              placeholder="e.g., Aarav"
              maxLength={80}
              value={paidBy}
              onChange={(event) => setPaidBy(event.target.value)}
            />
          </div>
        </div>

        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Adding...' : 'Add Expense'}
        </button>
      </form>
    </section>
  );
}
