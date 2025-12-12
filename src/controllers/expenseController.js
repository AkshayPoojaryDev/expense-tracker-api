const expenseModel = require("../models/expenseModel");

const addExpense = (req, res) => {
    const { category, amount, description } = req.body;
    if (!category || !amount || !description) {
        return res.status(400).json({ message: "All fields are required" });
    }

    // FIX: Improved error message to be more descriptive
    if (amount <= 0) {
        return res.status(400).json({ message: "Amount must be greater than 0" })
    }
    const newExpense = {
        id: Date.now(),
        category,
        amount,
        description

    }
    expenseModel.add(newExpense);
    // FIX: Changed 'statue' to 'status' (typo), and changed status code from 400 to 201 (Created)
    return res.status(201).json({ message: "Expense added", data: newExpense, successfully: true })

}
// FIX: Moved this function outside of addExpense (was incorrectly nested inside)
const getAllExpenses = (req, res) => {
    const data = expenseModel.getAll();
    res.status(200).json(data);

};
module.exports = { addExpense, getAllExpenses };