import './App.css'
import ExpenseTraclerForm from './components/ExpenseTrackerForm'

function App() {
  
  return (
    <>
      
      <h1>Expense Tracker</h1>
        <p>
          A simple way to track your expenses.
        </p>
      <div className="card">
        <ExpenseTraclerForm />
      </div>
    </>
  )
}

export default App
