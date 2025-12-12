const express = require("express");
const router = express.Router();
const expenseController = require("../controllers/expenseController");

// FIX: Changed routes to follow REST conventions (POST / and GET / instead of /add-expense and /get-expenses)
// This works with app.use('/expenses', expenseRoutes) to create endpoints: POST /expenses and GET /expenses
router.post("/", expenseController.addExpense);
router.get("/", expenseController.getAllExpenses);
module.exports = router;
