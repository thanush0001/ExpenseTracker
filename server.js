require('dotenv').config();

console.log("MY SERVER FILE LOADED");

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const Expense = require('./models/Expense');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log('MongoDB Atlas Connected'))
.catch(err => console.log(err));

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

app.post('/addExpense', async (req, res) => {

    try {

        const expense = new Expense(req.body);

        await expense.save();

        res.status(200).json({
            message: 'Expense Added Successfully'
        });

    }
    catch(err) {

        res.status(500).json({
            error: err.message
        });

    }

});

app.get('/expenses', async (req, res) => {

    try {

        const expenses = await Expense.find();

        res.json(expenses);

    }
    catch(err) {

        res.status(500).json({
            error: err.message
        });

    }

});

app.delete('/clearExpenses', async (req, res) => {

    try {

        const result = await Expense.deleteMany({});

        console.log("Deleted:", result.deletedCount);

        res.json({
            message: 'All Expenses Deleted Successfully'
        });

    }
    catch(err) {

        console.log(err);

        res.status(500).json({
            error: err.message
        });

    }

});

app.get('/test', (req, res) => {
    res.send('TEST ROUTE WORKING');
});

app.get('/hello', (req, res) => {
    res.send('HELLO WORKING');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});