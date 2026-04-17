function Summary({ transactions }) {
  const { totalIncome, totalExpenses } = transactions.reduce(
    (acc, t) => {
      const amount = Number(t.amount);
      if (t.type === "income") acc.totalIncome += amount;
      else acc.totalExpenses += amount;
      return acc;
    },
    { totalIncome: 0, totalExpenses: 0 }
  );

  const balance = totalIncome - totalExpenses;

  if (transactions.length === 0) {
    return (
      <div className="summary">
        <p className="empty-message">No transactions yet</p>
      </div>
    );
  }

  return (
    <div className="summary">
      <div className="summary-card income">
        <h3>Income</h3>
        <p className="income-amount">${totalIncome}</p>
      </div>
      <div className="summary-card expense">
        <h3>Expenses</h3>
        <p className="expense-amount">${totalExpenses}</p>
      </div>
      <div className="summary-card balance">
        <h3>Balance</h3>
        <p className="balance-amount">${balance}</p>
      </div>
    </div>
  );
}

export default Summary;
