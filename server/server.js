import express from "express";
import cors from "cors";
import mongoose from "mongoose";

const PORT = process.env.PORT || 5050;
const app =  express();

app.use(cors());
app.use(express.json());
mongoose.connect("mongodb://localhost:27017/expense_tracker", {
	useNewUrlParser: true,
	useUnifiedTopology: true,
});

const expenseTrackerSchema = new mongoose.Schema({
	title: String,
	amount: Number,
	date: Date,
});

const Expense = mongoose.model("expense", expenseTrackerSchema);

//app.use("/record");

//routes
app.post("/expenses", async (req, res) => {
	const expenseData = req.body;
	try {
		const newExpense = new Expense(expenseData);
		await newExpense.save();
		res.status(201).json(newExpense);
	} catch (error) {
		res.status(500).json({ message: "Error adding expense", error });
	}
});

app.get("/expenses", async (req, res) => {
	try {
		const expenses = await Expense.find().sort({ date: -1 });
		res.status(200).json(expenses);
	} catch (error) {
		res.status(500).json({ message: "Error fetching expenses", error });
	}
});
app.delete("/expenses/delete/:id", async (req, res) => {
	const { id } = req.params;
	
	try {
		await Expense.findByIdAndDelete(id);
		const expenses = await Expense.find().sort({ date: -1 });
		res.status(200).json(expenses);
	} catch (error) {
		res.status(500).json({ message: "Error deleting expense", error });
	}
});


//start the express server
app.listen(PORT, () => {
	console.log(`Server listening on port ${PORT}`);
});


