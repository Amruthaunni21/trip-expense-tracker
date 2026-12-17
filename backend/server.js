
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const connectDB = require('./config/db');
const expenseRoutes = require('./routes/expenses');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check API
app.get('/api/health', (req, res) => {
    const isConnected = mongoose.connection.readyState === 1;

    res.status(200).json({
        status: 'ok',
        database: isConnected ? 'connected' : 'disconnected'
    });
});

// Expense API routes
app.use('/api/expenses', expenseRoutes);

// Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        message: 'Route not found.'
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({
            message: 'Invalid JSON request body.'
        });
    }

    console.error('Server error:', err);

    return res.status(500).json({
        message: 'Internal server error.'
    });
});

// Start server
async function startServer() {
    try {
        await connectDB();

        app.listen(PORT, '0.0.0.0', () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error('Failed to connect to MongoDB:', error.message);
        process.exit(1);
    }
}

startServer();
