export const CATEGORIES = [
  'Food',
  'Transport',
  'Accommodation',
  'Shopping',
  'Activities',
  'Other',
];

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
});

export function formatINR(amount) {
  const numericAmount = Number(amount);
  if (!Number.isFinite(numericAmount)) {
    return inrFormatter.format(0);
  }
  return inrFormatter.format(numericAmount);
}

export function formatExpenseDate(dateValue) {
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) {
    return 'Invalid date';
  }
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}
