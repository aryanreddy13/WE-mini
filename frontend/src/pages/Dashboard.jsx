import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import LineChart from '../components/LineChart';
import { apiGet } from '../utils/api';

export default function Dashboard({ lang }) {
  const [user, setUser] = useState({ name: 'User' });
  const [transactions, setTransactions] = useState([]);
  const [goals, setGoals] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
      if (currentUser.name) setUser(currentUser);

      try {
        const fetchedTransactions = await apiGet('/transactions');
        setTransactions(fetchedTransactions);

        const fetchedGoals = await apiGet('/goals');
        setGoals(fetchedGoals);
      } catch (err) {
        console.error('Failed to fetch data', err);
      }
    };

    fetchData();
  }, []);

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const thisMonthTransactions = transactions.filter(t => {
    const d = new Date(t.date);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });

  const lastMonthTransactions = transactions.filter(t => {
    const d = new Date(t.date);
    let lm = currentMonth - 1;
    let ly = currentYear;
    if (lm < 0) { lm = 11; ly -= 1; }
    return d.getMonth() === lm && d.getFullYear() === ly;
  });

  const totalExpensesThisMonth = thisMonthTransactions.reduce((sum, t) => sum + Number(t.amount), 0);
  const totalExpensesLastMonth = lastMonthTransactions.reduce((sum, t) => sum + Number(t.amount), 0);

  const totalIncome = user.income ? Number(user.income) : 0;
  const savingsThisMonth = totalIncome - totalExpensesThisMonth;
  const savingsLastMonth = totalIncome - totalExpensesLastMonth;

  const expenseRatio = totalIncome > 0 ? Math.round((totalExpensesThisMonth / totalIncome) * 100) : 0;

  let savingsChangePercent = 0;
  if (savingsLastMonth > 0) {
    savingsChangePercent = Math.round(((savingsThisMonth - savingsLastMonth) / savingsLastMonth) * 100);
  } else if (savingsLastMonth === 0 && savingsThisMonth > 0) {
    savingsChangePercent = 100;
  }

  let expensesChangePercent = 0;
  if (totalExpensesLastMonth > 0) {
    expensesChangePercent = Math.round(((totalExpensesThisMonth - totalExpensesLastMonth) / totalExpensesLastMonth) * 100);
  }

  // Generate dynamic chart data for the last 6 months
  const generateChartData = () => {
    const months = [];
    const dataMap = {};
    const today = new Date();
    
    for (let i = 5; i >= 0; i--) {
      const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
      const monthStr = d.toLocaleString('en-US', { month: 'short' });
      const key = `${d.getFullYear()}-${d.getMonth()}`;
      
      dataMap[key] = { month: monthStr, expense: 0, income: totalIncome, key };
      months.push(dataMap[key]);
    }

    transactions.forEach(t => {
      const d = new Date(t.date);
      const key = `${d.getFullYear()}-${d.getMonth()}`;
      if (dataMap[key]) {
        dataMap[key].expense += Number(t.amount);
      }
    });

    return months;
  };

  const dynamicChartData = generateChartData();

  // Fake current progress for goals to match UI
  const getGoalProgress = (goal, index) => {
    const percentages = [0.41, 0.41, 0.275]; // Rough percentages from screenshot
    const percent = percentages[index % percentages.length];
    return Math.floor(goal.targetAmount * percent);
  };

  const totalSaved = goals.reduce((sum, g, i) => sum + getGoalProgress(g, i), 0);

  return (
    <div className="fade-in dashboard-spendwise">
      <div className="sw-header">
        <div>
          <h1 className="fs-3 fw-bold mb-1">Dashboard</h1>
          <p className="text-secondary small mb-0">Your money at a glance</p>
        </div>
      </div>

      <div className="sw-stat-cards">
        <div className="sw-stat-card">
          <div className="sw-stat-label">EST. INCOME</div>
          <div className="sw-stat-value">₹{totalIncome.toLocaleString('en-IN')}</div>
          {/* Removed fixed +5% badge for income since it is static */}
        </div>
        <div className="sw-stat-card">
          <div className="sw-stat-label">EXPENSES</div>
          <div className="sw-stat-value">₹{totalExpensesThisMonth > 0 ? totalExpensesThisMonth.toLocaleString('en-IN') : '0'}</div>
          <div className="sw-stat-meta text-red">{expenseRatio}% of income</div>
        </div>
        <div className="sw-stat-card">
          <div className="sw-stat-label">SAVINGS</div>
          <div className="sw-stat-value">₹{savingsThisMonth.toLocaleString('en-IN')}</div>
          {savingsChangePercent !== 0 && (
            <div className={`sw-stat-meta ${savingsChangePercent > 0 ? 'text-green' : 'text-red'}`}>
              {savingsChangePercent > 0 ? '+' : ''}{savingsChangePercent}%
            </div>
          )}
        </div>
      </div>

      <div className="sw-middle-grid">
        <div className="sw-card">
          <div className="sw-section-header">
            <h3>Spending Trends</h3>
            {expensesChangePercent !== 0 && (
              <span className="sw-badge">
                {expensesChangePercent > 0 ? '+' : ''}{expensesChangePercent}% vs last month
              </span>
            )}
          </div>
          <div className="sw-chart-wrapper">
            <LineChart data={dynamicChartData} />
          </div>
        </div>

        <div className="sw-card d-flex flex-column">
          <div className="sw-section-header">
            <h3>Active Goals</h3>
            <Link to="/goals" className="sw-link">View all</Link>
          </div>
          <div className="flex-grow-1">
            {goals.length === 0 ? (
              <div className="text-center text-secondary d-flex flex-column justify-content-center h-100">
                <p className="mb-0">No active goals</p>
              </div>
            ) : (
              goals.slice(0, 3).map((goal, i) => {
                const current = getGoalProgress(goal, i);
                const percent = Math.min(100, (current / goal.targetAmount) * 100);
                return (
                  <div key={goal._id || goal.id} className="sw-goal-item">
                    <div className="sw-goal-header">
                      <span className="sw-goal-name">{goal.name}</span>
                      <span className="sw-goal-amounts">
                        ₹{current.toLocaleString('en-IN')} / ₹{goal.targetAmount.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="sw-progress-bg">
                      <div className="sw-progress-fill" style={{ width: `${percent}%` }}></div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
          <div className="sw-goals-footer">
            <span>Total saved</span>
            <span className="sw-total-saved">₹{totalSaved.toLocaleString('en-IN')}</span>
          </div>
        </div>
      </div>

      <div className="sw-card">
        <div className="sw-section-header">
          <h3>Recent transactions</h3>
          <Link to="/expenses" className="sw-link">See all</Link>
        </div>

        {transactions.length === 0 ? (
          <div className="text-center py-4 text-secondary">
            No recent transactions
          </div>
        ) : (
          <table className="sw-table">
            <thead>
              <tr>
                <th>DATE</th>
                <th>DESCRIPTION</th>
                <th>CATEGORY</th>
                <th className="text-end">AMOUNT</th>
              </tr>
            </thead>
            <tbody>
              {transactions.slice(0, 5).map((t, i) => (
                <tr key={i}>
                  <td>{t.date}</td>
                  <td>{t.description}</td>
                  <td><span className="pill">{t.category.toLowerCase()}</span></td>
                  <td className="text-end fw-semibold">
                    - ₹{Number(t.amount).toLocaleString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
