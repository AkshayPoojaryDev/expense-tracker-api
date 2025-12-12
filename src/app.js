const express = require("express");
// FIX: Changed 'cros' to 'cors' (typo)
const cors = require("cors");
const app = express();

//Middleware
//allow cross origin requests
app.use(cors());
//parse json request body
app.use(express.json());

// FIX: Added route registration (was missing before)
const expenseRoutes = require('./routes/expenseRoutes');
app.use('/expenses', expenseRoutes);


app.get("/", (req, res) => {
    res.status(200).json({ message: "Welcome to the expense tracker API" });
})
module.exports = app;