
const express = require('express');
const Expense = require('../models/expense');
const auth = require('../middleware/auth');

const router = new express.Router();

// Create expense
router.post('/expenses', auth, async (req, res) => {
    const expense = new Expense({
        ...req.body,
        owner: req.user._id
    });

    try {
        await expense.save();
        res.status(201).send(expense);

    } catch (error) {
        res.status(400).send({ error: error.message });
    }
});

// Get all expenses
router.get('/expenses', auth, async (req, res) => {
    try {
        const expenses = await Expense.find({
            owner: req.user._id
        });

        res.send(expenses);

    } catch (error) {
        res.status(500).send({ error: error.message });
    }
});

// Get expense by ID
router.get('/expenses/:id', auth, async (req, res) => {
    try {
        const expense = await Expense.findOne({
            _id: req.params.id,
            owner: req.user._id
        });

        if (!expense) {
            return res.status(404).send();
        }

        res.send(expense);

    } catch (error) {
        res.status(400).send({ error: error.message });
    }
});

// Update expense
router.patch('/expenses/:id', auth, async (req, res) => {
    const updates = Object.keys(req.body);
    const allowedUpdates = [
        'title',
        'amount',
        'category',
        'notes',
        'isPaid'
    ];

    const isValidOperation = updates.every((update) =>
        allowedUpdates.includes(update)
    );

    if (!isValidOperation) {
        return res.status(400).send({ error: 'Invalid updates' });
    }

    try {
        const expense = await Expense.findOneAndUpdate(
            {
                _id: req.params.id,
                owner: req.user._id
            },
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!expense) {
            return res.status(404).send();
        }

        res.send(expense);

    } catch (error) {
        res.status(400).send({ error: error.message });
    }
});

// Delete expense
router.delete('/expenses/:id', auth, async (req, res) => {
    try {
        const expense = await Expense.findOneAndDelete({
            _id: req.params.id,
            owner: req.user._id
        });

        if (!expense) {
            return res.status(404).send();
        }

        res.send(expense);

    } catch (error) {
        res.status(400).send({ error: error.message });
    }
});

module.exports = router;
