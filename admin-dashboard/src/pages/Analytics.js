import React, { useState } from 'react';
import '../styles/Analytics.css';

const Analytics = () => {
  const [period, setPeriod] = useState('monthly');

  const analyticsData = {
    monthly: {
      revenue: 2345000,
      orders: 8234,
      restaurants: 145,
      activeUsers: 4234,
      avgOrderValue: 285
    },
    weekly: {
      revenue: 623000,
      orders: 2100,
      restaurants: 142,
      activeUsers: 3800,
      avgOrderValue: 297
    },
    daily: {
      revenue: 45000,
      orders: 234,
      restaurants: 130,
      activeUsers: 1200,
      avgOrderValue: 192
    }
  };

  const data = analyticsData[period];

  return (
    <div className="analytics-page">
      <div className="analytics-header">
        <h1>Analytics & Reports</h1>
        <div className="period-selector">
          <button 
            className={`period-btn ${period === 'daily' ? 'active' : ''}`}
            onClick={() => setPeriod('daily')}
          >
            Daily
          </button>
          <button 
            className={`period-btn ${period === 'weekly' ? 'active' : ''}`}
            onClick={() => setPeriod('weekly')}
          >
            Weekly
          </button>
          <button 
            className={`period-btn ${period === 'monthly' ? 'active' : ''}`}
            onClick={() => setPeriod('monthly')}
          >
            Monthly
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="analytics-metrics">
        <div className="metric-card revenue">
          <h3>Total Revenue</h3>
          <p className="metric-value">₹{(data.revenue / 100000).toFixed(2)}L</p>
          <p className="metric-change">↑ 12% from last period</p>
        </div>

        <div className="metric-card orders">
          <h3>Total Orders</h3>
          <p className="metric-value">{data.orders}</p>
          <p className="metric-change">↑ 8% from last period</p>
        </div>

        <div className="metric-card restaurants">
          <h3>Active Restaurants</h3>
          <p className="metric-value">{data.restaurants}</p>
          <p className="metric-change">↑ 3 new restaurants</p>
        </div>

        <div className="metric-card users">
          <h3>Active Users</h3>
          <p className="metric-value">{data.activeUsers}</p>
          <p className="metric-change">↑ 15% from last period</p>
        </div>

        <div className="metric-card aov">
          <h3>Avg Order Value</h3>
          <p className="metric-value">₹{data.avgOrderValue}</p>
          <p className="metric-change">↑ 2.5% from last period</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="charts-container">
        <div className="chart-box">
          <h2>Revenue Trend</h2>
          <div className="chart-placeholder">
            <p>📊 Revenue chart would display here</p>
            <div className="sample-bars">
              <div className="bar" style={{ height: '60%' }}></div>
              <div className="bar" style={{ height: '75%' }}></div>
              <div className="bar" style={{ height: '85%' }}></div>
              <div className="bar" style={{ height: '95%' }}></div>
              <div className="bar" style={{ height: '80%' }}></div>
            </div>
          </div>
        </div>

        <div className="chart-box">
          <h2>Orders Trend</h2>
          <div className="chart-placeholder">
            <p>📈 Orders chart would display here</p>
            <div className="sample-bars">
              <div className="bar" style={{ height: '70%' }}></div>
              <div className="bar" style={{ height: '80%' }}></div>
              <div className="bar" style={{ height: '65%' }}></div>
              <div className="bar" style={{ height: '90%' }}></div>
              <div className="bar" style={{ height: '75%' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Top Performers */}
      <div className="performers-section">
        <div className="top-restaurants">
          <h2>Top 5 Restaurants</h2>
          <table>
            <thead>
              <tr>
                <th>Rank</th>
                <th>Restaurant</th>
                <th>Orders</th>
                <th>Revenue</th>
                <th>Rating</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>Delhi Diner</td>
                <td>234</td>
                <td>₹89,400</td>
                <td>⭐4.5</td>
              </tr>
              <tr>
                <td>2</td>
                <td>Biryani House</td>
                <td>189</td>
                <td>₹61,350</td>
                <td>⭐4.7</td>
              </tr>
              <tr>
                <td>3</td>
                <td>Tandoori Kitchen</td>
                <td>267</td>
                <td>₹139,740</td>
                <td>⭐4.6</td>
              </tr>
              <tr>
                <td>4</td>
                <td>Pizza Corner</td>
                <td>156</td>
                <td>₹59,280</td>
                <td>⭐4.2</td>
              </tr>
              <tr>
                <td>5</td>
                <td>Chai Express</td>
                <td>145</td>
                <td>₹31,900</td>
                <td>⭐3.8</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="top-cities">
          <h2>Top 5 Cities</h2>
          <table>
            <thead>
              <tr>
                <th>Rank</th>
                <th>City</th>
                <th>Orders</th>
                <th>Revenue</th>
                <th>Restaurants</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>Delhi</td>
                <td>2100</td>
                <td>₹567,000</td>
                <td>45</td>
              </tr>
              <tr>
                <td>2</td>
                <td>Mumbai</td>
                <td>1890</td>
                <td>₹521,250</td>
                <td>38</td>
              </tr>
              <tr>
                <td>3</td>
                <td>Bangalore</td>
                <td>1650</td>
                <td>₹445,500</td>
                <td>32</td>
              </tr>
              <tr>
                <td>4</td>
                <td>Hyderabad</td>
                <td>1234</td>
                <td>₹333,180</td>
                <td>20</td>
              </tr>
              <tr>
                <td>5</td>
                <td>Chennai</td>
                <td>1045</td>
                <td>₹281,550</td>
                <td>15</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Export Options */}
      <div className="export-section">
        <h2>Export Reports</h2>
        <div className="export-buttons">
          <button className="btn-export">📄 Export to PDF</button>
          <button className="btn-export">📊 Export to CSV</button>
          <button className="btn-export">📈 Export to Excel</button>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
