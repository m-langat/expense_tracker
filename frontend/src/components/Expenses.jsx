
import { useState, useEffect } from 'react';
import axios from 'axios';
import { use } from 'react';

export default function Expenses(props) {
    const [isSetExpenses, setIsSetExpenses] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const { expenses, setExpenses } = props;

    console.log('Expenses component received:', expenses);
    
    useEffect(() => {
        axios.get('http://localhost:5050/expenses')
            .then(response => {
                setExpenses(response.data);
                //console.log(expenses);
                
            })
            .catch(error => {
                console.error('There was an error fetching the expenses!', error);
            });
    }, []);

    function handleDelete(expenseId) {
        const id = expenseId;        
        axios.delete(`http://localhost:5050/expenses/delete/${id}`)
            .then(response => {
                setExpenses(response.data);
            }).catch(error => {
                console.error('There was an error deleting the expense!', error);
            });
    };                               

  return (
    <>
      <h1>Expenses</h1>
        {isLoading && <p>Loading expenses...</p>}
        {!isLoading && expenses.length === 0 && <p>You don't have any expenses</p>}
        
        <div className="expenses">
            {!isSetExpenses && <p> You don't have any expenses</p>}
            {expenses?.map((expense) => (
                <div key={expense._id} className="expense-item">
                    <div className="expense-title">
                        <p>{expense.title}</p>
                        <p className='amount'>Amount: ${expense.amount}</p>
                    </div>
                    <div className="expense-details">

                        <p className='date'>Date: {new Date(expense.date).toLocaleDateString()}</p>
                        <button className='delete_btn' onClick={()=>{ handleDelete(expense._id)}}>Delete</button>
                    </div>
                </div>
            ))}
        </div>
            
    </>
  );
}