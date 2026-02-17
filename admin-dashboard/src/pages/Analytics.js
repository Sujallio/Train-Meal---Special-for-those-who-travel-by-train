import React, { useState, useEffect } from 'react';
import { adminService } from '../services/api';
import '../styles/Analytics.css';

const Analytics = () => {
  const [period, setPeriod] = useState('monthly');
  const [stats, setStats] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [period]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [statsRes, analyticsRes] = await Promise.all([
        adminService.getDashboardStats(),
        adminService.getAnalytics(period)
      ]);
      setStats(statsRes.data || {});
      setAnalytics(analyticsRes.data || {});
    } catch (err) {
      console.error('Failed to fetch analytics:', err);
    }
    setLoading(false);
  };

  if (loading || !stats || !analytics) {
    return (
      <div className="analytics-page">
        <div className="loading">Loading analytics...</div>
      </div>
    );
  }

  const trends = analytics.trends || [];
  const totalTrendRevenue = trends.reduce((sum, t) => sum + (t.revenue || 0), 0);
  const totalTrendOrders = trends.reduce((sum, t) => sum + (t.orders || 0), 0);
  const avgOrderValue = totalTrendOrders > 0 ? Math.round(totalTrendRevenue / totalTrendOrders) : 0;

  return (
    <div className="analytics-page">
      <div className="analytics-header">
        <h1>Analytics & Reports</h1>
        <div className="period-selector">
          {['daily', 'weekly', 'monthly'].map(p => (
            <button key={p} className={'period-btn ' + (period === p ? 'active' : '')} onClick={() => setPeriod(p)}>
              {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="analytics-metrics">
        <div className="metric-card revenue">
          <h3>Total Revenue</h3>
          <p className="metric-value">{'\u20B9'}{(stats.totalRevenue / 100000).toFixed(2)}L</p>
          <p className="metric-change">{'\u2191'} Platform lifetime</p>
        </div>
        <div className="metric-card orders">
          <h3>Total Orders</h3>
          <p className="metric-value">{stats.totalOrders?.toLocaleString()}</p>
          <p className="metric-change">Period: {totalTrendOrders.toLocaleString()}</p>
        </div>
        <div className="metric-card restaurants">
          <h3>Total Restaurants</h3>
          <p className="metric-value">{stats.totalRestaurants}</p>
          <p className="metric-change">{stats.pendingApprovals} pending</p>
        </div>
        <div className="metric-card users">
          <h3>Total Users</h3>
          <p className="metric-value">{stats.totalUsers?.toLocaleString()}</p>
          <p className="metric-change">{stats.activeOrders} active orders</p>
        </div>
        <div className="metric-card aov">
          <h3>Avg Order Value</h3>
          <p className="metric-value">{'\u20B9'}{avgOrderValue}</p>
          <p className="metric-change">For selected period</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-container">
        <div className="chart-box">
          <h2>Revenue Trend ({period})</h2>
          <div className="chart-placeholder">
            <div className="sample-bars">
              {trends.slice(-7).map((t, i) => {
                const maxRev = Math.max(...trends.slice(-7).map(x => x.revenue || 1));
                const pct = ((t.revenue || 0) / maxRev) * 100;
                return (
                  <div key={i} className="bar-wrapper">
                    <div className="bar" style={{ height: pct + '%' }}></div>
                    <span className="bar-label">{t.date?.slice(-5)}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="chart-box">
          <h2>Orders Trend ({period})</h2>
          <div className="chart-placeholder">
            <div className="sample-bars">
              {trends.slice(-7).map((t, i) => {
                const maxOrd = Math.max(...trends.slice(-7).map(x => x.orders || 1));
                const pct = ((t.orders || 0) / maxOrd) * 100;
                return (
                  <div key={i} className="bar-wrapper">
                    <div className="bar" style={{ height: pct + '%' }}></div>
                    <span className="bar-label">{t.date?.slice(-5)}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Top Performers */}
      <div className="performers-section">
        <div className="top-restaurants">
          <h2>Top Restaurants</h2>
          <table>
            <thead>
              <tr>
                <th>Rank</th>
                <th>Restaurant</th>
                <th>Orders</th>
                <th>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {(analytics.topRestaurants || []).map((r, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{r.name}</td>
                  <td>{r.orders?.toLocaleString()}</td>
                  <td>{'\u20B9'}{r.revenue?.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="top-cities">
          <h2>Top Cities</h2>
          <table>
            <thead>
              <tr>
                <th>Rank</th>
                <th>City</th>
                <th>Orders</th>
                <th>Revenue</th>
              </tr>
            </thead>
            <tbody>
              {(analytics.topCities || []).map((c, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{c.city}</td>
                  <td>{c.orders?.toLocaleString()}</td>
                  <td>{'\u20B9'}{c.revenue?.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
