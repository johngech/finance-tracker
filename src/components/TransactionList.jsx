import { useState, useMemo } from 'react';
import { categories, incomeCategories, expenseCategories } from '../data/categories';
import ConfirmModal from './ConfirmModal';

function TransactionList({ transactions, onDelete }) {
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [pendingDeleteId, setPendingDeleteId] = useState(null);

  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const typeMatch = filterType === "all" || t.type === filterType;
      const catMatch = filterCategory === "all" || t.category === filterCategory;
      return typeMatch && catMatch;
    });
  }, [transactions, filterType, filterCategory]);

  const handleFilterTypeChange = (e) => {
    setFilterType(e.target.value);
    setFilterCategory("all");
  };

  const handleConfirmDelete = () => {
    if (pendingDeleteId !== null) {
      onDelete(pendingDeleteId);
      setPendingDeleteId(null);
    }
  };

  const handleCancelDelete = () => {
    setPendingDeleteId(null);
  };

  const availableCategories = filterType === "all"
    ? categories
    : filterType === "income" ? incomeCategories : expenseCategories;

  return (
    <div className="transactions">
      <h2>Transactions</h2>
      <div className="filters">
        <label htmlFor="filter-type">Type</label>
        <select id="filter-type" value={filterType} onChange={handleFilterTypeChange}>
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <label htmlFor="filter-category">Category</label>
        <select id="filter-category" value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
          <option value="all">All Categories</option>
          {availableCategories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {filteredTransactions.length === 0 ? (
        <div className="empty-state">
          <p>No transactions found</p>
        </div>
      ) : (
        <div className="transaction-table">
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Type</th>
                <th>Category</th>
                <th>Amount</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map(t => (
                <tr key={t.id}>
                  <td>{t.date}</td>
                  <td>{t.description}</td>
                  <td><span className={`type-badge ${t.type}`}>{t.type}</span></td>
                  <td>{t.category}</td>
                  <td className={`amount ${t.type}`}>
                    {t.type === "income" ? "+" : "-"}${t.amount}
                  </td>
                  <td>
                    <button className="delete-btn" onClick={() => setPendingDeleteId(t.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {pendingDeleteId !== null && (
        <ConfirmModal
          title="Delete Transaction"
          message="Are you sure you want to delete this transaction?"
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
          confirmLabel="Delete"
        />
      )}
    </div>
  );
}

export default TransactionList;
