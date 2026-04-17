import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Rectangle, Cell } from 'recharts';

const COLORS = ['#00d4aa', '#8b5cf6', '#f59e0b', '#ec4899', '#3b82f6', '#84cc16', '#f97316'];
const getNextColor = (index) => COLORS[index % COLORS.length];

const CustomBar = (props) => {
  const { x, y, width, height, fill } = props;
  return <Rectangle x={x} y={y} width={width} height={height} fill={fill} rx={4} ry={4} />;
};

function SpendingChart({ transactions }) {
  const expenseData = useMemo(() => {
    return transactions
      .filter(t => t.type === "expense")
      .reduce((acc, t) => {
        const existing = acc.find(item => item.name === t.category);
        if (existing) {
          existing.value += Number(t.amount);
        } else {
          acc.push({
            name: t.category,
            value: Number(t.amount),
            fill: getNextColor(acc.length)
          });
        }
        return acc;
      }, []);
  }, [transactions]);

  if (expenseData.length === 0) {
    return null;
  }

  return (
    <div className="chart-container">
      <h3>Spending by Category</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={expenseData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <XAxis 
            type="number" 
            tickFormatter={(value) => `$${value}`}
            tick={{ fill: '#8b929e', fontSize: 12 }}
            axisLine={{ stroke: '#2a303b' }}
            tickLine={{ stroke: '#2a303b' }}
          />
          <YAxis 
            type="category" 
            dataKey="name" 
            width={100}
            tick={{ fill: '#f0f2f5', fontSize: 13 }}
            axisLine={{ stroke: '#2a303b' }}
            tickLine={false}
          />
          <Tooltip 
            formatter={(value) => [`$${value}`, 'Spending']}
            contentStyle={{
              background: '#1e232b',
              border: '1px solid #2a303b',
              borderRadius: '8px',
              color: '#f0f2f5',
              fontSize: '13px'
            }}
          />
          <Bar dataKey="value" shape={CustomBar}>
            {expenseData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SpendingChart;
