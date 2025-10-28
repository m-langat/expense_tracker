import './App.css'
import ExpenseTraclerForm from './components/ExpenseTrackerForm'

function App() {
  
  return (
    <>
      
      <h1>Expense Tracker</h1>
      <div className="card">
        <p>
          A simple way to track your expenses.
        </p>
        <ExpenseTraclerForm />
      </div>
    </>
  )
}

export default App
