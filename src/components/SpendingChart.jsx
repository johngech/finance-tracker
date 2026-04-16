import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Rectangle } from 'recharts';

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#00C49F', '#FFBB28', '#FF8042'];

const CustomBar = (props) => {
  const { x, y, width, height, fill } = props;
  return <Rectangle x={x} y={y} width={width} height={height} fill={fill} />;
};

function SpendingChart({ transactions }) {
  const expenseData = transactions
    .filter(t => t.type === "expense")
    .reduce((acc, t) => {
      const existing = acc.find(item => item.name === t.category);
      if (existing) {
        existing.value += Number(t.amount);
      } else {
        acc.push({ 
          name: t.category, 
          value: Number(t.amount),
          fill: COLORS[acc.length % COLORS.length]
        });
      }
      return acc;
    }, []);

  if (expenseData.length === 0) {
    return null;
  }

  return (
    <div className="chart-container">
      <h3>Spending by Category</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={expenseData} layout="vertical">
          <XAxis type="number" tickFormatter={(value) => `$${value}`} />
          <YAxis type="category" dataKey="name" width={100} />
          <Tooltip formatter={(value) => `$${value}`} />
          <Bar dataKey="value" shape={CustomBar} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SpendingChart;
