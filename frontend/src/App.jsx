import './App.css';
import ExpenseTraclerForm from './components/ExpenseTrackerForm';
import Expenses from './components/Expenses';

function App() {
  
  return (
    <>
      <h1>Expense Tracker</h1>
        <p>
          A simple way to track your expenses.
        </p>
      <div className="card">
        <ExpenseTraclerForm />     
        <Expenses />
      </div>
    </>
  )
}

export default App
