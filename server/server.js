import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import records from "./routes/record.js"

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

app.use("/record");


//start the express server
app.listed(PORT, () => {
	console.log(`Server listening on port ${PORT}`);
});


