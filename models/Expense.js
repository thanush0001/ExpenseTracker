const mongoose = require('mongoose');

const ExpenseSchema = new mongoose.Schema({
    date: String,
    expenseName: String,
    category: String,
    amount: Number
});

module.exports = mongoose.model('Expense', ExpenseSchema);