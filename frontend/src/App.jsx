import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import ExpenseTraclerForm from './components/ExpenseTrackerForm';
import Expenses from './components/Expenses';

function App() {

    const [expenses, setExpenses] = useState([]); 
    
    const updateExpenses = (newExpense) => {
      setExpenses([newExpense, ...expenses]);
    }
  return (
    <>
      <h1>Expense Tracker</h1>
        <p>
          A simple way to track your expenses.
        </p>
      <div className="card">
        <div className="expenses_form">
          <ExpenseTraclerForm updateExpenses={updateExpenses}/>     
        </div>
        <div className="expenses_list">
          <Expenses expenses={expenses} setExpenses={setExpenses}/>
        </div>
      </div>
    </>
  )
}

export default App
