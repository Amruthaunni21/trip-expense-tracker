import { formatExpenseDate, formatINR } from '../utils/formatters';

export default function ExpenseList({
  expenses,
  totalDatabaseCount,
  selectedCategory,
  isLoading,
  error,
  deletingId,
  onRetry,
  onDeleteExpense,
}) {
  if (isLoading) {
    return (
      <div className="state-box" role="status" aria-live="polite">
        <div className="spinner" aria-hidden="true" />
        <p>Loading trip expenses...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="state-box state-error" role="alert">
        <p>{error}</p>
        <button type="button" className="btn btn-secondary" onClick={onRetry}>
          Try Again
        </button>
      </div>
    );
  }

  if (expenses.length === 0) {
    const isFilteredEmpty = totalDatabaseCount > 0 && selectedCategory !== 'All';
    return (
      <div className="state-box">
        <p className="empty-title">
          {isFilteredEmpty
            ? `No expenses in "${selectedCategory}"`
            : 'No expenses recorded yet'}
        </p>
        <p className="empty-subtitle">
          {isFilteredEmpty
            ? 'Try selecting "All" or add a new expense in this category.'
            : 'Use the form to add your first trip expense.'}
        </p>
      </div>
    );
  }

  return (
    <ul className="expense-list" aria-label="Trip expenses">
      {expenses.map((expense) => {
        const isDeleting = deletingId === expense._id;
        const categorySlug = expense.category.toLowerCase();

        return (
          <li key={expense._id} className="expense-item">
            <div className="expense-main">
              <div className="expense-top">
                <h3 className="expense-title">{expense.title}</h3>
                <span className={`category-badge badge-${categorySlug}`}>
                  {expense.category}
                </span>
              </div>

              <div className="expense-meta">
                <span>Date: {formatExpenseDate(expense.date)}</span>
                <span aria-hidden="true">•</span>
                <span>Paid by: {expense.paidBy ? expense.paidBy : 'Not specified'}</span>
              </div>
            </div>

            <div className="expense-actions">
              <span className="expense-amount">{formatINR(expense.amount)}</span>
              <button
                type="button"
                className="btn btn-danger-ghost"
                disabled={isDeleting}
                onClick={() => onDeleteExpense(expense._id)}
                aria-label={`Delete ${expense.title}`}
              >
                {isDeleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
