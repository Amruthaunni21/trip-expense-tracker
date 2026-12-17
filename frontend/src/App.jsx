import { useCallback, useEffect, useState } from 'react';
import CategoryFilter from './components/CategoryFilter';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import { formatINR } from './utils/formatters';

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');
  const [deletingId, setDeletingId] = useState('');

  const fetchExpenses = useCallback(async () => {
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/expenses');
      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(data?.message || 'Failed to load expenses.');
      }

      setExpenses(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(
        err.message || 'Unable to connect to the server. Please check if the backend is running.'
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchExpenses();
  }, [fetchExpenses]);

  async function handleAddExpense(newExpense) {
    setActionError('');

    const response = await fetch('/api/expenses', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newExpense),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      throw new Error(data?.message || 'Failed to add expense.');
    }

    await fetchExpenses();
  }

  async function handleDeleteExpense(id) {
    setActionError('');
    setDeletingId(id);

    try {
      const response = await fetch(`/api/expenses/${id}`, {
        method: 'DELETE',
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(data?.message || 'Failed to delete expense.');
      }

      setExpenses((prevExpenses) => prevExpenses.filter((item) => item._id !== id));
    } catch (err) {
      setActionError(err.message || 'Could not delete expense.');
    } finally {
      setDeletingId('');
    }
  }

  const totalSpending = expenses.reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const filteredExpenses =
    selectedCategory === 'All'
      ? expenses
      : expenses.filter((item) => item.category === selectedCategory);

  const filteredSpending = filteredExpenses.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0
  );

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">Shared Trip Ledger</p>
          <h1>Trip Expense Tracker</h1>
          <p className="subtitle">
            Log trip costs, filter by category, and track total spending in INR.
          </p>
        </div>

        <div className="summary-card" aria-live="polite">
          <span className="summary-label">Total Trip Spending</span>
          <strong className="summary-value">{formatINR(totalSpending)}</strong>
          <span className="summary-count">
            {expenses.length} {expenses.length === 1 ? 'expense' : 'expenses'} recorded
          </span>
        </div>
      </header>

      <main className="main-grid">
        <div className="left-column">
          <ExpenseForm onAddExpense={handleAddExpense} />
        </div>

        <section className="card list-card" aria-labelledby="expenses-heading">
          <div className="list-header">
            <div>
              <h2 id="expenses-heading" className="card-title">
                Expenses
              </h2>
              {selectedCategory !== 'All' && !isLoading && !error && (
                <p className="filtered-summary">
                  Showing {filteredExpenses.length}{' '}
                  {filteredExpenses.length === 1 ? 'item' : 'items'} in {selectedCategory} (
                  {formatINR(filteredSpending)})
                </p>
              )}
            </div>
          </div>

          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />

          {actionError && (
            <div className="alert alert-error" role="alert">
              {actionError}
            </div>
          )}

          <ExpenseList
            expenses={filteredExpenses}
            totalDatabaseCount={expenses.length}
            selectedCategory={selectedCategory}
            isLoading={isLoading}
            error={error}
            deletingId={deletingId}
            onRetry={fetchExpenses}
            onDeleteExpense={handleDeleteExpense}
          />
        </section>
      </main>
    </div>
  );
}
