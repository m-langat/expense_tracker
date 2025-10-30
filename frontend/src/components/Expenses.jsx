
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Expenses() {
    const [expenses, setExpenses] = useState([]);
    const [isSetExpenses, setIsSetExpenses] = useState(false);

    useEffect(() => {
        axios.get('http://localhost:5050/expenses')
            .then(response => {
                setExpenses(response.data);
                setIsSetExpenses(true);
                
            })
            .catch(error => {
                console.error('There was an error fetching the expenses!', error);
            });
    }, [expenses, isSetExpenses, setExpenses, setIsSetExpenses]);

  return (
    <>
      <h1>Expenses</h1>
        
        <div className="expenses">
            {!isSetExpenses && <p> You don't have any expenses</p>}
            {expenses?.map((expense) => (
                <div key={expense._id} className="expense-item">
                    <h3>{expense.title}</h3>
                    <p className='amount'>Amount: ${expense.amount}</p>
                    <p className='date'>Date: {new Date(expense.date).toLocaleDateString()}</p>
                </div>
            ))}
        </div>
            
    </>
  );
}