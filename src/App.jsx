import { useState } from 'react'
import './App.css'
import Summary from './components/Summary'
import SpendingChart from './components/SpendingChart'
import TransactionForm from './components/TransactionForm'
import TransactionList from './components/TransactionList'
import { initialTransactions } from './data/initialTransactions'

function App() {
  const [transactions, setTransactions] = useState(initialTransactions);

  const handleAdd = (newTransaction) => {
    setTransactions([...transactions, newTransaction]);
  };

  const handleDelete = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  return (
    <div className="app">
      <h1>Finance Tracker</h1>
      <p className="subtitle">Track your income and expenses</p>

      <Summary transactions={transactions} />

      <SpendingChart transactions={transactions} />

      <TransactionForm onAdd={handleAdd} />

      <TransactionList transactions={transactions} onDelete={handleDelete} />
    </div>
  );
}

export default App
