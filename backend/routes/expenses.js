const express = require('express');
const mongoose = require('mongoose');
const { Expense, CATEGORIES } = require('../models/Expense');

const router = express.Router();

// GET /api/expenses - Return all expenses sorted by date descending (optional category filter)
router.get('/', async (req, res, next) => {
  try {
    const filter = {};
    const { category } = req.query;

    if (category && category !== 'All') {
      if (!CATEGORIES.includes(category)) {
        return res.status(400).json({
          message: `Invalid category. Must be one of: ${CATEGORIES.join(', ')}`,
        });
      }
      filter.category = category;
    }

    const expenses = await Expense.find(filter).sort({ date: -1, createdAt: -1 });
    return res.status(200).json(expenses);
  } catch (error) {
    return next(error);
  }
});

// POST /api/expenses - Validate and create a new expense
router.post('/', async (req, res, next) => {
  try {
    const { title, amount, category, paidBy, date } = req.body;

    if (typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({ message: 'Title is required.' });
    }

    const trimmedTitle = title.trim();
    if (trimmedTitle.length > 120) {
      return res.status(400).json({ message: 'Title cannot exceed 120 characters.' });
    }

    const parsedAmount = Number(amount);
    if (amount === '' || amount === null || amount === undefined || !Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      return res.status(400).json({ message: 'Amount must be a number greater than 0.' });
    }

    if (!category || !CATEGORIES.includes(category)) {
      return res.status(400).json({
        message: `Category must be one of: ${CATEGORIES.join(', ')}.`,
      });
    }

    let trimmedPaidBy = '';
    if (paidBy !== undefined && paidBy !== null) {
      if (typeof paidBy !== 'string') {
        return res.status(400).json({ message: 'Paid by must be text.' });
      }
      trimmedPaidBy = paidBy.trim();
      if (trimmedPaidBy.length > 80) {
        return res.status(400).json({ message: 'Paid by cannot exceed 80 characters.' });
      }
    }

    if (!date) {
      return res.status(400).json({ message: 'Date is required.' });
    }

    const parsedDate = new Date(date);
    if (Number.isNaN(parsedDate.getTime())) {
      return res.status(400).json({ message: 'Please provide a valid date.' });
    }

    const expense = await Expense.create({
      title: trimmedTitle,
      amount: parsedAmount,
      category,
      paidBy: trimmedPaidBy,
      date: parsedDate,
    });

    return res.status(201).json(expense);
  } catch (error) {
    if (error.name === 'ValidationError') {
      const firstError = Object.values(error.errors)[0];
      return res.status(400).json({
        message: firstError ? firstError.message : 'Invalid expense data.',
      });
    }
    return next(error);
  }
});

// DELETE /api/expenses/:id - Validate MongoDB ID and delete the expense
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid expense ID.' });
    }

    const deletedExpense = await Expense.findByIdAndDelete(id);

    if (!deletedExpense) {
      return res.status(404).json({ message: 'Expense not found.' });
    }

    return res.status(200).json({
      message: 'Expense deleted successfully.',
      id: deletedExpense._id,
    });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
