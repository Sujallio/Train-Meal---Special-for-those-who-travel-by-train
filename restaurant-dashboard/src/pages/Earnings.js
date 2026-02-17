import React, { useState, useEffect } from 'react';
import { useRestaurant } from '../context/RestaurantContext';
import { earningsService } from '../services/api';
import '../styles/Earnings.css';

const Earnings = () => {
  const { showNotification, restaurant } = useRestaurant();
  const [earnings, setEarnings] = useState(null);
  const [period, setPeriod] = useState('daily');
  const [loading, setLoading] = useState(false);
  const [payouts, setPayouts] = useState([]);
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    fetchEarnings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [period]);

  const fetchEarnings = async () => {
    setLoading(true);
    try {
      const restaurantId = restaurant?.id || 'rest_001';
      const response = await earningsService.getEarnings(restaurantId, period);
      setEarnings(response.data?.summary || null);

      // Set chart data from daily data
      if (response.data?.dailyData) {
        setChartData(response.data.dailyData.slice(-7).map(d => ({
          day: new Date(d.date).toLocaleDateString('en-US', { weekday: 'short' }),
          amount: d.revenue
        })));
      }

      // Fetch payouts
      const payoutsRes = await earningsService.getPayouts(restaurantId);
      setPayouts(payoutsRes.data || []);
    } catch (err) {
      showNotification('Failed to fetch earnings', 'error');
    }
    setLoading(false);
  };

  const handleRequestPayout = async () => {
    try {
      if (!earnings || (earnings.pendingPayout || 0) < 500) {
        showNotification('Minimum balance of \u20B9500 required for payout', 'error');
        return;
      }
      const restaurantId = restaurant?.id || 'rest_001';
      await earningsService.requestPayout(earnings.pendingPayout, restaurantId);
      showNotification('Payout request submitted successfully', 'success');
      fetchEarnings();
    } catch (err) {
      showNotification('Failed to request payout', 'error');
    }
  };

  if (loading) return <div className="loading">Loading earnings data...</div>;

  return (
    <div className="earnings-page">
      <div className="earnings-header">
        <h1>Earnings & Analytics</h1>
        <div className="period-selector">
          {['daily', 'weekly', 'monthly'].map(p => (
            <button
              key={p}
              className={'period-btn ' + (period === p ? 'active' : '')}
              onClick={() => setPeriod(p)}
            >
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {earnings && (
        <>
          {/* Summary Cards */}
          <div className="earnings-summary">
            <div className="summary-card total-earned">
              <h3>Total Earned</h3>
              <p className="amount">\u20B9{(earnings.totalEarnings || 0).toLocaleString()}</p>
              <span className="period-label">{period}</span>
            </div>

            <div className="summary-card current-balance">
              <h3>Pending Payout</h3>
              <p className="amount">\u20B9{(earnings.pendingPayout || 0).toLocaleString()}</p>
              <button 
                className="btn-payout"
                onClick={handleRequestPayout}
                disabled={(earnings.pendingPayout || 0) < 500}
              >
                Request Payout
              </button>
            </div>

            <div className="summary-card orders-count">
              <h3>Total Orders</h3>
              <p className="amount">{earnings.totalOrders || 0}</p>
              <span className="period-label">in {period}</span>
            </div>

            <div className="summary-card avg-value">
              <h3>Average Order Value</h3>
              <p className="amount">\u20B9{(earnings.averageOrderValue || 0).toLocaleString()}</p>
              <span className="period-label">per order</span>
            </div>
          </div>

          {/* Chart */}
          {chartData.length > 0 && (
            <div className="earnings-chart">
              <h2>Earnings Trend (Last 7 Days)</h2>
              <div className="chart-container">
                <div className="bar-chart">
                  {chartData.map((data, idx) => {
                    const maxAmount = Math.max(...chartData.map(d => d.amount));
                    const height = maxAmount > 0 ? (data.amount / maxAmount) * 100 : 0;
                    return (
                      <div key={idx} className="chart-bar">
                        <div className="bar" style={{ height: height + '%' }}></div>
                        <span className="label">{data.day}</span>
                        <span className="value">\u20B9{data.amount}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Payment Breakdown */}
          <div className="payment-breakdown">
            <h2>Payment Breakdown</h2>
            <div className="breakdown-cards">
              <div className="breakdown-card">
                <h4>Gross Earnings</h4>
                <p>\u20B9{(earnings.totalEarnings || 0).toLocaleString()}</p>
              </div>
              <div className="breakdown-card">
                <h4>Commission ({earnings.commission || 0}%)</h4>
                <p>\u20B9{Math.round((earnings.totalEarnings || 0) * (earnings.commission || 0) / 100).toLocaleString()}</p>
              </div>
              <div className="breakdown-card net">
                <h4>Net Earnings</h4>
                <p>\u20B9{(earnings.netEarnings || 0).toLocaleString()}</p>
              </div>
            </div>
          </div>

          {/* Payout History */}
          <div className="payout-history">
            <h2>Payout History</h2>
            <div className="history-table">
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Method</th>
                  </tr>
                </thead>
                <tbody>
                  {payouts.length > 0 ? (
                    payouts.map((payout) => (
                      <tr key={payout.id}>
                        <td>{new Date(payout.date).toLocaleDateString()}</td>
                        <td>\u20B9{(payout.amount || 0).toLocaleString()}</td>
                        <td>
                          <span className={'status-badge ' + payout.status}>
                            {payout.status}
                          </span>
                        </td>
                        <td>{payout.method || 'Bank Transfer'}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="no-data">No payouts yet</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Earnings;
