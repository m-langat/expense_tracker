
import axios from 'axios';
import {useState} from 'react';

export default function ExpenseTraclerForm(props) {
    const [title, setTitle] = useState('');
    const [amount, setAmount] = useState('');
    const [date, setDate] = useState('');   
    const { updateExpenses } = props;

    const handleSubmit = (e) => {
        e.preventDefault();
        const expenseData = {
            title,
            amount: parseFloat(amount),
            date: new Date(date),
        };

        axios.post('http://localhost:5050/expenses', expenseData)
            .then(response => {
                console.log('Expense added:', response.data);
                setTitle('');
                setAmount('');
                setDate('');
                updateExpenses(response.data);
            })
            .catch(error => {
                console.error('There was an error adding the expense!', error);
            });
    }
  return (
    <div className="form" >
      <h2 className='form-title'>Add Expense</h2>
      <form onSubmit={handleSubmit}>
        <div className='form-control'>
          <label htmlFor="title">Title</label>
          <input 
              type="text" 
              id="title" 
              name="title" 
              value={title} 
              onChange={e => setTitle(e.target.value)} 
              required />
        </div>
        <div className="form-group">
          <div className='form-control'>
            <label htmlFor="amount">Amount</label>
            <input 
                type="number" 
                id="amount" 
                name="amount" 
                required 
                min="0.01" 
                step="0.01" 
                value={amount}
                onChange={e => setAmount(e.target.value)} />
          </div>
          <div className='form-control'>
            <label htmlFor="date">Date</label>
            <input 
                type="date" 
                id="date" 
                name="date" 
                value={date}
                onChange={e => setDate(e.target.value)}
                required />
          </div>
        </div>
        <button type="submit" className='btn'>Add Expense</button>
      </form>
    </div>
  )
}